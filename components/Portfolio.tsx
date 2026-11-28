'use client';

import { Fragment, createContext, useContext, useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import { useReveal } from '@/hooks/useReveal';
import { experience, education, projects, blogs, publications, skillGroups, type Job, type Education, type Project, type Blog, type Publication } from '@/lib/data';
import { scholarUrl, site } from '@/lib/site';
import { SunIcon, SystemIcon, MoonIcon, MailIcon, PinIcon, GithubIcon, LinkedinIcon, MediumIcon, ScholarIcon, DownloadIcon, ExternalIcon } from './icons';
import { UnderlineLink, Logo, RichText } from './ui';
import SectionDock from './SectionDock';
import ScrollToTop from './ScrollToTop';

type ThemeMode = 'light' | 'dark' | 'system';

const THEME_KEY = 'portfolio-theme';
const themeListeners = new Set<() => void>();

function subscribeTheme(onStoreChange: () => void) {
  themeListeners.add(onStoreChange);
  window.addEventListener('storage', onStoreChange);
  return () => {
    themeListeners.delete(onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}

function getThemeSnapshot(): ThemeMode {
  return (localStorage.getItem(THEME_KEY) as ThemeMode) || 'system';
}

function getThemeServerSnapshot(): ThemeMode {
  return 'system';
}

function emitThemeChange() {
  themeListeners.forEach((listener) => listener());
}

const SectionVisible = createContext(false);

function useTheme() {
  const mode = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'system' && mq.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [mode]);

  const setMode = (m: ThemeMode) => {
    localStorage.setItem(THEME_KEY, m);
    emitThemeChange();
  };

  return { mode, setMode };
}

const THEME_ORDER: ThemeMode[] = ['light', 'dark', 'system'];
const THEME_ICON: Record<ThemeMode, ReactNode> = {
  light: <SunIcon />,
  dark: <MoonIcon />,
  system: <SystemIcon />
};

function ThemeToggle() {
  const { mode, setMode } = useTheme();
  const next = THEME_ORDER[(THEME_ORDER.indexOf(mode) + 1) % THEME_ORDER.length];
  return (
    <button
      type="button"
      onClick={() => setMode(next)}
      aria-label={`Theme: ${mode}`}
      title={`Theme: ${mode} (switch to ${next})`}
      className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full cursor-pointer border border-border text-text2 transition-colors hover:bg-pill hover:text-text"
    >
      {THEME_ICON[mode]}
    </button>
  );
}

function RevealSection({
  children,
  className = '',
  delay = 0,
  id
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-section scroll-mt-6 ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--section-delay': `${delay}s` } as CSSProperties}
    >
      <SectionVisible.Provider value={visible}>{children}</SectionVisible.Provider>
    </section>
  );
}

function SkillGroupBlock() {
  const visible = useContext(SectionVisible);
  let pillIndex = 0;
  return (
    <div className="flex flex-col gap-5">
      {skillGroups.map((grp) => (
        <div key={grp.category}>
          <h3 className="m-0 mb-2 text-fs-13 text-text2 font-medium">{grp.category}</h3>
          <div className="flex flex-wrap gap-[7px]">
            {grp.items.map((label) => {
              const i = pillIndex++;
              return (
                <span
                  key={label}
                  className={`skill-pill text-fs-12 px-[13px] py-1.5 bg-pill rounded-full text-text ${visible ? 'is-visible' : ''}`}
                  style={{ '--pill-delay': `${(i * 0.08).toFixed(2)}s` } as CSSProperties}
                >
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function TimelineItem({
  children,
  i,
  visible
}: {
  children: ReactNode;
  i: number;
  visible: boolean;
}) {
  return (
    <div
      className={`timeline-item reveal-item ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': `${(i * 0.1).toFixed(2)}s` } as CSSProperties}
    >
      <div className="timeline-rail" aria-hidden>
        <div className="timeline-dot-slot">
          <div
            className="reveal-dot timeline-dot"
            style={{ '--dot-delay': `${(0.1 + i * 0.18).toFixed(2)}s` } as CSSProperties}
          />
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function TimelineHeading({
  title,
  subtitle,
  dates,
  subtitleClassName
}: {
  title: string;
  subtitle: string;
  dates: string;
  subtitleClassName?: string;
}) {
  return (
    <div className="@container min-w-0">
      <span className="block text-fs-16 font-semibold text-text wrap-break-word">{title}</span>
      <div className="flex flex-col gap-px @[22rem]:flex-row @[22rem]:flex-wrap @[22rem]:items-baseline @[22rem]:justify-between @[22rem]:gap-x-3 @[22rem]:gap-y-0.5">
        <p className={`m-0 text-fs-14.5 text-text2 wrap-break-word @[22rem]:min-w-[min(100%,12rem)] @[22rem]:flex-1 ${subtitleClassName ?? ''}`.trim()}>
          {subtitle}
        </p>
        <span className="font-mono text-fs-12 text-text3 whitespace-nowrap">{dates}</span>
      </div>
    </div>
  );
}

function TimelineJob({ job, i }: { job: Job; i: number }) {
  const visible = useContext(SectionVisible);
  return (
    <TimelineItem i={i} visible={visible}>
      <div className="flex gap-3 items-start mb-2.5">
        <Logo src={job.logo} alt={`${job.company} logo`} />
        <div className="flex-1 min-w-0">
          <TimelineHeading title={job.role} subtitle={job.company} dates={job.dates} subtitleClassName="font-medium" />
        </div>
      </div>
      <ul className="m-0 ml-[50px] flex flex-col gap-2 max-[480px]:ml-0">
        {job.bullets.map((b, bi) => (
          <li
            key={bi}
            className="relative pl-[14px] text-fs-14.5 leading-[1.6] text-text2 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-text3/70"
          >
            <RichText text={b} />
          </li>
        ))}
      </ul>
    </TimelineItem>
  );
}

function EduItem({ ed, i }: { ed: Education; i: number }) {
  const visible = useContext(SectionVisible);
  return (
    <div
      className={`reveal-item flex gap-3 items-start ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': `${(i * 0.1).toFixed(2)}s` } as CSSProperties}
    >
      <Logo src={ed.logo} alt={`${ed.school} logo`} />
      <div className="flex-1 min-w-0">
        <TimelineHeading title={ed.degree} subtitle={ed.school} dates={ed.dates} />
      </div>
    </div>
  );
}

function ProjectStack({ stack }: { stack: string[] }) {
  return <p className="m-0 font-mono text-fs-12 leading-[1.6] text-text3">{stack.join(' / ')}</p>;
}

function ProjectLinks({ links }: { links: Project['links'] }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-x-3.5 gap-y-1">
      {links.map((lnk) => (
        <a key={lnk.label} href={lnk.url} target="_blank" rel="noopener" className="group flex items-center gap-1 text-fs-13 text-accent">
          <UnderlineLink>{lnk.label}</UnderlineLink>
          <ExternalIcon />
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ proj, i }: { proj: Project; i: number }) {
  const visible = useContext(SectionVisible);
  return (
    <div
      className={`reveal-item lift bg-card2 rounded-2xl p-[22px] flex flex-col gap-2.5 shadow-[0_1px_2px_var(--shadow),0_4px_12px_var(--shadow)] ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': `${(i * 0.1).toFixed(2)}s` } as CSSProperties}
    >
      <h3 className="text-fs-16 font-semibold m-0 text-text">{proj.name}</h3>
      {proj.highlight ? <p className="m-0 -mt-1 font-mono text-fs-12 text-accent">{proj.highlight}</p> : null}
      <p className="m-0 text-fs-14.5 leading-[1.6] text-text2">{proj.description}</p>
      <ProjectStack stack={proj.stack} />
      <ProjectLinks links={proj.links} />
    </div>
  );
}

function ProjectRow({ proj, i }: { proj: Project; i: number }) {
  const visible = useContext(SectionVisible);
  return (
    <div
      className={`reveal-item flex flex-col gap-2 py-[18px] last:pb-0 ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': `${(i * 0.1).toFixed(2)}s` } as CSSProperties}
    >
      <h3 className="text-fs-15 font-semibold m-0 text-text">{proj.name}</h3>
      <p className="m-0 text-fs-14.5 leading-[1.6] text-text2">{proj.description}</p>
      <ProjectStack stack={proj.stack} />
      <ProjectLinks links={proj.links} />
    </div>
  );
}

function BlogItem({ post, i }: { post: Blog; i: number }) {
  const visible = useContext(SectionVisible);
  const meta = [post.date, post.readTime].filter(Boolean).join(' · ');
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener"
      className={`reveal-item lift group flex gap-4 items-stretch bg-card2 rounded-2xl overflow-hidden shadow-[0_1px_2px_var(--shadow),0_4px_12px_var(--shadow)] min-h-[104px] ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': `${(i * 0.1).toFixed(2)}s` } as CSSProperties}
    >
      <div className="w-24 flex-none self-stretch bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }} />
      <div className="flex flex-col gap-1.5 min-w-0 py-3.5 pr-4">
        <h3 className="text-fs-15 font-semibold m-0 text-text leading-[1.35]">{post.title}</h3>
        {meta ? <p className="m-0 font-mono text-fs-12 text-text3">{meta}</p> : null}
        <span className="flex items-center gap-1 text-fs-13 text-accent mt-auto pt-0.5">
          <UnderlineLink>Read on Medium</UnderlineLink>
          <ExternalIcon />
        </span>
      </div>
    </a>
  );
}

function Authors({ authors }: { authors: string }) {
  const names = authors.split(', ');
  return (
    <>
      {names.map((name, i) => (
        <Fragment key={i}>
          {i > 0 ? ', ' : null}
          {name === 'Nanavaty' ? <strong className="font-semibold text-text">{name}</strong> : name}
        </Fragment>
      ))}
    </>
  );
}

function PublicationItem({ pub, i }: { pub: Publication; i: number }) {
  const visible = useContext(SectionVisible);
  return (
    <TimelineItem i={i} visible={visible}>
      <h3 className="text-fs-15 font-semibold m-0 mb-1.5 leading-[1.4] text-text break-words">{pub.title}</h3>
      <p className="m-0 text-fs-14 text-text2 break-words">
        <Authors authors={pub.authors} />
      </p>
      <p className="m-0 mb-2 text-fs-13 text-text3 break-words">
        {pub.venue}, {pub.year}
      </p>
      <a href={pub.url} target="_blank" rel="noopener" className="group inline-flex items-center gap-1 text-fs-13 text-accent">
        <UnderlineLink>View paper</UnderlineLink>
        <ExternalIcon />
      </a>
    </TimelineItem>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-mono text-fs-26 font-normal leading-none m-0 mb-[18px] text-text tracking-[-0.02em]">{children}</h2>
  );
}

export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const scholar = scholarUrl();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="grid grid-cols-1 min-[860px]:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] w-full max-w-[1440px] mx-auto min-h-dvh text-text bg-bg">
      <SectionDock />
      <ScrollToTop />

      <aside id="contact" className="@container relative min-w-0 m-4 p-[28px_24px] flex flex-col items-center text-center bg-card rounded-2xl shadow-[0_1px_2px_var(--shadow),0_4px_12px_var(--shadow)] scroll-mt-6 min-[860px]:sticky min-[860px]:top-6 min-[860px]:self-start min-[860px]:m-[24px_12px_24px_24px] min-[860px]:p-[40px_28px] min-[860px]:max-h-[calc(100dvh-48px)] min-[860px]:overflow-y-auto">
        <ThemeToggle />

        <div className="relative w-28 h-28 flex-none rounded-full overflow-hidden shadow-[0_1px_3px_var(--shadow)] mb-5">
          <Image src={site.image} loading="eager" alt={site.name} fill className="object-cover" sizes="112px" />
        </div>

        <h1 className="m-0 mb-1.5 text-[length:clamp(20px,11cqi,30px)] font-semibold leading-[1.15] tracking-[-0.025em] whitespace-nowrap text-text">{site.name}</h1>
        <p className="m-0 mb-4 font-mono text-fs-13 text-text2">{site.jobTitle}</p>
        <p className="m-0 mb-6 text-fs-14.5 leading-[1.6] text-text2 max-w-[30ch] text-balance">{site.tagline}</p>

        <div className={`contact-reveal flex flex-col gap-3 items-start mb-6 mx-auto w-max max-w-full text-left ${loaded ? 'is-visible' : ''}`}>
          <a href={`mailto:${site.email}`} className="group flex items-center gap-2.5 max-w-full text-fs-14 text-text">
            <MailIcon />
            <UnderlineLink>{site.email}</UnderlineLink>
          </a>
          <div className="flex items-start gap-2.5 text-fs-14 text-text">
            <span className="flex mt-[3px]">
              <PinIcon />
            </span>
            <span>
              {site.location.display}
              <span className="block text-fs-13 text-text3">{site.relocation}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <a href={site.profiles.github} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-transform hover:scale-[1.08]" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={site.profiles.linkedin} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-transform hover:scale-[1.08]" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={site.profiles.medium} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-transform hover:scale-[1.08]" aria-label="Medium">
            <MediumIcon />
          </a>
          {scholar ? (
            <a href={scholar} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-transform hover:scale-[1.08]" aria-label="Google Scholar">
              <ScholarIcon />
            </a>
          ) : null}
        </div>

        <a
          href={site.resume}
          download
          className="flex w-full max-w-[240px] items-center justify-center gap-2 whitespace-nowrap bg-accent text-accent-text font-semibold text-fs-14 px-5 py-2.5 rounded-full shadow-[0_1px_2px_var(--shadow)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_var(--shadow),0_6px_16px_var(--shadow)]"
        >
          <DownloadIcon />
          Resume
        </a>
      </aside>

      <main className="min-w-0 p-[16px_16px_140px] flex flex-col gap-10 min-[860px]:p-[72px_48px_120px_36px]">
        <RevealSection id="education">
          <SectionHeading>Education</SectionHeading>
          <div className="h-px bg-border mb-5" />
          <div className="grid grid-cols-1 min-[860px]:grid-cols-2 gap-6 min-[860px]:gap-10">
            {education.map((ed, i) => (
              <EduItem key={ed.school} ed={ed} i={i} />
            ))}
          </div>
        </RevealSection>

        {/* Each side is its own column so a shorter section doesn't leave a hole; order-* keeps the single-column reading order */}
        <div className="flex flex-col gap-10 min-[1280px]:grid min-[1280px]:grid-cols-2 min-[1280px]:items-start">
          <div className="contents min-[1280px]:flex min-[1280px]:flex-col min-[1280px]:gap-10">
            <RevealSection className="order-1 min-[1280px]:order-none" id="experience">
              <SectionHeading>Experience</SectionHeading>
              <div className="h-px bg-border mb-7" />
              <div className="timeline" style={{ '--tl-gap': '30px' } as CSSProperties}>
                {experience.map((job, i) => (
                  <TimelineJob key={job.company} job={job} i={i} />
                ))}
              </div>
            </RevealSection>

            <RevealSection className="order-3 min-[1280px]:order-none" id="blogs">
              <SectionHeading>Blogs</SectionHeading>
              <div className="h-px bg-border mb-6" />
              <div className="flex flex-col gap-[18px]">
                {blogs.map((post, i) => (
                  <BlogItem key={post.url} post={post} i={i} />
                ))}
              </div>
            </RevealSection>
          </div>

          <div className="contents min-[1280px]:flex min-[1280px]:flex-col min-[1280px]:gap-10">
            <RevealSection className="order-2 min-[1280px]:order-none" id="projects" delay={0.18}>
              <SectionHeading>Projects</SectionHeading>
              <div className="h-px bg-border mb-6" />
              {featured.length > 0 ? (
                <div className="flex flex-col gap-[18px]">
                  {featured.map((proj, i) => (
                    <ProjectCard key={proj.name} proj={proj} i={i} />
                  ))}
                </div>
              ) : null}
              {others.length > 0 ? (
                <div className={`divide-y divide-border ${featured.length > 0 ? 'mt-2' : '[&>:first-child]:pt-0'}`}>
                  {others.map((proj, i) => (
                    <ProjectRow key={proj.name} proj={proj} i={featured.length + i} />
                  ))}
                </div>
              ) : null}
            </RevealSection>

            <RevealSection className="order-4 min-[1280px]:order-none" id="publications" delay={0.18}>
              <SectionHeading>Publications</SectionHeading>
              <div className="h-px bg-border mb-5" />
              <div className="timeline timeline--text" style={{ '--tl-gap': '20px' } as CSSProperties}>
                {publications.map((pub, i) => (
                  <PublicationItem key={pub.title} pub={pub} i={i} />
                ))}
              </div>
            </RevealSection>
          </div>
        </div>

        <RevealSection id="skills">
          <SectionHeading>Skills</SectionHeading>
          <div className="h-px bg-border mb-6" />
          <SkillGroupBlock />
        </RevealSection>
      </main>
    </div>
  );
}

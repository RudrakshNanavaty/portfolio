'use client';

import { Fragment, createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import { MotionConfig } from 'motion/react';
import { useReveal, type RevealPhase } from '@/hooks/useReveal';
import { SPRING } from '@/lib/motion';
import { experience, education, projects, blogs, publications, skillGroups, type Job, type Education, type Project, type Blog, type Publication } from '@/lib/data';
import { scholarUrl, site } from '@/lib/site';
import { MailIcon, PinIcon, GithubIcon, LinkedinIcon, MediumIcon, ScholarIcon, DownloadIcon, ExternalIcon } from './icons';
import { UnderlineLink, Logo, RichText } from './ui';
import SectionDock from './SectionDock';
import ScrollToTop from './ScrollToTop';
import ThemeMenu from './ThemeMenu';

const SectionPhase = createContext<RevealPhase>('static');

function phaseClass(phase: RevealPhase) {
  return phase === 'armed' ? 'is-armed' : phase === 'visible' ? 'is-visible' : '';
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
  const { ref, phase } = useReveal<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-section scroll-mt-6 ${phaseClass(phase)} ${className}`.trim()}
      style={{ '--section-delay': `${delay}s` } as CSSProperties}
    >
      <SectionPhase.Provider value={phase}>{children}</SectionPhase.Provider>
    </section>
  );
}

function SkillGroupBlock() {
  const phase = useContext(SectionPhase);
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
                  className={`skill-pill text-fs-12 px-[13px] py-1.5 bg-pill rounded-full text-text ${phaseClass(phase)}`}
                  style={{ '--pill-delay': `${Math.min(i * 0.03, 0.35).toFixed(2)}s` } as CSSProperties}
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
  phase
}: {
  children: ReactNode;
  i: number;
  phase: RevealPhase;
}) {
  return (
    <div
      className={`timeline-item reveal-item ${phaseClass(phase)}`}
      style={{ '--reveal-delay': `${Math.min(i * 0.08, 0.3).toFixed(2)}s` } as CSSProperties}
    >
      <div className="timeline-rail" aria-hidden>
        <div className="timeline-dot-slot">
          <div
            className="reveal-dot timeline-dot"
            style={{ '--dot-delay': `${(0.1 + Math.min(i * 0.08, 0.3)).toFixed(2)}s` } as CSSProperties}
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
      <span className="block text-fs-16 font-semibold leading-tight text-text wrap-break-word">{title}</span>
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
  const phase = useContext(SectionPhase);
  return (
    <TimelineItem i={i} phase={phase}>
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
  const phase = useContext(SectionPhase);
  return (
    <div
      className={`reveal-item flex gap-3 items-start ${phaseClass(phase)}`}
      style={{ '--reveal-delay': `${Math.min(i * 0.08, 0.3).toFixed(2)}s` } as CSSProperties}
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
  const phase = useContext(SectionPhase);
  return (
    <div
      className={`reveal-item lift bg-card2 rounded-2xl p-[22px] flex flex-col gap-2.5 shadow-[0_1px_2px_var(--shadow),0_4px_12px_var(--shadow)] ${phaseClass(phase)}`}
      style={{ '--reveal-delay': `${Math.min(i * 0.08, 0.3).toFixed(2)}s` } as CSSProperties}
    >
      <h3 className="text-fs-16 font-semibold leading-tight m-0 text-text">{proj.name}</h3>
      {proj.highlight ? <p className="m-0 -mt-1 font-mono text-fs-12 text-accent">{proj.highlight}</p> : null}
      <p className="m-0 text-fs-14.5 leading-[1.6] text-text2">{proj.description}</p>
      <ProjectStack stack={proj.stack} />
      <ProjectLinks links={proj.links} />
    </div>
  );
}

function ProjectRow({ proj, i }: { proj: Project; i: number }) {
  const phase = useContext(SectionPhase);
  return (
    <div
      className={`reveal-item flex flex-col gap-2 py-[18px] last:pb-0 ${phaseClass(phase)}`}
      style={{ '--reveal-delay': `${Math.min(i * 0.08, 0.3).toFixed(2)}s` } as CSSProperties}
    >
      <h3 className="text-fs-16 font-semibold leading-tight m-0 text-text">{proj.name}</h3>
      <p className="m-0 text-fs-14.5 leading-[1.6] text-text2">{proj.description}</p>
      <ProjectStack stack={proj.stack} />
      <ProjectLinks links={proj.links} />
    </div>
  );
}

function BlogItem({ post, i }: { post: Blog; i: number }) {
  const phase = useContext(SectionPhase);
  const meta = [post.date, post.readTime].filter(Boolean).join(' · ');
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener"
      className={`reveal-item lift group flex gap-4 items-stretch bg-card2 rounded-2xl overflow-hidden shadow-[0_1px_2px_var(--shadow),0_4px_12px_var(--shadow)] min-h-[104px] ${phaseClass(phase)}`}
      style={{ '--reveal-delay': `${Math.min(i * 0.08, 0.3).toFixed(2)}s` } as CSSProperties}
    >
      <div className="w-24 flex-none self-stretch bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }} />
      <div className="flex flex-col gap-1.5 min-w-0 py-3.5 pr-4">
        <h3 className="text-fs-16 font-semibold m-0 text-text leading-tight">{post.title}</h3>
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
  const phase = useContext(SectionPhase);
  return (
    <TimelineItem i={i} phase={phase}>
      <h3 className="text-fs-16 font-semibold m-0 mb-1.5 leading-tight text-text break-words">{pub.title}</h3>
      <p className="m-0 text-fs-14.5 text-text2 break-words">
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
    <h2 className="font-mono text-fs-26 font-normal leading-none m-0 mb-4 text-text tracking-[-0.02em]">{children}</h2>
  );
}

export default function Portfolio() {
  const scholar = scholarUrl();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <MotionConfig reducedMotion="user" transition={SPRING}>
    <div className="grid grid-cols-1 min-[860px]:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] w-full max-w-[1440px] mx-auto min-h-dvh text-text bg-bg">
      <SectionDock />
      <ScrollToTop />

      <aside id="contact" className="@container relative min-w-0 m-4 p-[28px_24px] flex flex-col items-center text-center bg-card rounded-2xl shadow-[0_1px_2px_var(--shadow),0_4px_12px_var(--shadow)] scroll-mt-6 min-[860px]:sticky min-[860px]:top-6 min-[860px]:self-start min-[860px]:m-[24px_12px_24px_24px] min-[860px]:p-[40px_28px] min-[860px]:max-h-[calc(100dvh-48px)] min-[860px]:overflow-y-auto">
        <ThemeMenu />

        <div className="relative w-28 h-28 flex-none rounded-full overflow-hidden shadow-[0_1px_3px_var(--shadow)] mb-5">
          <Image src={site.image} loading="eager" alt={site.name} fill className="object-cover" sizes="112px" />
        </div>

        <h1 className="m-0 mb-1.5 text-[length:clamp(20px,11cqi,30px)] font-semibold leading-[1.15] tracking-[-0.025em] whitespace-nowrap text-text">{site.name}</h1>
        <p className="m-0 mb-4 font-mono text-fs-13 text-text2">{site.jobTitle}</p>
        <p className="m-0 mb-6 text-fs-14.5 leading-[1.6] text-text2 max-w-[30ch] text-balance">{site.tagline}</p>

        <div className="flex flex-col gap-3 items-start mb-6 mx-auto w-max max-w-full text-left">
          <a href={`mailto:${site.email}`} className="group flex items-center gap-2.5 max-w-full text-fs-14.5 text-text">
            <MailIcon />
            <UnderlineLink>{site.email}</UnderlineLink>
          </a>
          <div className="flex items-start gap-2.5 text-fs-14.5 text-text">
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
          <a href={site.profiles.github} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-[scale] duration-100 hover:scale-[1.08] active:scale-[0.97]" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={site.profiles.linkedin} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-[scale] duration-100 hover:scale-[1.08] active:scale-[0.97]" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={site.profiles.medium} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-[scale] duration-100 hover:scale-[1.08] active:scale-[0.97]" aria-label="Medium">
            <MediumIcon />
          </a>
          {scholar ? (
            <a href={scholar} target="_blank" rel="me noopener" className="w-[38px] h-[38px] flex items-center justify-center bg-pill rounded-full transition-[scale] duration-100 hover:scale-[1.08] active:scale-[0.97]" aria-label="Google Scholar">
              <ScholarIcon />
            </a>
          ) : null}
        </div>

        <a
          href={site.resume}
          download
          className="flex w-full max-w-[240px] items-center justify-center gap-2 whitespace-nowrap bg-accent text-accent-text font-semibold text-fs-14.5 px-5 py-2.5 rounded-full shadow-[0_1px_2px_var(--shadow)] transition-[translate,scale,box-shadow] duration-100 hover:-translate-y-0.5 active:scale-[0.97] hover:shadow-[0_1px_2px_var(--shadow),0_6px_16px_var(--shadow)]"
        >
          <DownloadIcon />
          Resume
        </a>
      </aside>

      {/* Desktop top padding: card top (24px) + card padding (40px) - the heading's 5px cap-height inset, so the letters line up with the top of the avatar (content aligns with content, not with the card's edge) */}
      <main className="min-w-0 p-[16px_16px_140px] flex flex-col gap-14 min-[860px]:p-[59px_48px_120px_36px]">
        <RevealSection id="education">
          <SectionHeading>Education</SectionHeading>
          <div className="grid grid-cols-1 min-[860px]:grid-cols-2 gap-6 min-[860px]:gap-10">
            {education.map((ed, i) => (
              <EduItem key={ed.school} ed={ed} i={i} />
            ))}
          </div>
        </RevealSection>

        {/* Each side is its own column so a shorter section doesn't leave a hole; order-* keeps the single-column reading order */}
        <div className="flex flex-col gap-14 min-[1280px]:grid min-[1280px]:grid-cols-2 min-[1280px]:items-start">
          <div className="contents min-[1280px]:flex min-[1280px]:flex-col min-[1280px]:gap-14">
            <RevealSection className="order-1 min-[1280px]:order-none" id="experience">
              <SectionHeading>Experience</SectionHeading>
              <div className="timeline" style={{ '--tl-gap': '30px' } as CSSProperties}>
                {experience.map((job, i) => (
                  <TimelineJob key={job.company} job={job} i={i} />
                ))}
              </div>
            </RevealSection>

            <RevealSection className="order-3 min-[1280px]:order-none" id="blogs">
              <SectionHeading>Blogs</SectionHeading>
              <div className="flex flex-col gap-[18px]">
                {blogs.map((post, i) => (
                  <BlogItem key={post.url} post={post} i={i} />
                ))}
              </div>
            </RevealSection>

            {/* Skills fills the left column: Projects alone makes the right column far taller */}
            <RevealSection className="order-5 min-[1280px]:order-none" id="skills">
              <SectionHeading>Skills</SectionHeading>
              <SkillGroupBlock />
            </RevealSection>
          </div>

          <div className="contents min-[1280px]:flex min-[1280px]:flex-col min-[1280px]:gap-14">
            <RevealSection className="order-2 min-[1280px]:order-none" id="projects" delay={0.18}>
              <SectionHeading>Projects</SectionHeading>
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
              <div className="timeline timeline--text" style={{ '--tl-gap': '20px' } as CSSProperties}>
                {publications.map((pub, i) => (
                  <PublicationItem key={pub.title} pub={pub} i={i} />
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}

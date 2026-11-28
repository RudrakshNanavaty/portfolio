'use client';

import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

export function UnderlineLink({ children }: { children: ReactNode }) {
  return (
    <span className="min-w-0 break-words leading-none pb-px -mb-px bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_1px] bg-[position:0_100%] transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
      {children}
    </span>
  );
}

/** Renders `**…**` spans as emphasized text; everything else stays plain. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-text">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

/** Some marks ship with a lot of whitespace around them; scale those up so they read at 38px. */
const LOGO_ZOOM: Record<string, number> = {
  '/assets/firstpeak.webp': 1.5
};

export function Logo({ src, alt }: { src?: string; alt: string }) {
  if (!src) {
    return (
      <div className="w-[38px] h-[38px] flex-none rounded-lg bg-pill flex items-center justify-center text-fs-8 font-mono uppercase tracking-wide text-text3">
        Logo
      </div>
    );
  }

  const zoom = LOGO_ZOOM[src];
  return (
    <div className="relative w-[38px] h-[38px] flex-none rounded-lg overflow-hidden bg-white p-1 ring-1 ring-border">
      <div className="relative w-full h-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain"
          sizes="48px"
          style={zoom ? ({ transform: `scale(${zoom})` } as CSSProperties) : undefined}
        />
      </div>
    </div>
  );
}

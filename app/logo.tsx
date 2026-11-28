import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const [bold] = await Promise.all([
    readFile(join(process.cwd(), 'public/fonts/SpaceMono-Bold.ttf'))
  ]);

  return new ImageResponse(
    (
      <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#191919',
        color: '#f7f6f4',
        fontFamily: '"Space Mono"'
      }}
      >
      <div
      style={{
        fontSize: 84,
        lineHeight: 1,
        letterSpacing: '-0.02em',
        fontWeight: 700
      }}
      >
      {site.name}
      </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Space Mono', data: bold, weight: 700, style: 'normal' }
      ]
    }
  );
}

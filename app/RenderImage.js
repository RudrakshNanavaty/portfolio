import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';

const appDirectory = path.dirname(fileURLToPath(import.meta.url));

async function generateSVG() {
  // Read the font file
  const fontData = await fs.readFile(
    path.join(appDirectory, '../public/fonts/SpaceMono-Bold.ttf')
  );

  // Generate SVG string using Satori
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#00000000',
          color: '#f7f6f4',
          fontFamily: '"Space Mono"'
        },
        children: {
          type: 'div',
          props: {
            style: {
              fontSize: 84,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              fontWeight: 700
            },
            children: 'Rudraksh Nanavaty'
          }
        }
      }
    },
    {
      height: 'auto',
      fonts: [
        {
          name: 'Space Mono',
          data: fontData,
          weight: 700,
          style: 'normal'
        }
      ]
    }
  );

  // Save SVG file
  await fs.writeFile(path.join(appDirectory, 'logo.svg'), svg);
  console.log('Saved logo.svg successfully!');
}

generateSVG();

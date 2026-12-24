// Bundles index.html and Three.js into dist/honu-break.html, one file that plays offline.
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const html = await readFile('index.html', 'utf8');
const script = /<script type="module">([\s\S]*?)<\/script>/;
const { outputFiles } = await build({
  stdin: { contents: html.match(script)[1], resolveDir: '.' },
  bundle: true, minify: true, format: 'iife', target: ['safari15', 'chrome100', 'firefox100'],
  legalComments: 'inline', write: false,
});
const code = outputFiles[0].text.replaceAll('</script', '<\\/script');
const page = html
  .replace(/<script type="importmap">[\s\S]*?<\/script>\s*/, '')
  .replace(script, () => `<script>${code}</script>`);
await mkdir('dist', { recursive: true });
await writeFile('dist/honu-break.html', page);
console.log(`dist/honu-break.html ${(page.length / 1024).toFixed(0)} KB`);

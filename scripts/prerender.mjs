import {readFileSync, rmSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const rootDir = resolve(import.meta.dirname, '..');
const distHtmlPath = resolve(rootDir, 'dist/index.html');
const ssrDir = resolve(rootDir, 'dist-ssr');
const ssrEntryUrl = pathToFileURL(resolve(ssrDir, 'entry-server.js')).href;

const {render} = await import(ssrEntryUrl);
const appHtml = render();

if (!appHtml || !appHtml.includes('Eliziani')) {
  throw new Error('Prerender falhou: HTML gerado está vazio ou incompleto.');
}

const template = readFileSync(distHtmlPath, 'utf-8');
const target = '<div id="root"></div>';
if (!template.includes(target)) {
  throw new Error('Marcador <div id="root"></div> não encontrado em dist/index.html.');
}

const output = template.replace(target, `<div id="root">${appHtml}</div>`);
writeFileSync(distHtmlPath, output, 'utf-8');
rmSync(ssrDir, {recursive: true, force: true});

console.log(`Prerender concluído: ${appHtml.length} bytes de HTML injetados em dist/index.html`);

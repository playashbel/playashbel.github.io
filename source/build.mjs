import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { page } from './edition.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const config = JSON.parse(await readFile(new URL('./links.json', import.meta.url), 'utf8'));
if (config.steamAppId !== null && !/^[1-9]\d*$/.test(String(config.steamAppId))) {
  throw new Error('Set steamAppId to the official numeric Steam app ID or null.');
}
const routes = [
  ['', 'home', 'direct'], ['ig', 'home', 'instagram'], ['x', 'home', 'x'], ['yt', 'home', 'youtube'],
  ['links', 'links', 'instagram'], ['hollow-bell','film','direct'], ['tidewatch','archive','direct'],
  ['registered','registered','direct'], ['unsubscribe','unsubscribe','direct'], ['unsubscribed','unsubscribed','direct']
];
for (const [route, view, source] of routes) {
  const dir = path.join(root, route);
  await mkdir(dir, {recursive:true});
  const url = '/' + (route ? route + '/' : '');
  const html = page({view, source, path:url, steamAppId:config.steamAppId,
    stylesheet:'<link rel="stylesheet" href="/edition.css">'});
  await writeFile(path.join(dir, 'index.html'), html);
}

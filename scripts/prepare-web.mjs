import { copyFile, cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = path.join(root, 'www');
const source = (name) => path.join(root, name);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of ['manifest.json', 'sw.js']) {
  await copyFile(source(file), path.join(output, file));
}

await cp(source('icons'), path.join(output, 'icons'), { recursive: true });
await copyFile(source('work-clock.html'), path.join(output, 'work-clock.html'));
await copyFile(source('work-clock.html'), path.join(output, 'index.html'));

console.log(`Prepared Capacitor web assets in ${output}`);
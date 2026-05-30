import { copyFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const pagesDir = resolve('docs');

await writeFile(resolve(pagesDir, '.nojekyll'), '');
await copyFile(resolve(pagesDir, 'index.html'), resolve(pagesDir, '404.html'));

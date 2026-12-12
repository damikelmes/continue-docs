import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = fileURLToPath(import.meta.url);
const dist = path.resolve(path.dirname(here), '../dist');
const hash = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 12);

export function stampAssetUrls(html) {
  const revision = file => hash(fs.readFileSync(path.join(dist, file), 'utf8').replace(/\r\n/g, '\n'));
  const locales = fs.readdirSync(path.join(dist, 'locales')).filter(file => file.endsWith('.js')).sort();
  const localeRevision = hash(locales.map(file => `${file}:${revision('locales/' + file)}`).join('\n'));

  return html
    .replace(/((?:src|href)="\.\/)([\w/.-]+\.(?:js|css|svg))(?:\?v=[\w.-]+)?"/g,
      (_, prefix, file) => `${prefix}${file}?v=${revision(file)}"`)
    .replace(/const localeRevision = '[a-z0-9]*';/, `const localeRevision = '${localeRevision}';`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === here) {
  const output = path.join(dist, 'index.html');
  const original = fs.readFileSync(output, 'utf8');
  const stamped = stampAssetUrls(original);
  if (stamped !== original) fs.writeFileSync(output, stamped);
}

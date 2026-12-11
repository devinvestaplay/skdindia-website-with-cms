import { cpSync, existsSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const deploy = join(root, 'deploy');
const next = join(root, '.next');
const standalone = join(next, 'standalone');
const routes = JSON.parse(readFileSync(join(next, 'routes-manifest.json'), 'utf8'));
const prerender = JSON.parse(readFileSync(join(next, 'prerender-manifest.json'), 'utf8'));

if (existsSync(deploy)) throw new Error('Move the existing deploy folder aside before packaging a fresh build.');
if (
  prerender.routes['/'] ||
  !routes.rewrites.afterFiles.some(({ destination }) => destination === 'http://127.0.0.1:4004/admin/:path*')
) {
  throw new Error('Build with CMS_RUNTIME_CONTENT=1 and CMS_PROXY_URL=http://127.0.0.1:4004 before packaging.');
}

const assets = [
  [standalone, '.'],
  [join(next, 'static'), '.next/static'],
  [join(root, 'public'), 'public'],
  [join(root, 'package-lock.json'), 'package-lock.json'],
  [join(root, 'scripts', 'ecosystem.config.cjs'), 'ecosystem.config.cjs'],
  ...['package.json', 'package-lock.json', '.env.example', 'src', 'migrations', 'scripts/migrate.js', 'admin/dist']
    .map((entry) => [join(root, 'cms', entry), `cms/${entry}`]),
];

for (const [source] of assets) {
  if (!existsSync(source)) throw new Error(`Missing build input: ${source}`);
}
for (const [source, destination] of assets) {
  cpSync(source, join(deploy, destination), {
    recursive: true,
    filter: (path) => !/^\.env(?:\.|$)/i.test(basename(path)) || basename(path) === '.env.example',
  });
}

console.log('Deployment bundle assembled in deploy/');

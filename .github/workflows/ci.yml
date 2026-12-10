// Vérifie les liens et images INTERNES du site construit (dossier dist/).
// Usage : npm run build && npm run check:links
// Options (variables d'environnement) :
//   LINK_BASE      préfixe du site              (défaut : /portfolio)
//   SITE_URL       adresse publique du site     (défaut : https://patricktchando.github.io)
//   CHECK_ANCHORS  1 = vérifie aussi les ancres (#section) (défaut : désactivé)
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';

const DIST = 'dist';
const BASE = (process.env.LINK_BASE ?? '/portfolio').replace(/\/$/, '');
const SITE = (process.env.SITE_URL ?? 'https://patricktchando.github.io').replace(/\/$/, '');
const ANCHORS = process.env.CHECK_ANCHORS === '1';

if (!existsSync(DIST)) {
  console.error('Dossier dist/ introuvable : lance d\'abord « npm run build ».');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#38;/g, '&');
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\bid=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map((m) => m[1] ?? m[2] ?? m[3])));
  }
  return idsCache.get(file);
};

// Adresse (chemin URL) de la page dans le site publié
const urlOfPage = (file) => {
  const rel = relative(DIST, file).split(sep).join('/');
  return `${BASE}/${rel}`.replace(/index\.html$/, '');
};

const resolveTarget = (pathname) => {
  const path = join(DIST, pathname.slice(BASE.length));
  if (existsSync(path) && statSync(path).isFile()) return path;
  const index = join(path, 'index.html');
  return existsSync(index) ? index : null;
};

const errors = [];
let checked = 0;

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const links = [];
  for (const m of html.matchAll(/\b(?:href|src)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) links.push(m[1] ?? m[2] ?? m[3]);
  for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/g)) links.push(m[1]);

  for (const raw of links) {
    let link = decode(raw.trim());
    if (!link || /^(mailto:|tel:|data:|javascript:)/i.test(link)) continue;
    if (link.startsWith(SITE)) link = link.slice(SITE.length) || '/';
    else if (/^(https?:)?\/\//i.test(link)) continue; // lien externe : non vérifié

    const [withoutHash, fragment] = link.split('#');
    const [pathPart] = withoutHash.split('?');
    checked++;

    let pathname;
    if (pathPart === '') pathname = urlOfPage(page);
    else if (pathPart.startsWith('/')) pathname = pathPart;
    else pathname = new URL(pathPart, `http://x${urlOfPage(page)}`).pathname;

    if (pathPart !== '' && !pathname.startsWith(`${BASE}/`) && pathname !== BASE) {
      errors.push(`${relative(DIST, page)} : « ${raw} » ne commence pas par ${BASE}/ (cassé sur GitHub Pages)`);
      continue;
    }
    const target = resolveTarget(pathname);
    if (!target) {
      errors.push(`${relative(DIST, page)} : « ${raw} » mène à une page ou un fichier introuvable`);
      continue;
    }
    if (ANCHORS && fragment && target.endsWith('.html') && !idsOf(target).has(fragment)) {
      errors.push(`${relative(DIST, page)} : « ${raw} » : l'ancre #${fragment} n'existe pas`);
    }
  }
}

if (errors.length) {
  console.error(`\n${errors.length} lien(s) cassé(s) sur ${checked} vérifiés :\n`);
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}
console.log(`Liens internes vérifiés : ${checked}, aucun lien cassé${ANCHORS ? ' (ancres incluses)' : ''}.`);
// Gives search engines and link previews what they need, from the same text as the page.
import { readFileSync } from 'node:fs';
import { hero, person, projects, publication, questions, research, seo } from '../src/data/content.js';

const NAME = `${person.first} ${person.last}`;

// Vercel tells every build which domain the site lives on. A new domain can take hours before it
// opens, and until then search engines keep getting the first address. On another host, set SITE_URL.
async function address() {
  const full = (host) => {
    const { href } = new URL(/^https?:/.test(host) ? host : `https://${host}`);
    return href.endsWith('/') ? href : `${href}/`;
  };
  if (process.env.SITE_URL) return full(process.env.SITE_URL);
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!host) return '';
  if (host.endsWith('.vercel.app')) return full(host);
  const opens = await fetch(full(host), { signal: AbortSignal.timeout(8000) }).then((r) => (r.headers.get('server') === 'Vercel' ? new URL('/', r.url).href : ''), () => '');
  if (!opens) console.warn(`${host} does not open yet, so the search data says ${seo.home}. Deploy again once it does.`);
  return opens || full(seo.home);
}

// schema.org data: who this is, what he published and what he built.
function facts(url) {
  const me = { '@id': `${url}#massna-ijaz` }, photo = { '@type': 'ImageObject', url: `${url}massna-ijaz-photo.jpg`, caption: NAME };
  const journal = { '@type': 'Periodical', name: publication.journal };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', ...me, name: NAME, givenName: person.first, familyName: person.last,
        ...(url && { url, image: photo }), email: `mailto:${person.email}`, jobTitle: seo.jobs, description: seo.bio,
        affiliation: { '@type': 'CollegeOrUniversity', name: seo.university.name, sameAs: seo.university.page },
        address: { '@type': 'PostalAddress', addressLocality: seo.town, addressRegion: seo.region, addressCountry: seo.country },
        knowsAbout: seo.topics, sameAs: [...person.links.map((l) => l.url), ...seo.profiles],
      },
      { '@type': 'WebSite', '@id': `${url}#site`, name: NAME, inLanguage: 'en', publisher: me, ...(url && { url, alternateName: [`${NAME} portfolio`, new URL(url).host] }) },
      {
        '@type': 'ProfilePage', '@id': `${url}#page`, name: seo.title, description: seo.description, inLanguage: 'en',
        isPartOf: { '@id': `${url}#site` }, mainEntity: me, dateCreated: seo.created, dateModified: new Date().toISOString(), ...(url && { url, primaryImageOfPage: photo }),
      },
      {
        '@type': 'ScholarlyArticle', headline: publication.title, name: publication.title, url: publication.url, datePublished: publication.published,
        author: publication.people.map((name) => (name === NAME ? me : { '@type': 'Person', name })), pagination: publication.pages,
        identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: publication.doi },
        isPartOf: { '@type': 'PublicationIssue', issueNumber: publication.issue, isPartOf: { '@type': 'PublicationVolume', volumeNumber: publication.volume, isPartOf: journal } },
      },
      ...projects.list.map((p) => ({ '@type': 'SoftwareSourceCode', name: p.name, description: p.text, codeRepository: p.url, keywords: p.tools, author: me })),
    ],
  };
}

// A plain summary for AI assistants, from the same text as the page.
function summary(url) {
  const plain = (text) => text.replaceAll('**', '');
  const studies = Object.values(research).filter((r) => r.status);
  return `# ${NAME}

> ${seo.description}

${plain(hero.lead)} ${plain(hero.now)}

${questions.map((q) => `## ${q.question}\n\n${q.answer}`).join('\n\n')}

## Research

${studies.map((r) => `- ${r.title} ${plain(r.text.join(' '))} ${r.status}`).join('\n')}

## Publication

- [${publication.title}](${publication.url}): ${plain(publication.authors)} ${plain(publication.about)}

## Projects

${projects.list.map((p) => `- [${p.name}](${p.url}): ${p.text} Built with ${p.tools}.`).join('\n')}

## Links

- [Website](${url})
${person.links.map((l) => `- [${l.name}](${l.url})`).join('\n')}
${seo.profiles.map((p) => `- [Profile on ${new URL(p).host.replace('www.', '')}](${p})`).join('\n')}
- Email: ${person.email}
`;
}

const meta = (name, content) => ({ tag: 'meta', attrs: { [name.includes(':') && !name.startsWith('twitter') ? 'property' : 'name']: name, content } });
const link = (attrs) => ({ tag: 'link', attrs });

export default async function seoPlugin({ single = false } = {}) {
  const url = single ? '' : await address();
  return {
    name: 'seo',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const font = !single && Object.keys(bundle ?? {}).find((f) => f.endsWith('.woff2'));
        return [
          { tag: 'title', children: seo.title },
          meta('description', seo.description),
          meta('author', NAME),
          meta('robots', 'index, follow, max-image-preview:large'),
          ...(seo.google ? [meta('google-site-verification', seo.google)] : []),
          ...(font ? [link({ rel: 'preload', href: `/${font}`, as: 'font', type: 'font/woff2', crossorigin: '' })] : []),
          ...(single
            ? [link({ rel: 'icon', href: `data:image/x-icon;base64,${readFileSync(new URL('../public/favicon.ico', import.meta.url), 'base64')}` })]
            : [link({ rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' }), link({ rel: 'icon', href: '/favicon-192.png', sizes: '192x192', type: 'image/png' }), link({ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' })]),
          meta('og:type', 'profile'),
          meta('og:site_name', NAME),
          meta('og:title', seo.title),
          meta('og:description', seo.description),
          meta('og:locale', 'en_US'),
          meta('profile:first_name', person.first),
          meta('profile:last_name', person.last),
          meta('twitter:card', 'summary_large_image'),
          ...(url
            ? [
              link({ rel: 'canonical', href: url }),
              meta('og:url', url),
              meta('og:image', `${url}massna-ijaz.jpg`),
              meta('og:image:width', '1200'),
              meta('og:image:height', '630'),
              meta('og:image:alt', seo.picture),
            ]
            : []),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(facts(url)).replaceAll('<', '\\u003c') },
        ].map((t) => ({ ...t, injectTo: 'head' }));
      },
    },
    generateBundle() {
      if (single) return;
      const file = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
      file('robots.txt', `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}sitemap.xml\n` : ''}`);
      if (url) file('llms.txt', summary(url));
      if (url) file('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`);
    },
  };
}

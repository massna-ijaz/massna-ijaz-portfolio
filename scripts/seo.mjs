// Gives search engines and link previews what they need, from the same text as the page.
import { readFileSync } from 'node:fs';
import { extension, hero, libraries, person, projects, publication, questions, research, seo } from '../src/data/content.js';

const NAME = `${person.first} ${person.last}`, gender = `https://schema.org/${seo.gender}`, { pronouns } = seo;

// The page of a library, and the id that ties what this page and the home page say about it together.
const inside = (address, url) => {
  const page = new URL(address, url).href;
  return { page, id: { '@id': `${page}#library`, url: page } };
};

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
        '@type': 'Person', ...me, name: NAME, givenName: person.first, familyName: person.last, gender, pronouns,
        ...(url && { url, image: photo }), email: `mailto:${person.email}`, jobTitle: seo.jobs, description: seo.bio,
        affiliation: { '@type': 'CollegeOrUniversity', name: seo.university.name, sameAs: seo.university.page },
        address: { '@type': 'PostalAddress', addressLocality: seo.town, addressRegion: seo.region, addressCountry: seo.country },
        knowsAbout: seo.topics, sameAs: [...person.links.map((l) => l.url), ...seo.profiles],
      },
      { '@type': 'WebSite', '@id': `${url}#site`, name: NAME, inLanguage: 'en', publisher: me, alternateName: `${NAME} portfolio`, ...(url && { url }) },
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
      ...projects.list.map((p) => ({ '@type': 'SoftwareSourceCode', ...(p.page && url && inside(p.page, url).id), name: p.name, description: p.text, codeRepository: p.url, keywords: p.tools, author: me })),
    ],
  };
}

// schema.org data for the page of a library.
function libraryFacts(library, about, url) {
  const { page, id } = inside(library.page, url), site = { '@id': `${url}#site` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode', ...id, name: library.name, alternateName: about.aka, description: about.description,
        codeRepository: library.url, sameAs: about.pypi, programmingLanguage: 'Python', runtimePlatform: `Python ${about.python} or newer`, license: about.license ?? 'https://opensource.org/license/mit',
        keywords: about.keywords,
        author: { '@type': 'Person', '@id': `${url}#massna-ijaz`, name: NAME, gender, pronouns, url, jobTitle: seo.jobs, sameAs: [...person.links.map((l) => l.url), ...seo.profiles] },
      },
      { '@type': 'WebPage', '@id': `${page}#page`, url: page, name: about.title, description: about.description, inLanguage: 'en', isPartOf: site, mainEntity: { '@id': id['@id'] }, breadcrumb: { '@id': `${page}#path` } },
      { '@type': 'WebSite', ...site, name: NAME, url },
      { '@type': 'BreadcrumbList', '@id': `${page}#path`, itemListElement: [{ '@type': 'ListItem', position: 1, name: NAME, item: url }, { '@type': 'ListItem', position: 2, name: library.name, item: page }] },
    ],
  };
}

const EXTENSION = 'ferry/extension/', plain = (text) => text.replaceAll('**', '').replace(/\[(.+?)\]\(.+?\)/g, '$1');

// schema.org data for the page of the browser extension: what it is, how to use it, and the questions with their answers.
function extensionFacts(url) {
  const page = `${url}${EXTENSION}`, site = { '@id': `${url}#site` }, app = { '@id': `${page}#app` }, { how, questions: asked } = extension;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication', ...app, name: 'Ferry', alternateName: 'Ferry: downloads straight to your drive', description: extension.description, url: page, installUrl: extension.store,
        applicationCategory: 'BrowserApplication', operatingSystem: 'Google Chrome, Microsoft Edge', softwareRequirements: 'Google Chrome or Microsoft Edge, version 120 or newer', softwareVersion: extension.version,
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, license: libraries.ferry.license, image: `${url}${extension.image}`,
        author: { '@type': 'Person', '@id': `${url}#massna-ijaz`, name: NAME, gender, pronouns, url, jobTitle: seo.jobs, sameAs: [...person.links.map((l) => l.url), ...seo.profiles] },
      },
      { '@type': 'HowTo', '@id': `${page}#how`, name: how.title, step: how.steps.map(([name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })) },
      {
        '@type': 'FAQPage', '@id': `${page}#page`, url: page, name: extension.title, description: extension.description, inLanguage: 'en', isPartOf: site, about: app, breadcrumb: { '@id': `${page}#path` },
        mainEntity: asked.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: plain(answer) } })),
      },
      { '@type': 'WebSite', ...site, name: NAME, url },
      { '@type': 'BreadcrumbList', '@id': `${page}#path`, itemListElement: [['', NAME], ['ferry/', 'Ferry'], [EXTENSION, 'Extension for Chrome and Edge']].map(([path, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${url}${path}` })) },
    ],
  };
}

// A plain summary for AI assistants, from the same text as the page.
function summary(url) {
  const studies = Object.values(research).filter((r) => r.status);
  return `# ${NAME}

> ${seo.description}

${seo.note}

${plain(hero.lead)} ${plain(hero.now)}

${questions.map((q) => `## ${q.question}\n\n${q.answer}`).join('\n\n')}

## Research

${studies.map((r) => `- ${r.title} ${plain(r.text.join(' '))} ${r.status}`).join('\n')}

## Publication

- [${publication.title}](${publication.url}): ${plain(publication.authors)} ${plain(publication.about)}

## Projects

${projects.list.map((p) => `- [${p.name}](${p.page ? new URL(p.page, url) : p.url}): ${p.text} Built with ${p.tools}.`).join('\n')}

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
      handler(html, { bundle, path }) {
        if (path.includes('/privacy/')) return []; // it has its own head
        const library = projects.list.find((p) => p.page && path.startsWith(p.page)), about = library && libraries[library.page.replaceAll('/', '')];
        const page = path.startsWith(`/${EXTENSION}`) ? { ...extension, type: 'website', url: `${url}${EXTENSION}`, facts: url && extensionFacts(url) } : library
          ? { ...about, type: 'website', url: url && inside(library.page, url).page, facts: url && libraryFacts(library, about, url) }
          : { ...seo, type: 'profile', url, image: 'massna-ijaz.jpg', facts: facts(url) };
        const font = !single && Object.keys(bundle ?? {}).find((f) => f.endsWith('.woff2'));
        return [
          { tag: 'title', children: page.title },
          meta('description', page.description),
          meta('author', NAME),
          meta('robots', 'index, follow, max-image-preview:large'),
          ...(seo.google ? [meta('google-site-verification', seo.google)] : []),
          ...(seo.bing ? [meta('msvalidate.01', seo.bing)] : []),
          ...(font ? [link({ rel: 'preload', href: `/${font}`, as: 'font', type: 'font/woff2', crossorigin: '' })] : []),
          ...(single
            ? [link({ rel: 'icon', href: `data:image/x-icon;base64,${readFileSync(new URL('../public/favicon.ico', import.meta.url), 'base64')}` })]
            : [link({ rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' }), link({ rel: 'icon', href: '/favicon-192.png', sizes: '192x192', type: 'image/png' }), link({ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' })]),
          meta('og:type', page.type),
          meta('og:site_name', NAME),
          meta('og:title', page.title),
          meta('og:description', page.description),
          meta('og:locale', 'en_US'),
          ...(page.type === 'profile' ? [meta('profile:first_name', person.first), meta('profile:last_name', person.last)] : []),
          meta('twitter:card', 'summary_large_image'),
          ...(url
            ? [
              link({ rel: 'canonical', href: page.url }),
              meta('og:url', page.url),
              meta('og:image', `${url}${page.image}`),
              meta('og:image:width', '1200'),
              meta('og:image:height', '630'),
              meta('og:image:alt', page.picture),
            ]
            : []),
          ...(page.facts ? [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(page.facts).replaceAll('<', '\\u003c') }] : []),
        ].map((t) => ({ ...t, injectTo: 'head' }));
      },
    },
    generateBundle() {
      if (single) return;
      const file = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
      file('robots.txt', `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}sitemap.xml\n` : ''}`);
      if (url) file('llms.txt', summary(url));
      const today = new Date().toISOString().slice(0, 10), entry = (page) => `  <url><loc>${page}</loc><lastmod>${today}</lastmod></url>\n`;
      if (url) file('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[url, ...projects.list.filter((p) => p.page).map((p) => inside(p.page, url).page), `${url}${EXTENSION}`, `${url}ferry/privacy/`].map(entry).join('')}</urlset>\n`);
    },
  };
}

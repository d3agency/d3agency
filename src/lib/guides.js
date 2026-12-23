import { guides, guidePath, guidesIndex, guidesPath } from '../data/guides.js';

// "2026-12-23" -> "23 December 2026", fixed to UTC so the build machine's zone never shifts it.
export const formatDate = iso => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

export const guidesTrail = [{ name: 'Home', path: '/' }, { name: guidesIndex.heading, path: guidesPath }];

// The page object the layout and schema read for one guide.
export const guidePage = guide => ({
  title: guide.title,
  description: guide.description,
  socialImage: guide.socialImage,
  faqs: guide.faqs,
  breadcrumbs: [...guidesTrail, { name: guide.heading, path: guidePath(guide) }],
  article: { headline: guide.heading, description: guide.description, published: guide.published, updated: guide.updated },
});

export const latestGuideDate = () => guides.map(guide => guide.updated).sort().at(-1);

// Copies each table's column headings onto its body cells as data-label, so narrow
// screens can show rows as stacked cards with their labels (see style.css).
export function labelTableCells(html) {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (table, inner) => {
    const labels = [...inner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(([, cell]) => cell.replace(/<[^>]+>/g, '').replaceAll('"', '&quot;').trim());
    const labelled = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (row, cells) => {
      let i = 0;
      return `<tr>${cells.replace(/<td([^>]*)>/g, (cell, attrs) => labels[i] ? `<td${attrs} data-label="${labels[i++]}">` : (i++, cell))}</tr>`;
    });
    return `<table>${labelled}</table>`;
  });
}

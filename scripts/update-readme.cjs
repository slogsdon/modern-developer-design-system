#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const README_PATH = path.join(ROOT, 'README.md');
const CATALOG_PATH = path.join(ROOT, 'src', 'catalog.ts');

const PREVIEW_START = '<!-- AUTO-PREVIEW:START -->';
const PREVIEW_END = '<!-- AUTO-PREVIEW:END -->';
const COMPONENTS_START = '<!-- AUTO-COMPONENTS:START -->';
const COMPONENTS_END = '<!-- AUTO-COMPONENTS:END -->';

const loadCatalog = () => {
  const source = fs.readFileSync(CATALOG_PATH, 'utf8');
  const wrapped = source
    .replace(/export const /g, 'const ')
    .concat('\n;globalThis.__exported = { componentCatalog, componentDomains, componentDocs, baseProps };');

  const context = { console, globalThis: {} };
  vm.createContext(context);
  vm.runInContext(wrapped, context, { filename: 'catalog.ts' });

  const exported = context.__exported || context.globalThis.__exported;
  if (!exported) throw new Error('Failed to load catalog exports.');

  return exported;
};

const getUsage = (key, docs, catalog, domains) => {
  const doc = docs?.[key];
  if (doc?.stories?.length) return doc.stories[0].usage;
  const domain = domains.find((d) => catalog[d.key]?.items?.[key]);
  return domain ? catalog[domain.key].items[key].usage : '';
};

const uniqBy = (arr, keyFn) => {
  const seen = new Set();
  return arr.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const formatProps = (docProps = [], baseProps = []) => {
  const merged = uniqBy([...baseProps, ...docProps], (p) => p.name);
  if (!merged.length) return '';
  const lines = ['**Attributes:**'];
  merged.forEach((prop) => {
    const defaultText = prop.default !== undefined ? `(default: \`${prop.default}\`)` : '';
    const typeText = prop.type ? `\`${prop.type}\`` : '';
    const description = prop.description || '';
    const parts = [`- \`${prop.name}\``];
    if (typeText) parts.push('-', typeText);
    if (defaultText) parts.push(defaultText);
    if (description) parts.push('-', description);
    lines.push(parts.join(' '));
  });
  return lines.join('\n');
};

const formatSlots = (slots = []) => {
  if (!slots.length) return '';
  const lines = ['**Slots:**'];
  slots.forEach((slot) => {
    lines.push(`- \`${slot.name}\` - ${slot.description}`);
  });
  return lines.join('\n');
};

const formatEvents = (events = []) => {
  if (!events.length) return '';
  const lines = ['**Events:**'];
  events.forEach((event) => {
    lines.push(`- \`${event.name}\` - ${event.description}`);
  });
  return lines.join('\n');
};

const buildPreviewSection = () => {
  return [
    'Build the library then open the local playground (it loads `dist/index.js`):',
    '',
    '```bash',
    'npm run build',
    'open index.html',
    '```',
  ].join('\n');
};

const buildComponentsSection = (catalog, domains, docs, baseProps = []) => {
  const lines = [];
  lines.push('Need ready-made layouts? See `patterns.md` for composition examples built from these primitives.');
  lines.push('');

  domains.forEach((domain) => {
    const domainMeta = catalog[domain.key];
    lines.push(`### ${domainMeta.title}`);
    lines.push('');

    Object.entries(domainMeta.items).forEach(([key, item]) => {
      lines.push(`#### ${item.title}`);
      lines.push('');
      lines.push(item.description);
      lines.push('');
      lines.push('```html');
      lines.push(getUsage(key, docs, catalog, domains));
      lines.push('```');
      lines.push('');

      const doc = docs?.[key] ?? {};
      const propsBlock = formatProps(doc.props, baseProps);
      const slotsBlock = formatSlots(doc.slots);
      const eventsBlock = formatEvents(doc.events);

      [propsBlock, slotsBlock, eventsBlock].forEach((block) => {
        if (block) {
          lines.push(block);
          lines.push('');
        }
      });
    });
  });

  return lines.join('\n').trimEnd();
};

const replaceSection = (content, startMarker, endMarker, replacement) => {
  const start = content.indexOf(startMarker);
  const end = content.indexOf(endMarker);
  if (start === -1 || end === -1) throw new Error(`Missing marker ${startMarker} or ${endMarker} in README.`);
  const before = content.slice(0, start + startMarker.length);
  const after = content.slice(end);
  return `${before}\n${replacement}\n${after}`;
};

const run = () => {
  const { componentCatalog, componentDomains, componentDocs, baseProps } = loadCatalog();
  const preview = buildPreviewSection();
  const components = buildComponentsSection(componentCatalog, componentDomains, componentDocs, baseProps);

  const readme = fs.readFileSync(README_PATH, 'utf8');
  let next = replaceSection(readme, PREVIEW_START, PREVIEW_END, preview);
  next = replaceSection(next, COMPONENTS_START, COMPONENTS_END, components);

  fs.writeFileSync(README_PATH, next);
  console.log('README.md updated from src/catalog.ts');
};

run();

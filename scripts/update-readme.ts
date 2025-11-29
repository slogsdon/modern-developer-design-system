import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  componentCatalog,
  componentDomains,
  componentDocs,
  baseProps,
  ComponentCatalog,
  ComponentDocs,
  ComponentProp,
  ComponentSlot,
} from "../src/catalog.ts";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const README_PATH = path.resolve(ROOT, 'README.md');

const PREVIEW_START = '<!-- AUTO-PREVIEW:START -->';
const PREVIEW_END = '<!-- AUTO-PREVIEW:END -->';
const COMPONENTS_START = '<!-- AUTO-COMPONENTS:START -->';
const COMPONENTS_END = '<!-- AUTO-COMPONENTS:END -->';

const getUsage = (key: string, docs: ComponentDocs, catalog: ComponentCatalog, domains: {key: string, title: string}[]) => {
  const doc = docs?.[key];
  if (doc?.stories?.length) return doc.stories[0].usage;
  const domain = domains.find((d) => catalog[d.key]?.items?.[key]);
  return domain ? catalog[domain.key].items[key].usage : '';
};

const uniqBy = (arr: ComponentProp[], keyFn: (item: ComponentProp) => string) => {
  const seen = new Set();
  return arr.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const formatProps = (docProps: ComponentProp[] | undefined = [], baseProps: ComponentProp[] = []) => {
  const merged = uniqBy([...baseProps, ...docProps], (p: ComponentProp) => p.name);
  if (!merged.length) return '';
  const lines = ['**Attributes:**'];
  merged.forEach((prop: ComponentProp) => {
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

const formatSlots = (slots: ComponentSlot[] | undefined = []) => {
  if (!slots.length) return '';
  const lines = ['**Slots:**'];
  slots.forEach((slot) => {
    lines.push(`- \`${slot.name}\` - ${slot.description}`);
  });
  return lines.join('\n');
};

// const formatEvents = (events = []) => {
//   if (!events.length) return '';
//   const lines = ['**Events:**'];
//   events.forEach((event) => {
//     lines.push(`- \`${event.name}\` - ${event.description}`);
//   });
//   return lines.join('\n');
// };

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

const buildComponentsSection = (catalog: ComponentCatalog, domains: {key: string, title: string}[], docs: ComponentDocs, baseProps: ComponentProp[] = []) => {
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
      const propsBlock = doc.props ? formatProps(doc.props, baseProps) : '';
      const slotsBlock = formatSlots(doc.slots);
      // const eventsBlock = formatEvents(doc.events);

      [propsBlock, slotsBlock].forEach((block) => {
        if (block) {
          lines.push(block);
          lines.push('');
        }
      });
    });
  });

  return lines.join('\n').trimEnd();
};

const replaceSection = (content: string, startMarker: string, endMarker: string, replacement: string) => {
  const start = content.indexOf(startMarker);
  const end = content.indexOf(endMarker);
  if (start === -1 || end === -1) throw new Error(`Missing marker ${startMarker} or ${endMarker} in README.`);
  const before = content.slice(0, start + startMarker.length);
  const after = content.slice(end);
  return `${before}\n${replacement}\n${after}`;
};

const run = async () => {
  const preview = buildPreviewSection();
  const components = buildComponentsSection(componentCatalog, componentDomains, componentDocs, baseProps);

  const readme = fs.readFileSync(README_PATH, 'utf8');
  let next = replaceSection(readme, PREVIEW_START, PREVIEW_END, preview);
  next = replaceSection(next, COMPONENTS_START, COMPONENTS_END, components);

  fs.writeFileSync(README_PATH, next);
  console.log('README.md updated from src/catalog.ts');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

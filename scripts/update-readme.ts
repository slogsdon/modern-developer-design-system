/* eslint-disable @typescript-eslint/no-explicit-any */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';
import { h, Fragment } from '../src/catalog/jsx-factory.ts';
import prettier from 'prettier';
import {
  componentCatalog,
  componentDomains,
  componentDocs,
  baseProps,
  ComponentCatalog,
  ComponentDocs,
  ComponentProp,
  ComponentSlot,
  patterns,
} from '../src/catalog';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const README_PATH = path.resolve(ROOT, 'README.md');
const PATTERNS_PATH = path.resolve(ROOT, 'patterns.md');

const PREVIEW_START = '<!-- AUTO-PREVIEW:START -->';
const PREVIEW_END = '<!-- AUTO-PREVIEW:END -->';
const COMPONENTS_START = '<!-- AUTO-COMPONENTS:START -->';
const COMPONENTS_END = '<!-- AUTO-COMPONENTS:END -->';
const PATTERNS_START = '<!-- AUTO-PATTERNS:START -->';
const PATTERNS_END = '<!-- AUTO-PATTERNS:END -->';

let dom: JSDOM | null = null;
const supportScripts: string[] = [];

const ensureDomEnvironment = () => {
  if (dom) return dom.window;
  dom = new JSDOM('<!doctype html><html><body></body></html>');
  const { window } = dom;
  // Expose minimal DOM globals so JSX usage functions can instantiate elements.
  (globalThis as any).window = window;
  (globalThis as any).document = window.document;
  (globalThis as any).customElements = window.customElements;
  (globalThis as any).HTMLElement = window.HTMLElement;
  (globalThis as any).Node = window.Node;
  (globalThis as any).Event = window.Event;
  (globalThis as any).CustomEvent = window.CustomEvent;
  (globalThis as any).React = {
    createElement: h,
    Fragment,
  };
  (globalThis as any).__appendSupportScript = (code: string) => {
    if (typeof code === 'string' && code.trim()) {
      supportScripts.push(code.trim());
    }
  };
  if (typeof getComputedStyle !== 'function') {
    (globalThis as any).getComputedStyle = window.getComputedStyle;
  }
  if (typeof window.requestAnimationFrame !== 'function') {
    const raf = (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16) as unknown as number;
    const caf = (id: number) => clearTimeout(id);
    (globalThis as any).requestAnimationFrame = (window as any).requestAnimationFrame = raf;
    (globalThis as any).cancelAnimationFrame = (window as any).cancelAnimationFrame = caf;
  }

  if (typeof globalThis.ResizeObserver === 'undefined') {
    (globalThis as any).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return []; }
    };
  }

  if (typeof globalThis.MutationObserver === 'undefined') {
    (globalThis as any).MutationObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return []; }
    };
  }

  if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
    (globalThis as any).matchMedia = (window as any).matchMedia = () => ({
      matches: false,
      media: '',
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });
  }
  return window;
};

const serializeNode = (value: unknown): string => {
  const window = ensureDomEnvironment();
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(serializeNode).join('');
  if (value instanceof window.Text) return value.textContent ?? '';
  if (value instanceof window.Element) return (value as Element).outerHTML;
  if (value instanceof window.DocumentFragment) {
    return Array.from(value.childNodes).map(serializeNode).join('');
  }
  return String(value);
};

const formatHtml = async (raw: string): Promise<string> => {
  raw = raw.replaceAll("><", ">\n<");
  try {
    const formatted = await prettier.format(raw, {
      parser: 'html',
      printWidth: 120,
      bracketSameLine: true,
      singleAttributePerLine: false,
    });
    // Normalize closing tags onto one line, then place sibling elements on their own lines.
    return formatted
      .replaceAll("> <", "><")
      .trim();
  } catch {
    return raw;
  }
};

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

const buildComponentsSection = async (catalog: ComponentCatalog, domains: {key: string, title: string}[], docs: ComponentDocs, baseProps: ComponentProp[] = []) => {
  const lines = [];
  lines.push('Need ready-made layouts? See `patterns.md` for composition examples built from these primitives.');
  lines.push('');

  for (const domain of domains) {
    const domainMeta = catalog[domain.key];
    lines.push(`### ${domainMeta.title}`);
    lines.push('');

    for (const [key, item] of Object.entries(domainMeta.items)) {
      lines.push(`#### ${item.title}`);
      lines.push('');
      lines.push(item.description);
      lines.push('');
      lines.push('```html');
      const usage = getUsage(key, docs, catalog, domains);
      const renderedUsage = typeof usage === 'function' ? serializeNode((usage as () => unknown)()) : serializeNode(usage);
      const scriptsForBlock = supportScripts.splice(0, supportScripts.length);
      const combined = scriptsForBlock.length
        ? `${renderedUsage}\n<script>\n${scriptsForBlock.join('\n\n')}\n</script>`
        : renderedUsage;
      lines.push(await formatHtml(combined));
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
    }
  }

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

const buildPatternsSection = () => {
  const lines: string[] = ['<!-- AUTO-GENERATED by scripts/update-readme.ts -->', ''];
  Object.values(patterns).forEach((pattern) => {
    lines.push(`## ${pattern.title}`);
    lines.push('');
    lines.push(`Purpose: ${pattern.description}`);
    lines.push('');
    lines.push('```html');
    lines.push(pattern.usage);
    lines.push('```');
    lines.push('');
  });
  return lines.join('\n').trimEnd();
};

const run = async () => {
  // Set up a DOM and register custom elements so usage() renders to real markup.
  ensureDomEnvironment();
  await import('../src/index.ts');
  const preview = buildPreviewSection();
  const components = await buildComponentsSection(componentCatalog, componentDomains, componentDocs, baseProps);
  const patternContent = buildPatternsSection();

  const readme = fs.readFileSync(README_PATH, 'utf8');
  let next = replaceSection(readme, PREVIEW_START, PREVIEW_END, preview);
  next = replaceSection(next, COMPONENTS_START, COMPONENTS_END, components);

  const patternDoc = fs.readFileSync(PATTERNS_PATH, 'utf8');
  const nextPatterns = replaceSection(patternDoc, PATTERNS_START, PATTERNS_END, patternContent);

  fs.writeFileSync(README_PATH, next);
  fs.writeFileSync(PATTERNS_PATH, nextPatterns);
  console.log('README.md and patterns.md updated from src/catalog');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { applyDesignSystemMocks } from './utils/dom-mocks.ts';
import { ensureElementInternalsPolyfill } from './utils/element-internals-polyfill.ts';
import {
  baseProps,
  catalogs,
  componentCatalog,
  componentDocs,
  componentDomains,
  patterns,
  ComponentStory
} from './catalog/index.ts';
import { h, Fragment } from './catalog/jsx-factory.ts';
import prettier from 'prettier/standalone';
import prettierHtml from 'prettier/plugins/html';

const sbList = document.getElementById('sbList');
const sbTitle = document.getElementById('sbTitle');
const sbDesc = document.getElementById('sbDesc');
const sbFrame = document.getElementById('sbFrame') as HTMLIFrameElement;
const usageBlock = document.getElementById('usageBlock');
const themeToggle = document.getElementById('themeToggle');
const modeComponents = document.getElementById('modeComponents');
const modePatterns = document.getElementById('modePatterns');
const sbLabel = document.getElementById('sbLabel');
const sbProps = document.getElementById('sbProps');
const sbSlots = document.getElementById('sbSlots');
const sbEvents = document.getElementById('sbEvents');
const sbStories = document.getElementById('sbStories');
const sbMeta = document.getElementById('sbMeta');

let current: string | undefined;
let currentStory: string | undefined;
let theme = 'light';
let mode = 'components';
const supportScripts: string[] = [];

applyDesignSystemMocks(window, {
  reactShim: { createElement: h, Fragment },
});
const inlineMockScript = `
${ensureElementInternalsPolyfill.toString()}
${applyDesignSystemMocks.toString()}
applyDesignSystemMocks(window);
`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).React = { createElement: h, Fragment };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).__appendSupportScript = (code: string) => {
  if (typeof code === 'string' && code.trim()) {
    supportScripts.push(code.trim());
  }
};

const formatHtml = async (raw: string) => {
  const normalized = raw.replaceAll('><', '>\n<');
  try {
    const formatted = await prettier.format(normalized, {
      parser: 'html',
      plugins: [prettierHtml],
      printWidth: 120,
      bracketSameLine: true,
      singleAttributePerLine: false,
    });
    return formatted.replaceAll('> <','><').trim();
  } catch {
    return raw;
  }
};

const getOrderedKeys = () => {
  if (mode === 'components') {
    return componentDomains.flatMap((domain) =>
      Object.keys(componentCatalog[domain.key].items).sort()
    );
  }
  return Object.keys(patterns).sort();
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const serializeNode = (value: string|Text|Element|DocumentFragment|any[]): string => {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(serializeNode).join('');
  if (value instanceof Text) return value.textContent || '';
  if (value instanceof Element) return value.outerHTML;
  if (value instanceof DocumentFragment) {
    return Array.from(value.childNodes).map((node: ChildNode) => serializeNode(node as Element)).join('');
  }
  return String(value);
};

const renderUsageHtml = async (usage: string|(()=>HTMLElement|DocumentFragment)) => {
  supportScripts.splice(0, supportScripts.length);
  const rendered = typeof usage === 'function' ? usage() : usage;
  const markup = serializeNode(rendered);
  const scriptsForBlock = supportScripts.splice(0, supportScripts.length);
  const combined = scriptsForBlock.length
    // eslint-disable-next-line no-useless-escape
    ? `${markup}\n<script>\n${scriptsForBlock.join('\n\n')}\n<\/script>`
    : markup;
  return formatHtml(combined);
};

function renderStories(stories: ComponentStory[], activeId: string, key: string) {
  if (!sbStories) return;
  sbStories.innerHTML = '';
  if (!stories || stories.length <= 1) return;

  stories.forEach((story) => {
    const btn = document.createElement('button');
    btn.className = `sb-story-btn${story.id === activeId ? ' active' : ''}`;
    btn.textContent = story.label || story.id;
    btn.addEventListener('click', () => selectDemo(key, story.id));
    sbStories.appendChild(btn);
  });
}

function renderProps(metaKey: string) {
  if (!sbProps) return;
  const doc = mode === 'components' ? componentDocs[metaKey] : null;
  const merged = [...baseProps, ...((doc && doc.props) || [])];
  const seen = new Set();
  const deduped = merged.filter((prop) => {
    if (seen.has(prop.name)) return false;
    seen.add(prop.name);
    return true;
  });

  sbProps.innerHTML = deduped
    .map(
      (prop) => `<li class="sb-meta-item">
        <span class="sb-meta-label">${prop.name}</span>
        <span class="sb-meta-type">${prop.type}${prop.default ? ` • default: ${prop.default}` : ''}</span>
        <span class="sb-meta-desc">${prop.description || ''}</span>
      </li>`
    )
    .join('');
}

function renderSlots(metaKey: string) {
  if (!sbSlots) return;
  const doc = mode === 'components' ? componentDocs[metaKey] : null;
  const slots = (doc && doc.slots) || [{ name: 'default', description: 'Primary content slot.' }];
  sbSlots.innerHTML = slots
    .map(
      (slot) => `<li class="sb-meta-item">
        <span class="sb-meta-label">${slot.name}</span>
        <span class="sb-meta-desc">${slot.description || ''}</span>
      </li>`
    )
    .join('');
}

function renderEvents(metaKey: string) {
  if (!sbEvents) return;
  const doc = mode === 'components' ? componentDocs[metaKey] : null;
  const events = (doc && doc.events) || [];
  if (events.length === 0) {
    sbEvents.innerHTML = '<li class="sb-meta-item"><span class="sb-meta-desc">No custom events</span></li>';
    return;
  }
  sbEvents.innerHTML = events
    .map(
      (event) => `<li class="sb-meta-item">
        <span class="sb-meta-label">${event.name}</span>
        <span class="sb-meta-type">${event.type}</span>
        <span class="sb-meta-desc">${event.description || ''}</span>
      </li>`
    )
    .join('');
}

function buildSidebar() {
  if (sbList) sbList.innerHTML = '';
  if (sbLabel) sbLabel.textContent = mode === 'components' ? 'Components' : 'Patterns';
  if (mode === 'components') {
    componentDomains.forEach((domain) => {
      const heading = document.createElement('li');
      heading.className = 'sb-heading';
      heading.textContent = componentCatalog[domain.key].title;
      if (sbList) sbList.appendChild(heading);

      const items = componentCatalog[domain.key].items;
      Object.keys(items)
        .sort()
        .forEach((key) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const meta = (items as any)[key];
          const li = document.createElement('li');
          li.className = 'sb-item';
          const btn = document.createElement('button');
          btn.className = 'sb-button';
          btn.textContent = meta.title;
          btn.addEventListener('click', () => selectDemo(key));
          li.appendChild(btn);
          if (sbList) sbList.appendChild(li);
        });
    });
  } else {
    getOrderedKeys().forEach((key) => {
      const meta = catalogs[mode][key];
      const li = document.createElement('li');
      li.className = 'sb-item';
      const btn = document.createElement('button');
      btn.className = 'sb-button';
      btn.textContent = meta.title;
      btn.addEventListener('click', () => selectDemo(key));
      li.appendChild(btn);
      if (sbList) sbList.appendChild(li);
    });
  }
}

async function selectDemo(key: string, storyId = '') {
  current = key;
  const meta = catalogs[mode][key];
  const docMeta = mode === 'components' ? componentDocs[key] : null;
  const stories: ComponentStory[] = 
    (docMeta && docMeta.stories) || 
    [{ id: 'default', label: 'Default', description: meta.description, usage: meta.usage } as ComponentStory];
  const active = stories.find((story) => story.id === storyId) || stories[0];
  currentStory = active.id;

  if (sbTitle) sbTitle.textContent = stories.length > 1 ? `${meta.title} · ${active.label}` : meta.title;
  if (sbDesc) sbDesc.textContent = active.description || meta.description || '';

  if (sbMeta) sbMeta.style.display = mode === 'components' ? 'grid' : 'none';

  // Highlight active component button
  [...(sbList?.querySelectorAll('.sb-button') || [])].forEach((b) => b.classList.remove('active'));
  const orderedKeys = getOrderedKeys();
  const idx = orderedKeys.indexOf(key);
  const activeBtn = sbList?.querySelectorAll('.sb-button')[idx];
  if (activeBtn) activeBtn.classList.add('active');

  // Story tabs and docs
  renderStories(stories, currentStory, key);
  if (mode === 'components') {
    renderProps(key);
    renderSlots(key);
    renderEvents(key);
  } else {
    if (sbProps) sbProps.innerHTML = '';
    if (sbSlots) sbSlots.innerHTML = '';
    if (sbEvents) sbEvents.innerHTML = '';
    if (sbStories) sbStories.innerHTML = '';
  }

  // Update code block usage
  const usage = await renderUsageHtml(active.usage || meta.usage || '');
  const themedUsage = usage.replaceAll('theme="light"', `theme="${theme}"`);
  if (usageBlock) {
    usageBlock.textContent = themedUsage;
    usageBlock.setAttribute('theme', 'light'); // keep code block legible
  }

  // Render sandboxed preview via iframe srcdoc
  const doc = buildPreviewDocument(themedUsage, theme);
  if (sbFrame) sbFrame.srcdoc = doc;
}

const isDev = !!document.querySelector('script[type="module"][src*="/@vite/client"]');
const previewScriptUrl = isDev ? '/src/index.ts' : '/dist/index.js';

function buildPreviewDocument(usageHtml: string, t: string) {
  const usage = usageHtml.replaceAll('theme="light"', `theme="${t}"`);
  const bodyBg = t === 'dark' ? '#0E0D0C' : '#FAF7F2';
  const bodyColor = t === 'dark' ? '#F5F1EA' : '#1F1B16';

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 1rem; background: ${bodyBg}; color: ${bodyColor}; font-family: ui-serif, Georgia, Cambria, 'Times New Roman', Times, 'Noto Serif', serif; }
  .grid { display: grid; gap: 1rem; }
</style>
</head>
<body>
<div class="grid">${usage}</div>
<script>${inlineMockScript.replace(/<\/script/gi, '<\\/script')}`+
/*eslint-disable-next-line no-useless-escape*/
"<\/script>"+`
<script type="module" src="${previewScriptUrl}">`+
/*eslint-disable-next-line no-useless-escape*/
"<\/script>"+`
</body>
</html>`;
}

window.addEventListener('DOMContentLoaded', () => {
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      document.body.classList.toggle('dark', theme === 'dark');
      if (current) selectDemo(current, currentStory);
    });
  }

  const switchMode = (next: string) => {
    mode = next;
    currentStory = undefined;
    modeComponents?.classList.toggle('active', mode === 'components');
    modePatterns?.classList.toggle('active', mode === 'patterns');
    buildSidebar();
    const first = getOrderedKeys()[0];
    if (first) selectDemo(first);
  };



  if (modeComponents && modePatterns) {
    modeComponents.addEventListener('click', () => switchMode('components'));
    modePatterns.addEventListener('click', () => switchMode('patterns'));
  }

  if (!sbList) return;
  switchMode(mode);
});

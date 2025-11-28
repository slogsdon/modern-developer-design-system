import { describe, it, expect } from 'vitest';
import { JSDOM } from 'jsdom';
import { catalogs, componentDocs, baseProps } from '../catalog';

const componentEntries = Object.entries(catalogs.components);
const themes = ['light', 'dark'];
const tagOverrides: Record<string, string> = {
  toast: 'dev-toast-stack',
};

const parseIntoBody = (html: string) =>
  new JSDOM(`<body>${html}</body>`, {
    runScripts: 'outside-only',
  }).window.document.body;

describe('component catalog docs', () => {
  it('provides docs and stories for each component', () => {
    componentEntries.forEach(([key, component]) => {
      expect(component.title).toBeTruthy();
      expect(component.description).toBeTruthy();

      const docs = componentDocs[key];
      expect(docs).toBeDefined();

      const stories = docs?.stories ?? [];
      expect(stories.length).toBeGreaterThan(0);
      stories.forEach((story) => {
        expect(story.usage?.trim().length ?? 0).toBeGreaterThan(0);
      });

      const props = docs?.props && docs.props.length > 0 ? docs.props : baseProps;
      expect(Array.isArray(props)).toBe(true);
      expect(props.length).toBeGreaterThan(0);

      const slots = docs?.slots ?? [];
      expect(Array.isArray(slots)).toBe(true);
    });
  });

  it('renders valid story fragments with component tags and themes', () => {
    Object.entries(componentDocs).forEach(([key, docs]) => {
      docs.stories.forEach((story) => {
        const usage = story.usage.trim();
        const tagName = tagOverrides[key] ?? `dev-${key}`;

        expect(usage.toLowerCase()).toContain(`<${tagName}`);
        const themeMatches = usage.match(/theme="light"/g) ?? [];
        expect(themeMatches.length).toBeGreaterThan(0);

        const baseBody = parseIntoBody(usage);
        expect(baseBody.childNodes.length).toBeGreaterThan(0);
        expect(baseBody.querySelector(tagName)).not.toBeNull();

        themes.forEach((theme) => {
          const themedUsage = usage.replace(
            /theme="light"/g,
            `theme="${theme}"`
          );
          const fragment = JSDOM.fragment(themedUsage);
          expect(fragment.childNodes.length).toBeGreaterThan(0);

          const themedBody = parseIntoBody(themedUsage);
          expect(themedBody.querySelector(tagName)).not.toBeNull();
        });
      });
    });
  });
});

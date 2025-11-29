import { describe, it, expect, beforeAll } from 'vitest';
import type { ComponentCatalog, ComponentDocs, ComponentProp } from '../catalog';

let componentCatalog: ComponentCatalog;
let componentDocs: ComponentDocs;
let baseProps: ComponentProp[];

const tagOverrides: Record<string, string> = {
  toast: 'dev-toast-stack',
};

beforeAll(async () => {
  const catalogs = await import('../catalog');
  componentCatalog = catalogs.componentCatalog;
  componentDocs = catalogs.componentDocs;
  baseProps = catalogs.baseProps;
});

describe('component catalog docs', () => {
  it('provides docs and stories for each component', () => {
    const componentEntries = Object.entries(componentCatalog);
    componentEntries.forEach(([_key, domain]) => {
      Object.entries(domain.items).forEach(([componentKey, component]) => {
        expect(component.title).toBeTruthy();
        expect(component.description).toBeTruthy();

        const docs = componentDocs[componentKey];
        expect(docs).toBeDefined();

        const stories = docs?.stories ?? [];
        expect(stories.length).toBeGreaterThan(0);
        stories.forEach((story) => {
          const usageNode = story.usage();
          expect(usageNode).toBeInstanceOf(window.Node);
        });

        const props = docs?.props && docs.props.length > 0 ? docs.props : baseProps;
        expect(Array.isArray(props)).toBe(true);
        expect(props.length).toBeGreaterThan(0);

        const slots = docs?.slots ?? [];
        expect(Array.isArray(slots)).toBe(true);
      });
    });
  });

  it('renders valid story fragments with component tags', () => {
    Object.entries(componentDocs).forEach(([key, docs]) => {
      if (!docs.stories) return;
      docs.stories.forEach((story) => {
        const usageNode = story.usage();
        const tagName = tagOverrides[key] ?? `dev-${key}`;

        let componentEl: Element | null = null;
        if (usageNode instanceof Element) {
          componentEl = usageNode.matches(tagName)
            ? usageNode
            : usageNode.querySelector(tagName);
        } else if (usageNode instanceof DocumentFragment) {
          componentEl = usageNode.querySelector(tagName);
        }

        expect(componentEl).not.toBeNull();
      });
    });
  });
});

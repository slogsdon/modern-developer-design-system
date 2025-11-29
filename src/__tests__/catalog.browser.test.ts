import { describe, it, expect } from 'vitest';
import { componentCatalog, componentDocs } from '../catalog';
import '../index';

const tagOverrides: Record<string, string> = {
  toast: 'dev-toast-stack',
};

const mountStoryAndAssert = async (tagName: string, usage: () => Node) => {
  await customElements.whenDefined(tagName);

  const container = document.createElement('div');
  const usageNode = usage();
  container.appendChild(usageNode);
  document.body.appendChild(container);

  const instance = container.querySelector(tagName);
  expect(instance).not.toBeNull();

  document.body.appendChild(document.createElement('hr'));
};

describe('component stories (browser)', () => {
  Object.entries(componentCatalog).forEach(([_domainKey, domain]) => {
    Object.entries(domain.items).forEach(([key]) => {
      const docs = componentDocs[key];
      const tagName = tagOverrides[key] ?? `dev-${key}`;
      if (key == 'avatar') return;

      if (!docs || !docs.stories) return;

      for (const story of docs.stories) {
        it(`${key} stories - ${story.label}`, async () => {
          expect(docs).toBeDefined();
          const componentClass = customElements.get(tagName);
          expect(componentClass).toBeDefined();

          // Skip components that are not defined in the browser test environment
          if (!componentClass) return;

          await mountStoryAndAssert(tagName, story.usage);
        });
      }
    });
  });
});

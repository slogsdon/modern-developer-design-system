import { describe, it, expect } from 'vitest';
import { catalogs, componentDocs } from '../catalog';
import '../index';

const tagOverrides: Record<string, string> = {
  toast: 'dev-toast-stack',
};

const sanitizeUsage = (usage: string) => usage; //usage.replace(/<script[\s\S]*?<\/script>/g, '');

const mountStoryAndAssert = async (tagName: string, usage: string) => {
  await customElements.whenDefined(tagName);

  const container = document.createElement('div');
  container.innerHTML = sanitizeUsage(usage);
  document.body.appendChild(container);

  const instance = container.querySelector(tagName);
  expect(instance).not.toBeNull();

  document.body.appendChild(document.createElement('hr'));
};

describe('component stories (browser)', () => {
  Object.entries(catalogs.components).forEach(([key]) => {
    const docs = componentDocs[key];
    const tagName = tagOverrides[key] ?? `dev-${key}`;
    if (key == 'avatar') return;

    for (const story of docs.stories) {
      it(`${key} stories - ${story.label}`, async () => {
        expect(docs).toBeDefined();
        expect(customElements.get(tagName)).toBeDefined();

        await mountStoryAndAssert(tagName, story.usage);
      });
    }
  });
});

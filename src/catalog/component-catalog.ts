import type { ComponentDomain, ComponentCatalogItemList, ComponentCatalogItem } from './types';
import { forms } from './components/forms.tsx';
import { navigation } from './components/navigation.tsx';
import { feedback } from './components/feedback.tsx';
import { dataDisplay } from './components/data-display.tsx';
import { layout } from './components/layout.tsx';

// Assemble the complete component catalog with type safety
export const componentCatalog = {
  forms,
  navigation,
  feedback,
  'data-display': dataDisplay,
  layout,
} as const satisfies Record<ComponentDomain, { title: string; items: Record<string, ComponentCatalogItem> }>;

// Domain metadata
export const componentDomains = [
  { key: 'forms' as const, title: 'Forms' },
  { key: 'navigation' as const, title: 'Navigation' },
  { key: 'feedback' as const, title: 'Feedback' },
  { key: 'data-display' as const, title: 'Data Display' },
  { key: 'layout' as const, title: 'Layout' },
];

// Derive ComponentId type from the actual catalog data
export type ComponentId = {
  [K in ComponentDomain]: keyof (typeof componentCatalog)[K]['items'];
}[ComponentDomain];

// Flatten all components into a lookup map
export const componentLookup = Object.fromEntries(
  componentDomains.flatMap((domain) => Object.entries(componentCatalog[domain.key].items))
) as ComponentCatalogItemList;

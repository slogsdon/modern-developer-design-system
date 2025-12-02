// Core catalog types
export interface ComponentCatalogItem {
  title: string;
  description: string;
  usage: () => HTMLElement|DocumentFragment;
  stories?: Record<string, {
    label: string;
    description: string;
    usage?: () => HTMLElement|DocumentFragment;
  }>;
}

export interface ComponentCatalogItemList {
  [key: string]: ComponentCatalogItem;
}

export interface DomainComponentCatalog {
  title: string;
  items: ComponentCatalogItemList;
}

export type ComponentDomain = 'forms' | 'navigation' | 'feedback' | 'data-display' | 'layout';

export interface ComponentCatalog {
  forms: DomainComponentCatalog;
  navigation: DomainComponentCatalog;
  feedback: DomainComponentCatalog;
  'data-display': DomainComponentCatalog;
  layout: DomainComponentCatalog;
  [key: string]: DomainComponentCatalog;
}

// Documentation types
export type ComponentStory = {
  id: string;
  label: string;
  description?: string;
  usage: () => HTMLElement|DocumentFragment;
};

export type ComponentProp = {
  name: string;
  type: string;
  default?: string;
  description?: string;
};

export type ComponentSlot = {
  name: string;
  description: string;
};

export type ComponentEvent = {
  name: string;
  type: string;
  description: string;
};

export type ComponentDoc = {
  stories: ComponentStory[];
  props?: ComponentProp[];
  slots?: ComponentSlot[];
  events?: ComponentEvent[];
};

export type ComponentDocs = {
  [key: string]: ComponentDoc;
};

// Factory helper for creating type-safe domain catalogs
export function createDomain<T extends Record<string, ComponentCatalogItem>>(config: {
  title: string;
  items: T;
}): { title: string; items: T } {
  return config;
}

// Base props shared across all components
export const baseProps: ComponentProp[] = [
  {
    name: 'theme',
    type: 'light | dark',
    default: 'light',
    description: 'Token palette applied inside the shadow DOM.',
  },
];

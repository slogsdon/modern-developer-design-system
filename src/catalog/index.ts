// Re-export all types
export type {
  ComponentCatalogItem,
  DomainComponentCatalog,
  ComponentDomain,
  ComponentCatalog,
  ComponentStory,
  ComponentProp,
  ComponentSlot,
  ComponentDoc,
  ComponentDocs,
  ComponentEvent,
} from './types';

export { baseProps, createDomain } from './types';

// Re-export component catalog and derived types
export { componentCatalog, componentDomains, componentLookup } from './component-catalog';
export type { ComponentId } from './component-catalog';

// Re-export patterns
export { patterns } from './patterns';

// Re-export component documentation
export { componentDocs } from './docs.tsx';

// Backward compatibility: export combined catalogs object
import { componentLookup } from './component-catalog';
import { patterns } from './patterns';
import { ComponentCatalogItemList } from './types';

export interface Catalogs {
  [key: string]: ComponentCatalogItemList | ComponentPatterns;
  components: ComponentCatalogItemList;
  patterns: ComponentPatterns;
}
export interface ComponentPattern {
    title: string;
    description: string;
    usage: string;
}
export interface ComponentPatterns {
  [key: string]: ComponentPattern;
}
export const catalogs: Catalogs = {
  components: componentLookup,
  patterns,
};

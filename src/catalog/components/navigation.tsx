// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h } from '../jsx-factory';
import type { DomainComponentCatalog } from '../types';

export const navigation = {
  title: 'Navigation',
  items: {
    breadcrumbs: {
      title: 'Breadcrumbs',
      description:
        'Shows hierarchical page location for easy navigation. Essential for deep page structures (docs, admin panels, e-commerce categories). Helps users understand where they are and provides quick back-navigation. Uses aria-current for accessibility.',
      usage: () => (
        <dev-breadcrumbs theme="light">
          <a href="/">Home</a>
          <a href="/billing">Billing</a>
          <a aria-current="page">Invoices</a>
        </dev-breadcrumbs>
      ),
    },
    pagination: {
      title: 'Pagination',
      description:
        'Navigate through multi-page datasets. Use for tables, search results, or any list exceeding 10-50 items. Shows current page, total pages, and prev/next controls. Dispatches page-change events for easy integration with data fetching.',
      usage: () => (
        <dev-pagination theme="light" page="3" total-pages="9"></dev-pagination>
      ),
    },
    steps: {
      title: 'Steps',
      description:
        'Visual progress tracker for multi-step processes. Perfect for onboarding flows, checkout funnels, setup wizards, or form wizards. Shows completed/current/upcoming steps clearly. Helps users understand progress and reduces abandonment.',
      usage: () => (
        <dev-steps
          theme="light"
          current="1"
          steps='[{"label":"Create project"},{"label":"Connect billing"},{"label":"Deploy"}]'>
        </dev-steps>
      ),
    },
    tabs: {
      title: 'Tabs',
      description:
        'Switch between related content panels without page reload. Use for dashboards (Overview/Analytics/Settings), product pages (Details/Reviews/Specs), or documentation (Guide/API/Examples). Keeps context while reducing scroll and clutter.',
      usage: () => (
        <dev-tabs theme="light">
          <div data-label="Overview">
            <p>Keep pricing, roadmap, and API docs close together.</p>
          </div>
          <div data-label="API">
            <dev-code-block theme="light" language="typescript" filename="client.ts">
              {`import { Client } from '@modern-dev/sdk';

const client = new Client({ apiKey: process.env.API_KEY });
await client.deploy();`}
            </dev-code-block>
          </div>
          <div data-label="Changelog">
            <p>Ship weekly updates with clear notes for your team.</p>
          </div>
        </dev-tabs>
      ),
    },
    toolbar: {
      title: 'Toolbar',
      description:
        'Page or section header with title and action buttons. Common in admin interfaces, detail pages, and modals. Provides consistent header pattern with clear hierarchy: title on left, actions on right. Supports optional eyebrow text for context.',
      usage: () => (
        <dev-toolbar theme="light">
          <span slot="title">Billing</span>
          <dev-cluster slot="actions" gap="0.5rem">
            <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
            <dev-button theme="light" variant="secondary" size="sm">Save</dev-button>
          </dev-cluster>
        </dev-toolbar>
      ),
    },
    menubar: {
      title: 'Menubar',
      description:
        'Desktop-style horizontal menu bar with nested dropdowns and keyboard shortcuts. Use for app navigation (File/Edit/View), developer tools, or content editors. Provides familiar desktop UX with full keyboard support (arrows, Enter, Esc).',
      usage: () => {
        const menubar = (<dev-menubar id="appMenubar" theme="light"></dev-menubar>);
        menubar.setItems([
          {
            label: 'File',
            items: [
              { label: 'New File', shortcut: 'Cmd+N' },
              { label: 'Open File', shortcut: 'Cmd+O' },
              { separator: true },
              { label: 'Save', shortcut: 'Cmd+S' },
              { label: 'Save As&hellip;', shortcut: 'Cmd+Shift+S' },
            ],
          },
          {
            label: 'Edit',
            items: [
              { label: 'Undo', shortcut: 'Cmd+Z' },
              { label: 'Redo', shortcut: 'Cmd+Shift+Z' },
              { separator: true },
              { label: 'Cut', shortcut: 'Cmd+X' },
              { label: 'Copy', shortcut: 'Cmd+C' },
              { label: 'Paste', shortcut: 'Cmd+V' },
            ],
          },
          {
            label: 'View',
            items: [
              { label: 'Zoom In', shortcut: 'Cmd++' },
              { label: 'Zoom Out', shortcut: 'Cmd+-' },
              { label: 'Reset Zoom', shortcut: 'Cmd+0' },
            ],
          },
        ]);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const menubar = document.getElementById('appMenubar');
  menubar?.setItems?.([
    { label: 'File', items: [
      { label: 'New File', shortcut: 'Cmd+N' },
      { label: 'Open File', shortcut: 'Cmd+O' },
      { separator: true },
      { label: 'Save', shortcut: 'Cmd+S' },
      { label: 'Save As…', shortcut: 'Cmd+Shift+S' },
    ]},
    { label: 'Edit', items: [
      { label: 'Undo', shortcut: 'Cmd+Z' },
      { label: 'Redo', shortcut: 'Cmd+Shift+Z' },
      { separator: true },
      { label: 'Cut', shortcut: 'Cmd+X' },
      { label: 'Copy', shortcut: 'Cmd+C' },
      { label: 'Paste', shortcut: 'Cmd+V' },
    ]},
    { label: 'View', items: [
      { label: 'Zoom In', shortcut: 'Cmd++' },
      { label: 'Zoom Out', shortcut: 'Cmd+-' },
      { label: 'Reset Zoom', shortcut: 'Cmd+0' },
    ]},
  ]);
        `);
        return (
          <div>
            {menubar}
          </div>
        );
      },
    },
    'navigation-menu': {
      title: 'Navigation Menu',
      description:
        'Multi-level navigation with nested dropdown menus. Perfect for marketing sites, e-commerce (category hierarchies), or knowledge bases. Supports unlimited nesting depth. More web-native than Menubar, less desktop-focused.',
      usage: () => {
        const navMenu = (<dev-navigation-menu id="navMenu" theme="light"></dev-navigation-menu>);
        navMenu.setItems([
          { label: 'Home', href: '#home' },
          {
            label: 'Products',
            children: [
              { label: 'All Products', href: '#products' },
              { label: 'New Arrivals', href: '#new' },
              {
                label: 'Categories',
                children: [
                  { label: 'Electronics', href: '#electronics' },
                  { label: 'Clothing', href: '#clothing' },
                  { label: 'Books', href: '#books' },
                ],
              },
            ],
          },
          { label: 'About', href: '#about' },
          { label: 'Contact', href: '#contact' },
        ]);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const navMenu = document.getElementById('navMenu');
  navMenu?.setItems?.([
    { label: 'Home', href: '#home' },
    { label: 'Products', children: [
      { label: 'All Products', href: '#products' },
      { label: 'New Arrivals', href: '#new' },
      { label: 'Categories', children: [
        { label: 'Electronics', href: '#electronics' },
        { label: 'Clothing', href: '#clothing' },
        { label: 'Books', href: '#books' },
      ]},
    ]},
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]);
        `);
        return (
          <div>
            {navMenu}
          </div>
        );
      },
    },
  },
} as const satisfies DomainComponentCatalog;

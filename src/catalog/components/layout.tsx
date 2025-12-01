// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h } from '../jsx-factory';
import type { DomainComponentCatalog } from '../types';

export const layout = {
  title: 'Layout',
  items: {
    'card-layout': {
      title: 'Card Layout',
      description:
        'Auto-responsive grid for card collections. Automatically adjusts columns based on viewport width. Use for blog previews, product grids, feature showcases, or any card-based content. Optional masonry mode for Pinterest-style layouts with varying heights.',
      usage: () => (
        <dev-card-layout theme="light">
          <dev-card theme="light"><p>Card A</p></dev-card>
          <dev-card theme="light"><p>Card B</p></dev-card>
          <dev-card theme="light"><p>Card C</p></dev-card>
        </dev-card-layout>
      ),
    },
    cluster: {
      title: 'Cluster',
      description:
        'Horizontal layout that wraps inline elements with consistent spacing. Perfect for button groups, tags, filters, or badges that should flow naturally. Automatically wraps to multiple rows when space is constrained. Simpler than Grid for linear content.',
      usage: () => (
        <dev-cluster theme="light" gap="0.75rem">
          <dev-button theme="light" size="sm">Save</dev-button>
          <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
          <dev-button theme="light" variant="ghost" size="sm">Help</dev-button>
        </dev-cluster>
      ),
    },
    grid: {
      title: 'Grid',
      description:
        'Responsive CSS grid that auto-fills columns based on minimum width. More flexible than CardLayout with customizable column behavior. Use for dashboard tiles, feature grids, or any equal-width content. Automatically adapts column count to available space.',
      usage: () => (
        <dev-grid theme="light" gap="1rem" min="180px">
          <dev-card theme="light"><p>Tile A</p></dev-card>
          <dev-card theme="light"><p>Tile B</p></dev-card>
          <dev-card theme="light"><p>Tile C</p></dev-card>
          <dev-card theme="light"><p>Tile D</p></dev-card>
        </dev-grid>
      ),
    },
    'page-section': {
      title: 'Page Section',
      description:
        'Full-width section with centered content container. Provides consistent max-width and padding for marketing pages, documentation, or content sites. Creates visual rhythm and prevents line-length issues. Standard building block for multi-section pages.',
      usage: () => (
        <dev-page-section theme="light">
          <h2 style={{ margin: '0' }}>Deployments</h2>
          <p style={{ margin: '0' }}>Ship production ready releases with review gates.</p>
        </dev-page-section>
      ),
    },
    sidebar: {
      title: 'Sidebar',
      description:
        'Application layout with persistent side navigation and main content area. Essential for dashboards, admin panels, documentation sites, or settings pages. Supports collapse/expand for mobile. Maintains scroll positions independently for nav and content.',
      usage: () => (
        <dev-sidebar theme="light">
          <a slot="nav" data-active="true" href="#overview">Overview</a>
          <a slot="nav" href="#usage">Usage</a>
          <a slot="nav" href="#settings">Settings</a>
          <dev-card theme="light"><p>Page content lives here.</p></dev-card>
        </dev-sidebar>
      ),
    },
    spacer: {
      title: 'Spacer',
      description:
        "Empty vertical space component for precise spacing control. Use when layout components (Stack, Grid) don't provide enough control. Helpful for one-off spacing adjustments or maintaining design system spacing between disparate components.",
      usage: () => (
        <div>
          <dev-card theme="light"><p>Block above spacer</p></dev-card>
          <dev-spacer theme="light" size="24px"></dev-spacer>
          <dev-card theme="light"><p>Block below spacer</p></dev-card>
        </div>
      ),
    },
    split: {
      title: 'Split',
      description:
        'Two-column layout with customizable width ratio. Perfect for content+sidebar, image+text, or form+preview layouts. Ratio is adjustable (1fr 1fr for equal, 2fr 1fr for 2:1, etc). Stacks vertically on mobile for responsive behavior.',
      usage: () => (
        <dev-split theme="light" ratio="2fr 1fr">
          <dev-card theme="light"><p>Primary content area.</p></dev-card>
          <dev-card theme="light"><p>Side content.</p></dev-card>
        </dev-split>
      ),
    },
    stack: {
      title: 'Stack',
      description:
        'Vertical layout with consistent spacing between children. Most common layout primitive for forms, card content, or any vertically stacked elements. Controls gap and horizontal alignment. Preferred over manual margins for maintainable spacing.',
      usage: () => (
        <dev-stack theme="light" gap="1rem" align="start">
          <dev-button theme="light" variant="primary">Primary</dev-button>
          <dev-button theme="light" variant="secondary">Secondary</dev-button>
          <dev-button theme="light" variant="ghost">Ghost</dev-button>
        </dev-stack>
      ),
    },
    'sticky-footer': {
      title: 'Sticky Footer',
      description:
        'Fixed bottom bar that remains visible while scrolling. Use for persistent CTAs (chat support, cookie consent), form actions, or mobile navigation. Ensures important actions are always accessible. Consider impact on mobile viewports.',
      usage: () => (
        <dev-sticky-footer theme="light">
          <span>Need a hand? Chat with support.</span>
          <div slot="actions">
            <dev-button theme="light" variant="secondary" size="sm">Later</dev-button>
            <dev-button theme="light" size="sm">Contact</dev-button>
          </div>
        </dev-sticky-footer>
      ),
    },
    'scroll-area': {
      title: 'Scroll Area',
      description:
        'Container with styled scrollbars and max-height/width constraints. Use for logs, code output, chat histories, or any content that may overflow. Provides consistent cross-browser scrollbar styling. Prevents layout breaking from oversized content.',
      usage: () => (
        <div style={{ maxWidth: '500px' }}>
          <dev-scroll-area theme="light" max-height="200px" orientation="vertical">
            <div style={{ padding: '1rem' }}>
              <h3 style={{ margin: '0 0 0.75rem 0' }}>Scrollable Content</h3>
              <p style={{ margin: '0 0 0.5rem 0' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <p style={{ margin: '0 0 0.5rem 0' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              <p style={{ margin: '0 0 0.5rem 0' }}>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
              <p style={{ margin: '0' }}>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>
          </dev-scroll-area>
        </div>
      ),
    },
    command: {
      title: 'Command',
      description:
        'Keyboard-first command palette (Cmd/Ctrl+K) for power users. Inspired by VS Code, Slack, Linear. Enables fast navigation and actions without mouse. Perfect for developer tools, productivity apps, or complex dashboards. Supports fuzzy search and keyboard shortcuts.',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const palette = document.getElementById('cmdPalette');
    const openBtn = document.getElementById('cmdPaletteBtn');

    if (palette && palette.setItems) {
      palette.setItems([
        { label: 'Create new file', shortcut: 'Cmd+N' },
        { label: 'Save file', shortcut: 'Cmd+S' },
        { label: 'Search files', shortcut: 'Cmd+P' },
        { label: 'Open settings' },
      ]);
    }

    if (openBtn && palette) {
      openBtn.addEventListener('click', () => {
        palette.open = true;
      });
    }
  });
        `);
        return (
          <div>
            <dev-button id="cmdPaletteBtn" theme="light" variant="secondary" size="sm">Open Command Palette</dev-button>
            <dev-command id="cmdPalette" theme="light" placeholder="Type a command&hellip;">
              <div data-command-item data-id="new" data-label="Create new file" data-icon="📄" data-group="File" data-shortcut="Cmd+N"></div>
              <div data-command-item data-id="save" data-label="Save file" data-icon="💾" data-group="File" data-shortcut="Cmd+S"></div>
              <div data-command-item data-id="search" data-label="Search files" data-icon="🔍" data-group="Edit" data-shortcut="Cmd+P"></div>
              <div data-command-item data-id="settings" data-label="Open settings" data-icon="⚙️" data-group="View"></div>
            </dev-command>
          </div>
        )
      },
    },
    'context-menu': {
      title: 'Context Menu',
      description:
        'Right-click contextual actions menu. Provides native-feeling interactions for file managers, kanban boards, or content editors. Shows relevant actions based on selected item. Includes keyboard shortcuts display for discoverability.',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const ctxMenu = document.getElementById('ctxMenu');
    const ctxTarget = document.getElementById('ctxTarget');
    if (ctxMenu && ctxTarget && ctxMenu.setItems && ctxMenu.setTrigger) {
      ctxMenu.setItems([
        { label: 'Copy', icon: '📋', shortcut: 'Cmd+C' },
        { label: 'Cut', icon: '✂️', shortcut: 'Cmd+X' },
        { label: 'Paste', icon: '📄', shortcut: 'Cmd+V' },
        { separator: true },
        { label: 'Delete', icon: '🗑️', shortcut: 'Del' },
      ]);
      ctxMenu.setTrigger(ctxTarget);
    }
  });
        `);
        return (
          <div>
            <div id="ctxTarget" style={{ padding: '2rem', border: '2px dashed #2e7d6e', borderRadius: '0.5rem', textAlign: 'center', cursor: 'default' }}>
              Right-click me to open context menu
            </div>
            <dev-context-menu id="ctxMenu" theme="light"></dev-context-menu>
          </div>
        );
      }
    },
    resizable: {
      title: 'Resizable',
      description:
        'Draggable split pane with user-adjustable sizing. Essential for code editors, file browsers, or any interface where users want control over panel widths. Persists sizes to localStorage. Respects min/max constraints. Horizontal or vertical orientation.',
      usage: () => (
        <div style={{ height: '400px', border: '1px solid #ddd', borderRadius: '0.5rem', overflow: 'hidden' }}>
          <dev-resizable theme="light" size="300" min-size="150" max-size="500" orientation="horizontal">
            <div slot="panel" style={{ padding: '1rem', background: '#f5f1ea', height: '100%' }}>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>Resizable Panel</h3>
              <p style={{ margin: '0', fontSize: '0.875rem', color: '#6f6658' }}>Drag the handle to resize this panel. Min: 150px, Max: 500px.</p>
            </div>
            <div style={{ padding: '1rem', height: '100%' }}>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>Main Content</h3>
              <p style={{ margin: '0', fontSize: '0.875rem' }}>This area expands as you resize the left panel.</p>
            </div>
          </dev-resizable>
        </div>
      ),
    },
    item: {
      title: 'Item',
      description:
        'Flexible list item with icon, label, description, and trailing content. Building block for settings lists, preference panels, or feature toggles. Supports selected and disabled states. Use for structured lists with consistent formatting.',
      usage: () => (
        <div style={{ display: 'grid', gap: '0.5rem', maxWidth: '400px' }}>
          <dev-item theme="light" label="Email Notifications" description="Receive updates via email" icon="📧"></dev-item>
          <dev-item theme="light" label="Push Notifications" description="Get alerts on your device" icon="🔔" selected></dev-item>
          <dev-item theme="light" label="SMS Notifications" description="Text message alerts" icon="💬" disabled></dev-item>
          <dev-item theme="light" label="Digest Mode" description="Weekly summary of activity" icon="📊">
            <span slot="trailing" style={{ fontSize: '0.75rem', color: '#2e7d6e', fontWeight: 600 }}>NEW</span>
          </dev-item>
        </div>
      ),
    },
  },
} as const satisfies DomainComponentCatalog;

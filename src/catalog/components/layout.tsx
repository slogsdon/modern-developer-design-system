// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from '../jsx-factory';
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-card-layout {
                  --dev-card-layout-gap: 2rem;
                  --dev-card-layout-min-width: 250px;
                }
              `}</style>
              <dev-card-layout theme="light" class="custom-card-layout">
                <dev-card theme="light"><p>Card A</p></dev-card>
                <dev-card theme="light"><p>Card B</p></dev-card>
                <dev-card theme="light"><p>Card C</p></dev-card>
              </dev-card-layout>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-cluster {
                  --dev-cluster-gap: 1.5rem;
                  --dev-cluster-align: center;
                }
              `}</style>
              <dev-cluster theme="light" class="custom-cluster">
                <dev-button theme="light" size="sm">Save</dev-button>
                <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
                <dev-button theme="light" variant="ghost" size="sm">Help</dev-button>
              </dev-cluster>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-grid {
                  --dev-grid-gap: 2rem;
                  --dev-grid-min-width: 200px;
                }
              `}</style>
              <dev-grid theme="light" class="custom-grid">
                <dev-card theme="light"><p>Tile A</p></dev-card>
                <dev-card theme="light"><p>Tile B</p></dev-card>
                <dev-card theme="light"><p>Tile C</p></dev-card>
                <dev-card theme="light"><p>Tile D</p></dev-card>
              </dev-grid>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-page-section {
                  --dev-page-section-max-width: 900px;
                  --dev-page-section-padding: 4rem 2rem;
                }
              `}</style>
              <dev-page-section theme="light" class="custom-page-section">
                <h2 style={{ margin: '0' }}>Deployments</h2>
                <p style={{ margin: '0' }}>Ship production ready releases with review gates.</p>
              </dev-page-section>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Sidebar shell',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-sidebar {
                  --dev-sidebar-width: 280px;
                  --dev-sidebar-bg: #f8f9fa;
                  --dev-sidebar-border: #dee2e6;
                }
              `}</style>
              <dev-sidebar theme="light" class="custom-sidebar">
                <a slot="nav" data-active="true" href="#overview">Overview</a>
                <a slot="nav" href="#usage">Usage</a>
                <a slot="nav" href="#settings">Settings</a>
                <dev-card theme="light"><p>Page content lives here.</p></dev-card>
              </dev-sidebar>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-spacer {
                  --dev-spacer-size: 48px;
                }
              `}</style>
              <div>
                <dev-card theme="light"><p>Block above spacer</p></dev-card>
                <dev-spacer theme="light" class="custom-spacer"></dev-spacer>
                <dev-card theme="light"><p>Block below spacer (48px gap)</p></dev-card>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-split {
                  --dev-split-gap: 2rem;
                  --dev-split-ratio: 1fr 1fr;
                }
              `}</style>
              <dev-split theme="light" class="custom-split">
                <dev-card theme="light"><p>Equal width content.</p></dev-card>
                <dev-card theme="light"><p>Equal width content.</p></dev-card>
              </dev-split>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-stack {
                  --dev-stack-gap: 1.5rem;
                  --dev-stack-align: center;
                }
              `}</style>
              <dev-stack theme="light" class="custom-stack">
                <dev-button theme="light" variant="primary">Primary</dev-button>
                <dev-button theme="light" variant="secondary">Secondary</dev-button>
                <dev-button theme="light" variant="ghost">Ghost</dev-button>
              </dev-stack>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-sticky-footer {
                  --dev-sticky-footer-bg: #1e293b;
                  --dev-sticky-footer-text: #f1f5f9;
                  --dev-sticky-footer-padding: 1.5rem 2rem;
                }
              `}</style>
              <dev-sticky-footer theme="light" class="custom-sticky-footer">
                <span>Need a hand? Chat with support.</span>
                <div slot="actions">
                  <dev-button theme="light" variant="secondary" size="sm">Later</dev-button>
                  <dev-button theme="light" size="sm">Contact</dev-button>
                </div>
              </dev-sticky-footer>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-scroll-area {
                  --dev-scroll-area-scrollbar-width: 12px;
                  --dev-scroll-area-scrollbar-thumb: #7c3aed;
                  --dev-scroll-area-scrollbar-track: #f3f4f6;
                }
              `}</style>
              <div style={{ maxWidth: '500px' }}>
                <dev-scroll-area theme="light" max-height="200px" orientation="vertical" class="custom-scroll-area">
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ margin: '0 0 0.75rem 0' }}>Custom Scrollbar</h3>
                    <p style={{ margin: '0 0 0.5rem 0' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <p style={{ margin: '0 0 0.5rem 0' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <p style={{ margin: '0 0 0.5rem 0' }}>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                    <p style={{ margin: '0' }}>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                  </div>
                </dev-scroll-area>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const palette = document.getElementById('cmdPaletteCustom');
    const openBtn = document.getElementById('cmdPaletteBtnCustom');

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
              <>
                <style>{`
                  .custom-command {
                    --dev-command-bg: #1e293b;
                    --dev-command-text: #f1f5f9;
                    --dev-command-item-hover-bg: #334155;
                  }
                `}</style>
                <div>
                  <dev-button id="cmdPaletteBtnCustom" theme="light" variant="secondary" size="sm">Open Custom Command</dev-button>
                  <dev-command id="cmdPaletteCustom" theme="light" placeholder="Type a command&hellip;" class="custom-command">
                    <div data-command-item data-id="new" data-label="Create new file" data-icon="📄" data-group="File" data-shortcut="Cmd+N"></div>
                    <div data-command-item data-id="save" data-label="Save file" data-icon="💾" data-group="File" data-shortcut="Cmd+S"></div>
                    <div data-command-item data-id="search" data-label="Search files" data-icon="🔍" data-group="Edit" data-shortcut="Cmd+P"></div>
                    <div data-command-item data-id="settings" data-label="Open settings" data-icon="⚙️" data-group="View"></div>
                  </dev-command>
                </div>
              </>
            );
          },
        },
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
      },
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const ctxMenu = document.getElementById('ctxMenuCustom');
    const ctxTarget = document.getElementById('ctxTargetCustom');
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
              <>
                <style>{`
                  .custom-context-menu {
                    --dev-context-menu-bg: #0f172a;
                    --dev-context-menu-text: #e2e8f0;
                    --dev-context-menu-item-hover-bg: #1e293b;
                  }
                `}</style>
                <div>
                  <div id="ctxTargetCustom" style={{ padding: '2rem', border: '2px dashed #7c3aed', borderRadius: '0.5rem', textAlign: 'center', cursor: 'default' }}>
                    Right-click for custom styled menu
                  </div>
                  <dev-context-menu id="ctxMenuCustom" theme="light" class="custom-context-menu"></dev-context-menu>
                </div>
              </>
            );
          },
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-resizable {
                  --dev-resizable-handle-width: 8px;
                  --dev-resizable-handle-bg: #7c3aed;
                  --dev-resizable-handle-hover-bg: #6d28d9;
                }
              `}</style>
              <div style={{ height: '400px', border: '1px solid #ddd', borderRadius: '0.5rem', overflow: 'hidden' }}>
                <dev-resizable theme="light" size="300" min-size="150" max-size="500" orientation="horizontal" class="custom-resizable">
                  <div slot="panel" style={{ padding: '1rem', background: '#f5f1ea', height: '100%' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Custom Handle</h3>
                    <p style={{ margin: '0', fontSize: '0.875rem', color: '#6f6658' }}>Drag the purple handle to resize.</p>
                  </div>
                  <div style={{ padding: '1rem', height: '100%' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Main Content</h3>
                    <p style={{ margin: '0', fontSize: '0.875rem' }}>This area expands as you resize.</p>
                  </div>
                </dev-resizable>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-item {
                  --dev-item-bg: #fef3c7;
                  --dev-item-selected-bg: #fde68a;
                  --dev-item-padding: 1rem;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '0.5rem', maxWidth: '400px' }}>
                <dev-item theme="light" label="Email Notifications" description="Receive updates via email" icon="📧" class="custom-item"></dev-item>
                <dev-item theme="light" label="Push Notifications" description="Get alerts on your device" icon="🔔" selected class="custom-item"></dev-item>
              </div>
            </>
          ),
        },
      },
    },
  },
} as const satisfies DomainComponentCatalog;

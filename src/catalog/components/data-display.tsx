// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from '../jsx-factory';
import type { DomainComponentCatalog } from '../types';

export const dataDisplay = {
  title: 'Data Display',
  items: {
    accordion: {
      title: 'Accordion',
      description:
        'Collapsible content sections to save vertical space. Perfect for FAQs, documentation, settings groups, or anywhere dense information needs progressive disclosure. Supports single or multiple open panels. Improves scanability and reduces overwhelming UI.',
      usage: () => (
        <dev-accordion theme="light" multiple>
          <div data-label="Setup"><p>Install the CLI and log in with your API key.</p></div>
          <div data-label="Billing"><p>Track invoices, payouts, and tax settings in one place.</p></div>
          <div data-label="Security"><p>Rotate signing keys every 24 hours with one click.</p></div>
        </dev-accordion>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'High-contrast dark theme using CSS variables',
          usage: () => (
            <>
              <style>{`
                .custom-accordion {
                  /* Dark theme with vibrant accents */
                  --dev-accordion-item-bg: #1a1a2e;
                  --dev-accordion-item-border-color: #16213e;
                  --dev-accordion-item-radius: 12px;

                  --dev-accordion-trigger-bg: #0f3460;
                  --dev-accordion-trigger-hover-bg: #16213e;
                  --dev-accordion-trigger-text: #e94560;
                  --dev-accordion-trigger-padding: 20px;
                  --dev-accordion-trigger-font-weight: 700;

                  --dev-accordion-chevron-color: #e94560;
                  --dev-accordion-chevron-open-color: #00ff00;
                  --dev-accordion-chevron-transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s ease;

                  --dev-accordion-panel-text: #ffffff;
                  --dev-accordion-panel-border-color: #e94560;
                  --dev-accordion-gap: 1rem;
                }
              `}</style>
              <dev-accordion theme="light" multiple class="custom-accordion">
                <div data-label="Setup"><p>Install the CLI and log in with your API key.</p></div>
                <div data-label="Billing"><p>Track invoices, payouts, and tax settings in one place.</p></div>
                <div data-label="Security"><p>Rotate signing keys every 24 hours with one click.</p></div>
              </dev-accordion>
            </>
          ),
        },
      },
    },
    avatar: {
      title: 'Avatar',
      description:
        'Visual user representation showing profile image or initials fallback. Use in headers, comments, team lists, or anywhere user identity matters. Automatically generates colored backgrounds based on name. Supports multiple sizes for different contexts.',
      usage: () => (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <dev-avatar theme="light" name="Ada Lovelace"></dev-avatar>
          <dev-avatar theme="light" name="Grace Hopper" src="https://i.pravatar.cc/64?img=1"></dev-avatar>
          <dev-avatar theme="light" name="Linus Torvalds" size="lg"></dev-avatar>
        </div>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Large avatars with bold gradient and glowing border',
          usage: () => (
            <>
              <style>{`
                .custom-avatar {
                  --dev-avatar-size: 80px;
                  --dev-avatar-bg: linear-gradient(135deg, #ff0080 0%, #7928ca 50%, #0070f3 100%);
                  --dev-avatar-border: 4px solid #ffd700;
                  --dev-avatar-text: #ffffff;
                }
              `}</style>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <dev-avatar theme="light" name="Ada Lovelace" class="custom-avatar"></dev-avatar>
                <dev-avatar theme="light" name="Grace Hopper" class="custom-avatar"></dev-avatar>
                <dev-avatar theme="light" name="Alan Turing" class="custom-avatar"></dev-avatar>
              </div>
            </>
          ),
        },
      },
    },
    'avatar-group': {
      title: 'Avatar Group',
      description:
        'Compact display of multiple users with overflow handling. Shows team members, collaborators, or participants without taking excessive space. Displays count when exceeding max ("+2 more"). Perfect for project cards, document collaborators, or event attendees.',
      usage: () => (
        <dev-avatar-group theme="light" max="3">
          <dev-avatar theme="light" name="Alex Kim"></dev-avatar>
          <dev-avatar theme="light" name="Morgan Lee"></dev-avatar>
          <dev-avatar theme="light" name="Jordan Smith"></dev-avatar>
          <dev-avatar theme="light" name="Taylor Shaw"></dev-avatar>
        </dev-avatar-group>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Tightly stacked avatars with thick neon borders',
          usage: () => (
            <>
              <style>{`
                .custom-avatar-group {
                  --dev-avatar-group-spacing: -16px;
                  --dev-avatar-group-border: 4px solid #00ff00;
                }
                .custom-avatar-group dev-avatar {
                  --dev-avatar-bg: linear-gradient(135deg, #000000 0%, #434343 100%);
                  --dev-avatar-text: #00ff00;
                }
              `}</style>
              <dev-avatar-group theme="light" max="3" class="custom-avatar-group">
                <dev-avatar theme="light" name="Alex Kim"></dev-avatar>
                <dev-avatar theme="light" name="Morgan Lee"></dev-avatar>
                <dev-avatar theme="light" name="Jordan Smith"></dev-avatar>
                <dev-avatar theme="light" name="Taylor Shaw"></dev-avatar>
                <dev-avatar theme="light" name="River Chen"></dev-avatar>
              </dev-avatar-group>
            </>
          ),
        },
      },
    },
    badge: {
      title: 'Badge',
      description:
        'Small status indicator for metadata and states. Use for labels (Beta, New, Pro), statuses (Active, Pending, Failed), or categories. Color-coded variants provide instant visual meaning. Compact enough for inline use within text or table cells.',
      usage: () => (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <dev-badge theme="light" variant="neutral">Beta</dev-badge>
          <dev-badge theme="light" variant="info">Preview</dev-badge>
          <dev-badge theme="light" variant="success">Deployed</dev-badge>
          <dev-badge theme="light" variant="warning">Limited</dev-badge>
          <dev-badge theme="light" variant="danger">Breaking</dev-badge>
        </div>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Pill-shaped badges with custom colors and larger text',
          usage: () => (
            <>
              <style>{`
                .custom-badge-purple {
                  --dev-badge-bg: #7c3aed;
                  --dev-badge-text: #ffffff;
                  --dev-badge-border-color: #7c3aed;
                  --dev-badge-radius: 9999px;
                  --dev-badge-padding-x: 20px;
                  --dev-badge-padding-y: 8px;
                  --dev-badge-font-size: 16px;
                  --dev-badge-font-weight: 700;
                }
                .custom-badge-neon {
                  --dev-badge-bg: #000000;
                  --dev-badge-text: #00ff00;
                  --dev-badge-border-color: #00ff00;
                  --dev-badge-radius: 4px;
                  --dev-badge-padding-x: 16px;
                  --dev-badge-font-weight: 600;
                }
                .custom-badge-gradient {
                  --dev-badge-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  --dev-badge-text: #ffffff;
                  --dev-badge-border-color: transparent;
                  --dev-badge-radius: 8px;
                }
              `}</style>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <dev-badge theme="light" class="custom-badge-purple">Premium</dev-badge>
                <dev-badge theme="light" class="custom-badge-neon">Live</dev-badge>
                <dev-badge theme="light" class="custom-badge-gradient">Featured</dev-badge>
              </div>
            </>
          ),
        },
      },
    },
    card: {
      title: 'Card',
      description:
        'Flexible content container with optional header and footer. Universal building block for dashboards, product grids, blog posts, or any grouped content. Supports elevation levels for depth. Provides consistent padding and visual boundaries.',
      usage: () => (
        <dev-card theme="light">
          <div slot="header"><strong>Card Header</strong></div>
          <div><p>Card content lives here. Keep it simple and readable.</p></div>
          <div slot="footer">Footer actions</div>
        </dev-card>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Dark card with neon border and elevated shadow',
          usage: () => (
            <>
              <style>{`
                .custom-card-dark {
                  --dev-card-bg: #1a1a1a;
                  --dev-card-text: #ffffff;
                  --dev-card-border-color: #00ff00;
                  --dev-card-border-width: 3px;
                  --dev-card-radius: 20px;
                  --dev-card-padding: 32px;
                  --dev-card-shadow: 0 20px 60px rgba(0, 255, 0, 0.3);
                }
              `}</style>
              <dev-card theme="light" class="custom-card-dark">
                <div slot="header"><strong style={{ color: '#00ff00', fontSize: '20px' }}>Cyberpunk Card</strong></div>
                <div><p style={{ color: '#ffffff', margin: '0' }}>High-contrast dark card with neon accent and dramatic drop shadow.</p></div>
                <div slot="footer"><span style={{ color: '#00ff00' }}>⚡ Powered by CSS Variables</span></div>
              </dev-card>
            </>
          ),
        },
      },
    },
    'code-block': {
      title: 'Code Block',
      description:
        'Syntax-highlighted code display with optional filename and line numbers. Essential for documentation, tutorials, API references, or blogs. Provides professional code presentation with language detection. Includes copy-to-clipboard functionality.',
      usage: () => (
        <dev-code-block theme="light" language="typescript" filename="example.ts">
          {`const greet = (name: string) => {
  return 'Hello, ' + name + '!';
};`}
        </dev-code-block>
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
                .custom-code-block {
                  --dev-code-block-bg: #1e1e2e;
                  --dev-code-block-font-size: 15px;
                  --dev-code-block-padding: 1.5rem;
                }
              `}</style>
              <dev-code-block theme="light" language="typescript" filename="example.ts" class="custom-code-block">
                {`const greet = (name: string) => {
  return 'Hello, ' + name + '!';
};`}
              </dev-code-block>
            </>
          ),
        },
      },
    },
    'empty-state': {
      title: 'Empty State',
      description:
        'Friendly placeholder for empty lists, searches, or sections. Guides users to first action instead of showing blank space. Reduces confusion and abandonment. Include clear CTAs to help users get started. Better UX than "No results found".',
      usage: () => (
        <dev-empty-state theme="light" title="No monitors yet" description="Create your first check to keep uptime in sight." icon="⏱">
          <dev-button slot="actions" theme="light">Create monitor</dev-button>
          <dev-button slot="actions" theme="light" variant="secondary">View docs</dev-button>
        </dev-empty-state>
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
                .custom-empty-state {
                  --dev-empty-state-icon-size: 80px;
                  --dev-empty-state-title-color: #7c3aed;
                  --dev-empty-state-padding: 3rem;
                }
              `}</style>
              <dev-empty-state theme="light" title="No monitors yet" description="Create your first check to keep uptime in sight." icon="⏱" class="custom-empty-state">
                <dev-button slot="actions" theme="light">Create monitor</dev-button>
                <dev-button slot="actions" theme="light" variant="secondary">View docs</dev-button>
              </dev-empty-state>
            </>
          ),
        },
      },
    },
    table: {
      title: 'Table',
      description:
        'Simple data table with optional sorting. Use for small-to-medium datasets (under 100 rows) with basic display needs. Handles empty and loading states gracefully. For advanced features (filtering, pagination), use DataTable instead.',
      usage: () => (
        <dev-table
          theme="light"
          columns='[{"key":"name","label":"Name","sortable":true},{"key":"role","label":"Role"},{"key":"status","label":"Status","sortable":true}]'
          rows='[{"name":"api.gateway","role":"Service","status":"Healthy"},{"name":"billing.worker","role":"Worker","status":"Degraded"},{"name":"docs","role":"Static","status":"Healthy"}]'>
        </dev-table>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'empty': {
          label: 'Empty state',
          description: 'Table with no data shows a helpful empty state with optional action slot.',
          usage: () => (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <dev-table
                theme="light"
                columns='[{"key":"name","label":"Name"},{"key":"email","label":"Email"}]'
                rows='[]'
                empty-text="No users found">
                <dev-button slot="empty-action" theme="light" variant="primary" size="sm">Add User</dev-button>
              </dev-table>
            </div>
          ),
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Terminal-style table with dark header and neon hover effects',
          usage: () => (
            <>
              <style>{`
                .custom-table-terminal {
                  --dev-table-header-bg: #000000;
                  --dev-table-header-text: #00ff00;
                  --dev-table-header-font-weight: 700;
                  --dev-table-header-padding: 16px 20px;

                  --dev-table-row-bg: #0a0a0a;
                  --dev-table-row-hover-bg: #1a1a1a;
                  --dev-table-row-border-color: #00ff00;
                  --dev-table-cell-padding: 14px 20px;

                  --dev-table-border-color: #00ff00;
                }
              `}</style>
              <dev-table
                theme="light"
                class="custom-table-terminal"
                columns='[{"key":"name","label":"Name","sortable":true},{"key":"role","label":"Role"},{"key":"status","label":"Status","sortable":true}]'
                rows='[{"name":"api.gateway","role":"Service","status":"Healthy"},{"name":"billing.worker","role":"Worker","status":"Degraded"},{"name":"docs","role":"Static","status":"Healthy"}]'>
              </dev-table>
            </>
          ),
        },
      },
    },
    tag: {
      title: 'Tag',
      description:
        'Interactive labels for categories, filters, or selections. Use solid variant for static labels (keywords, topics). Enable filter mode for toggleable filters (search refinement). Add dismissible for removable selections (applied filters, email chips).',
      usage: () => (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <dev-tag theme="light">Runtime</dev-tag>
          <dev-tag theme="light" variant="outline" filter selected>Serverless</dev-tag>
          <dev-tag theme="light" dismissible>Clear</dev-tag>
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
                .custom-tag {
                  --dev-tag-bg: #7c3aed;
                  --dev-tag-text: #ffffff;
                  --dev-tag-radius: 16px;
                }
              `}</style>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <dev-tag theme="light" class="custom-tag">Runtime</dev-tag>
                <dev-tag theme="light" variant="outline" filter selected>Serverless</dev-tag>
              </div>
            </>
          ),
        },
      },
    },
    'aspect-ratio': {
      title: 'Aspect Ratio',
      description:
        'Forces content to maintain specific width:height ratio. Essential for responsive images, video embeds, or placeholder content that must preserve proportions. Prevents layout shift during load. Common ratios: 16:9 (video), 4:3 (photos), 1:1 (avatars).',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem', maxWidth: '600px' }}>
          <dev-aspect-ratio theme="light" ratio="16/9">
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #2e7d6e 0%, #276a5e 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              16:9 Aspect Ratio
            </div>
          </dev-aspect-ratio>
          <dev-aspect-ratio theme="light" ratio="4/3">
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #6f6658 0%, #4a433a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              4:3 Aspect Ratio
            </div>
          </dev-aspect-ratio>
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
                .custom-aspect-ratio {
                  --dev-aspect-ratio-bg: #f3f4f6;
                  --dev-aspect-ratio-border: 2px solid #d1d5db;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '1rem', maxWidth: '600px' }}>
                <dev-aspect-ratio theme="light" ratio="16/9" class="custom-aspect-ratio">
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                    Custom 16:9
                  </div>
                </dev-aspect-ratio>
              </div>
            </>
          ),
        },
      },
    },
    carousel: {
      title: 'Carousel',
      description:
        'Horizontal content slider with navigation controls and indicators. Use for image galleries, testimonials, feature showcases, or product views. Supports auto-play, looping, and swipe gestures. Caution: can reduce accessibility and engagement if overused.',
      usage: () => (
        <div style={{ maxWidth: '600px' }}>
          <dev-carousel theme="light" show-indicators show-controls loop>
            <div style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #2e7d6e 0%, #276a5e 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 600 }}>
              Slide 1
            </div>
            <div style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #6f6658 0%, #4a433a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 600 }}>
              Slide 2
            </div>
            <div style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #084CCF 0%, #0639a1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 600 }}>
              Slide 3
            </div>
          </dev-carousel>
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
                .custom-carousel {
                  --dev-carousel-indicator-color: #7c3aed;
                  --dev-carousel-control-bg: #7c3aed;
                  --dev-carousel-control-color: #ffffff;
                }
              `}</style>
              <div style={{ maxWidth: '600px' }}>
                <dev-carousel theme="light" show-indicators show-controls loop class="custom-carousel">
                  <div style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 600 }}>
                    Slide 1
                  </div>
                  <div style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 600 }}>
                    Slide 2
                  </div>
                </dev-carousel>
              </div>
            </>
          ),
        },
      },
    },
    calendar: {
      title: 'Calendar',
      description:
        'Standalone month grid for date selection without input field. Use when building custom date pickers or scheduling interfaces. Supports same modes as DatePicker (single/multiple/range). More flexible than DatePicker but requires custom UI integration.',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const demoCalendar = document.getElementById('demoCalendar');
  demoCalendar?.addEventListener('date-select', (e) => {
    console.log('Selected', e.detail);
  });
        `);
        return (
          <div style={{ maxWidth: '420px' }}>
            <dev-calendar id="demoCalendar" theme="light" mode="range" month="2024-08" selected='["2024-08-05","2024-08-08"]'></dev-calendar>
          </div>
        );
      },
      stories: {
        'default': {
          label: 'Range Selection',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (globalThis as any).__appendSupportScript?.(`
  const demoCalendarCustom = document.getElementById('demoCalendarCustom');
  demoCalendarCustom?.addEventListener('date-select', (e) => {
    console.log('Selected', e.detail);
  });
            `);
            return (
              <>
                <style>{`
                  .custom-calendar {
                    --dev-calendar-selected-bg: #7c3aed;
                    --dev-calendar-selected-text: #ffffff;
                    --dev-calendar-today-border: #f59e0b;
                  }
                `}</style>
                <div style={{ maxWidth: '420px' }}>
                  <dev-calendar id="demoCalendarCustom" theme="light" mode="range" month="2024-08" selected='["2024-08-05","2024-08-08"]' class="custom-calendar"></dev-calendar>
                </div>
              </>
            );
          },
        },
      },
    },
    chart: {
      title: 'Chart',
      description:
        'Simple SVG charts for basic data visualization. Use for dashboards, reports, or analytics views. Supports line (trends), bar (comparisons), and area (volumes) types. Lightweight alternative to heavy charting libraries for simple use cases.',
      usage: () => (
        <dev-chart
          theme="light"
          type="area"
          data='[{"label":"Mon","value":12},{"label":"Tue","value":18},{"label":"Wed","value":9},{"label":"Thu","value":22},{"label":"Fri","value":16}]'>
        </dev-chart>
      ),
      stories: {
        'default': {
          label: 'Area',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-chart {
                  --dev-chart-color: #7c3aed;
                  --dev-chart-grid-color: #e5e7eb;
                  --dev-chart-label-color: #6b7280;
                }
              `}</style>
              <dev-chart
                theme="light"
                type="area"
                class="custom-chart"
                data='[{"label":"Mon","value":12},{"label":"Tue","value":18},{"label":"Wed","value":9},{"label":"Thu","value":22},{"label":"Fri","value":16}]'>
              </dev-chart>
            </>
          ),
        },
      },
    },
    'data-table': {
      title: 'Data Table',
      description:
        'Full-featured table with built-in filtering, sorting, and pagination. Use for large datasets (100+ rows), admin panels, or data-heavy applications. More powerful than Table component. Handles performance and UX concerns for big data automatically.',
      usage: () => (
        <dev-data-table
          theme="light"
          page-size="5"
          columns='[{"key":"service","label":"Service","sortable":true},{"key":"region","label":"Region"},{"key":"status","label":"Status","sortable":true}]'
          rows='[
            {"service":"api.gateway","region":"us-east","status":"healthy"},
            {"service":"billing","region":"us-east","status":"degraded"},
            {"service":"auth","region":"eu-west","status":"healthy"},
            {"service":"jobs","region":"us-west","status":"healthy"},
            {"service":"metrics","region":"eu-west","status":"maintenance"},
            {"service":"docs","region":"us-east","status":"healthy"}
          ]'>
        </dev-data-table>
      ),
      stories: {
        'default': {
          label: 'Filterable',
          description: '',
        },
        'empty': {
          label: 'Empty state',
          description: 'DataTable with no data shows a helpful empty state with optional action slot.',
          usage: () => (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <dev-data-table
                theme="light"
                page-size="5"
                columns='[{"key":"service","label":"Service"},{"key":"region","label":"Region"}]'
                rows='[]'
                empty-text="No services configured">
                <dev-button slot="empty-action" theme="light" variant="primary" size="sm">Add Service</dev-button>
              </dev-data-table>
            </div>
          ),
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-data-table {
                  --dev-data-table-header-bg: #1e293b;
                  --dev-data-table-header-text: #f1f5f9;
                  --dev-data-table-row-hover-bg: #f0f9ff;
                }
              `}</style>
              <dev-data-table
                theme="light"
                page-size="5"
                class="custom-data-table"
                columns='[{"key":"service","label":"Service","sortable":true},{"key":"region","label":"Region"},{"key":"status","label":"Status","sortable":true}]'
                rows='[
                  {"service":"api.gateway","region":"us-east","status":"healthy"},
                  {"service":"billing","region":"us-east","status":"degraded"},
                  {"service":"auth","region":"eu-west","status":"healthy"},
                  {"service":"jobs","region":"us-west","status":"healthy"},
                  {"service":"metrics","region":"eu-west","status":"maintenance"},
                  {"service":"docs","region":"us-east","status":"healthy"}
                ]'>
              </dev-data-table>
            </>
          ),
        },
      },
    },
  },
} as const satisfies DomainComponentCatalog;

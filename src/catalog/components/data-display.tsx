// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h } from '../jsx-factory';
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
    },
    calendar: {
      title: 'Calendar',
      description:
        'Standalone month grid for date selection without input field. Use when building custom date pickers or scheduling interfaces. Supports same modes as DatePicker (single/multiple/range). More flexible than DatePicker but requires custom UI integration.',
      usage: () => {
        const calendar = (<dev-calendar id="demoCalendar" theme="light" mode="range" month="2024-08" selected='["2024-08-05","2024-08-08"]'></dev-calendar>);
        calendar.addEventListener('date-select', (e: CustomEvent) => {
          console.log('Selected', e.detail);
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const demoCalendar = document.getElementById('demoCalendar');
  demoCalendar?.addEventListener('date-select', (e) => {
    console.log('Selected', e.detail);
  });
        `);
        return (
          <div style={{ maxWidth: '420px' }}>
            {calendar}
          </div>
        );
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
    },
  },
} as const satisfies DomainComponentCatalog;

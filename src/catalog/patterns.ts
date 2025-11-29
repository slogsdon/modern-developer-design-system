export const patterns = {
  heroProof: {
    title: 'Hero with proof',
    description: 'Landing page hero showcasing product value with code examples. Left side: headline, subtext, CTA buttons, and social proof. Right side: tabbed code snippets proving ease of use. Perfect for developer tools, APIs, or technical products where "show, don\'t tell" matters.',
    usage: `<dev-page-section>
  <dev-split gap="3rem" ratio="1.1fr 0.9fr">
    <dev-stack gap="1.25rem">
      <dev-badge theme="light" variant="accent">Open source</dev-badge>
      <h1 style="margin:0;">Ship developer tools without design debt.</h1>
      <p style="margin:0;color:var(--text-secondary);">
        Native web components, sensible defaults, and intentional spacing.
      </p>
      <dev-cluster gap="0.75rem">
        <dev-button theme="light" variant="primary">Start free</dev-button>
        <dev-button theme="light" variant="secondary">View docs</dev-button>
      </dev-cluster>
      <dev-cluster gap="0.5rem" align="center">
        <dev-avatar theme="light" initials="FH"></dev-avatar>
        <span style="color:var(--text-secondary);">Loved by fast-moving teams</span>
      </dev-cluster>
    </dev-stack>
    <dev-card theme="light" padding="6">
      <dev-tabs theme="light">
        <div data-label="API">
          <dev-code-block theme="light" language="typescript" filename="client.ts">
import { Client } from '@modern-dev/sdk'
const client = new Client({ apiKey: 'sk_live_&hellip;' })
await client.deploy({ project: 'docs-site' })
          </dev-code-block>
        </div>
        <div data-label="CLI">
          <dev-code-block theme="light" language="bash" filename="deploy.sh">
modern-dev deploy --project docs-site --watch
          </dev-code-block>
        </div>
      </dev-tabs>
    </dev-card>
  </dev-split>
</dev-page-section>`.trim(),
  },
  featureGrid: {
    title: 'Feature grid',
    description: 'Responsive grid showcasing 3+ product features or benefits. Each card contains icon/title/description. Auto-adapts columns on mobile. Use for "Why choose us" sections, feature highlights, or value propositions. Common on SaaS landing pages and product marketing sites.',
    usage: `<dev-page-section>
  <dev-stack gap="1.5rem" align="start">
    <div>
      <p style="margin:0;color:var(--text-secondary);">Why it works</p>
      <h2 style="margin:0;">Clean primitives for serious UIs</h2>
    </div>
    <dev-grid gap="1.5rem" min="260px">
      <dev-card theme="light">
        <h3 slot="header">Flat and fast</h3>
        <p>No shadows by default, just crisp borders and type.</p>
      </dev-card>
      <dev-card theme="light">
        <h3 slot="header">Code-first</h3>
        <p>Shadow DOM encapsulation that respects your data.</p>
      </dev-card>
      <dev-card theme="light">
        <h3 slot="header">Theme aware</h3>
        <p>Flip <code>theme="dark"</code> and keep the accent consistent.</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  dashboardShell: {
    title: 'Sidebar dashboard',
    description: 'Complete dashboard layout with left navigation, top toolbar with actions, and data table card. Foundation for admin panels, analytics dashboards, or application interiors. Combines Sidebar, Toolbar, and Table components into production-ready structure.',
    usage: `<dev-sidebar theme="light">
  <a slot="nav" data-active="true" href="#overview">Overview</a>
  <a slot="nav" href="#usage">Usage</a>
  <a slot="nav" href="#settings">Settings</a>

  <dev-stack gap="1.5rem">
    <dev-toolbar theme="light">
      <span slot="title">Deployments</span>
      <dev-cluster slot="actions">
        <dev-button theme="light" size="sm">New deploy</dev-button>
        <dev-button theme="light" variant="secondary" size="sm">Docs</dev-button>
      </dev-cluster>
    </dev-toolbar>

    <dev-card theme="light" padding="6">
      <dev-table theme="light">
        <table>
          <thead>
            <tr>
              <th>Release</th>
              <th>Status</th>
              <th>Elapsed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>v1.4.2</td>
              <td><dev-badge theme="light" variant="success">Healthy</dev-badge></td>
              <td>3m 24s</td>
            </tr>
            <tr>
              <td>v1.4.1</td>
              <td><dev-badge theme="light" variant="warning">Degraded</dev-badge></td>
              <td>6m 02s</td>
            </tr>
          </tbody>
        </table>
      </dev-table>
    </dev-card>
  </dev-stack>
</dev-sidebar>`.trim(),
  },
  docsWithCode: {
    title: 'Docs + code tabs',
    description: 'Documentation pattern with tabbed interface: Guide tab for instructions, Code tab for implementation. Keeps context and examples together without overwhelming users. Essential for API documentation, SDK guides, or technical tutorials where users toggle between theory and practice.',
    usage: `<dev-page-section>
  <dev-card theme="light" padding="6">
    <dev-tabs theme="light" selected-index="0">
      <div data-label="Guide">
        <dev-stack gap="0.75rem">
          <h3 style="margin:0;">Deploy pipeline</h3>
          <p style="margin:0;">Push to main triggers preview deploys with rollback guards.</p>
          <dev-alert theme="light" variant="info">Ship weekly; keep deploys under 10 minutes.</dev-alert>
        </dev-stack>
      </div>
      <div data-label="Code">
        <dev-code-block theme="light" language="yaml" filename=".modern-dev.yml">
deploy:
  env: production
  commands:
    - npm ci
    - npm run build
    - npm run check
        </dev-code-block>
      </div>
    </dev-tabs>
  </dev-card>
</dev-page-section>`.trim(),
  },
  emptyRecovery: {
    title: 'Empty state with actions',
    description: 'User-friendly empty state card guiding next steps. Includes icon, descriptive text, and action buttons (create resource + view docs). Use instead of blank tables or lists. Reduces confusion and drives engagement. Common in dashboards, project lists, or settings where users start with zero data.',
    usage: `<dev-card theme="light" padding="6">
  <dev-empty-state theme="light" title="No monitors yet" description="Create your first check to keep uptime in sight." icon="⏱">
    <dev-button slot="actions" theme="light">Create monitor</dev-button>
    <dev-button slot="actions" theme="light" variant="secondary">View docs</dev-button>
  </dev-empty-state>
</dev-card>`.trim(),
  },
  headerNav: {
    title: 'Header / Navbar',
    description: 'Website header with logo/brand on left, navigation links in center, and CTA button on right. Standard layout for marketing sites, landing pages, or web apps. Responsive-ready pattern that typically sticks to top on scroll. Pair with footer for complete page frame.',
    usage: `<dev-page-section>
  <dev-toolbar theme="light">
    <div slot="title" style="display:flex; align-items:center; gap:0.5rem;">
      <dev-badge theme="light" variant="accent">MD</dev-badge>
      <strong>Modern Developer</strong>
    </div>
    <dev-cluster slot="actions" gap="1rem" align="center">
      <a href="#product">Product</a>
      <a href="#pricing">Pricing</a>
      <a href="#docs">Docs</a>
      <dev-button theme="light" size="sm">Get started</dev-button>
    </dev-cluster>
  </dev-toolbar>
</dev-page-section>`.trim(),
  },
  footer: {
    title: 'Footer',
    description: 'Site footer with brand info, link columns (Product, Company, Legal), and copyright. Auto-responsive grid adapts columns on mobile. Place at bottom of every page for consistent navigation and legal compliance. Essential for professional websites and web applications.',
    usage: `<dev-page-section>
  <dev-grid gap="1.5rem" min="220px">
    <div>
      <strong>Modern Developer</strong>
      <p style="color:var(--text-secondary);">Design-first web components for product teams.</p>
    </div>
    <div>
      <p style="margin:0 0 0.5rem 0; color:var(--text-secondary);">Product</p>
      <ul style="padding:0; margin:0; list-style:none; display:grid; gap:0.35rem;">
        <li><a href="#">Features</a></li>
        <li><a href="#">Changelog</a></li>
        <li><a href="#">Roadmap</a></li>
      </ul>
    </div>
    <div>
      <p style="margin:0 0 0.5rem 0; color:var(--text-secondary);">Company</p>
      <ul style="padding:0; margin:0; list-style:none; display:grid; gap:0.35rem;">
        <li><a href="#">About</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Careers</a></li>
      </ul>
    </div>
    <div>
      <p style="margin:0 0 0.5rem 0; color:var(--text-secondary);">Legal</p>
      <ul style="padding:0; margin:0; list-style:none; display:grid; gap:0.35rem;">
        <li><a href="#">Privacy</a></li>
        <li><a href="#">Terms</a></li>
        <li><a href="#">Security</a></li>
      </ul>
    </div>
  </dev-grid>
  <dev-separator style="margin:1.5rem 0;"></dev-separator>
  <p style="margin:0; color:var(--text-secondary);">© 2024 Modern Developer. All rights reserved.</p>
</dev-page-section>`.trim(),
  },
  statsBand: {
    title: 'Stats section',
    description: 'Grid of impressive metrics (deploys/month, uptime, user count) in card format. Builds trust and credibility through social proof. Common on landing pages below hero or in "About" sections. Use real numbers if possible - inflated metrics hurt credibility.',
    usage: `<dev-page-section>
  <dev-grid gap="1rem" min="200px">
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Deploys / month</p>
      <h2 style="margin:0;">48k</h2>
    </dev-card>
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Avg latency</p>
      <h2 style="margin:0;">164 ms</h2>
    </dev-card>
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Uptime</p>
      <h2 style="margin:0;">99.99%</h2>
    </dev-card>
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Teams</p>
      <h2 style="margin:0;">1,240+</h2>
    </dev-card>
  </dev-grid>
</dev-page-section>`.trim(),
  },
  testimonials: {
    title: 'Testimonials',
    description: 'Customer testimonial cards with quote, avatar, name, and role/company. Powerful social proof for landing pages or pricing pages. Shows real users, not stock photos. Place near CTAs to boost conversions. Keep quotes specific and authentic - avoid generic praise.',
    usage: `<dev-page-section>
  <dev-stack gap="1.5rem">
    <div>
      <p style="margin:0;color:var(--text-secondary);">Trusted by builders</p>
      <h2 style="margin:0;">Loved by fast-moving teams</h2>
    </div>
    <dev-grid gap="1.25rem" min="260px">
      <dev-card theme="light" padding="5">
        <p style="margin:0 0 1rem 0;">“We rebuilt our dashboard in a week with these primitives.”</p>
        <dev-cluster align="center" gap="0.75rem">
          <dev-avatar theme="light" name="Alex Kim"></dev-avatar>
          <dev-stack gap="0.15rem">
            <strong>Alex Kim</strong>
            <span style="color:var(--text-secondary);">CTO, Relay</span>
          </dev-stack>
        </dev-cluster>
      </dev-card>
      <dev-card theme="light" padding="5">
        <p style="margin:0 0 1rem 0;">“Shadow DOM defaults that stay fast and predictable.”</p>
        <dev-cluster align="center" gap="0.75rem">
          <dev-avatar theme="light" name="Morgan Lee"></dev-avatar>
          <dev-stack gap="0.15rem">
            <strong>Morgan Lee</strong>
            <span style="color:var(--text-secondary);">VP Eng, Edgebit</span>
          </dev-stack>
        </dev-cluster>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  pricing: {
    title: 'Pricing section',
    description: 'Standard 3-tier pricing layout (Starter/Growth/Enterprise) with features and CTAs. Middle tier typically highlighted as "most popular." Use for SaaS products, subscription services, or tiered offerings. Keep feature lists scannable - users compare vertically.',
    usage: `<dev-page-section>
  <dev-stack gap="1.5rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">Simple pricing</p>
      <h2 style="margin:0;">Pick your track</h2>
    </div>
    <dev-grid gap="1.25rem" min="260px">
      <dev-card theme="light" padding="6">
        <h3 slot="header">Starter</h3>
        <p style="margin:0;">$19/mo</p>
        <ul>
          <li>1 project</li>
          <li>Community support</li>
        </ul>
        <dev-button theme="light" variant="secondary">Choose Starter</dev-button>
      </dev-card>
      <dev-card theme="light" padding="6">
        <h3 slot="header">Growth</h3>
        <p style="margin:0;">$49/mo</p>
        <ul>
          <li>Unlimited projects</li>
          <li>Priority support</li>
          <li>Audit logging</li>
        </ul>
        <dev-button theme="light">Choose Growth</dev-button>
      </dev-card>
      <dev-card theme="light" padding="6">
        <h3 slot="header">Enterprise</h3>
        <p style="margin:0;">Let’s talk</p>
        <ul>
          <li>SSO/SAML</li>
          <li>VPC peering</li>
          <li>Dedicated support</li>
        </ul>
        <dev-button theme="light" variant="secondary">Contact sales</dev-button>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  faq: {
    title: 'FAQ section',
    description: 'Frequently asked questions using accordion for space efficiency. Addresses objections, reduces support load, and improves conversions. Place after pricing or near bottom of landing pages. Start with most common/important questions. Keep answers concise with links to docs for details.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">Answers</p>
      <h2 style="margin:0;">Frequently asked questions</h2>
    </div>
    <dev-accordion theme="light" multiple>
      <div data-label="Is there a free tier?"><p>Yes, up to 3 projects and 10k events/month.</p></div>
      <div data-label="Do you support SSO?"><p>Growth and Enterprise plans include SSO and SCIM.</p></div>
      <div data-label="Can I self-host?"><p>Enterprise customers can self-host; contact sales.</p></div>
    </dev-accordion>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  logoCloud: {
    title: 'Logo cloud',
    description: 'Horizontal display of customer/partner company names or logos. Builds credibility through brand association. Place below hero section with "Trusted by" heading. Use actual customer names if logos aren\'t available. Effective social proof for B2B products.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="start">
    <p style="margin:0; color:var(--text-secondary);">Trusted by teams shipping fast</p>
    <dev-cluster gap="1.5rem" wrap>
      <dev-badge theme="light" variant="neutral">Protocol</dev-badge>
      <dev-badge theme="light" variant="neutral">Helix</dev-badge>
      <dev-badge theme="light" variant="neutral">Northwind</dev-badge>
      <dev-badge theme="light" variant="neutral">Lumen</dev-badge>
    </dev-cluster>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  teamSection: {
    title: 'Team section',
    description: 'Meet the team grid with avatars, names, and roles. Humanizes the company and builds trust. Essential for "About" pages, especially for startups or small companies. Consider linking to LinkedIn profiles. Shows you\'re real people, not just a product.',
    usage: `<dev-page-section>
  <dev-stack gap="1.25rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">People behind the product</p>
      <h2 style="margin:0;">Meet the team</h2>
    </div>
    <dev-grid gap="1.25rem" min="220px">
      <dev-card theme="light" padding="5">
        <dev-avatar theme="light" name="Ava Patel" size="lg"></dev-avatar>
        <h3 style="margin:0.75rem 0 0 0;">Ava Patel</h3>
        <p style="margin:0; color:var(--text-secondary);">CEO</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-avatar theme="light" name="Riley Chen" size="lg"></dev-avatar>
        <h3 style="margin:0.75rem 0 0 0;">Riley Chen</h3>
        <p style="margin:0; color:var(--text-secondary);">CTO</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-avatar theme="light" name="Samira Lee" size="lg"></dev-avatar>
        <h3 style="margin:0.75rem 0 0 0;">Samira Lee</h3>
        <p style="margin:0; color:var(--text-secondary);">Head of Design</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  contactSection: {
    title: 'Contact section',
    description: 'Two-column contact layout: form on left (name, email, message), contact details on right (address, phone, email). Standard for "Contact Us" pages. Keep form simple - more fields = lower completion rates. Include multiple contact methods for user preference.',
    usage: `<dev-page-section>
  <dev-grid gap="1.5rem" min="300px">
    <dev-card theme="light" padding="6">
      <h3 slot="header">Contact us</h3>
      <dev-stack gap="1rem">
        <dev-input theme="light" label="Name" placeholder="Your name"></dev-input>
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-textarea theme="light" label="Message" rows="4" placeholder="How can we help?"></dev-textarea>
        <dev-button theme="light">Send message</dev-button>
      </dev-stack>
    </dev-card>
    <dev-card theme="light" padding="6">
      <h3 slot="header">Visit or call</h3>
      <p style="margin:0 0 0.5rem 0;">123 Market St, Suite 400</p>
      <p style="margin:0 0 0.5rem 0;">San Francisco, CA</p>
      <p style="margin:0;">support@moderndev.dev</p>
      <p style="margin:0;">(415) 555-0123</p>
    </dev-card>
  </dev-grid>
</dev-page-section>`.trim(),
  },
  blogPreview: {
    title: 'Blog preview',
    description: 'Grid of latest blog post cards with category badge, title, and excerpt. Common on homepages to showcase content. Drives traffic to blog and demonstrates thought leadership. Link "View all posts" to full blog. Keep titles compelling and excerpts concise.',
    usage: `<dev-page-section>
  <dev-stack gap="1.25rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">From the blog</p>
      <h2 style="margin:0;">Latest posts</h2>
    </div>
    <dev-grid gap="1.25rem" min="260px">
      <dev-card theme="light" padding="5">
        <dev-badge theme="light" variant="neutral">Changelog</dev-badge>
        <h3 style="margin:0.75rem 0 0 0;">November updates</h3>
        <p style="margin:0; color:var(--text-secondary);">New components, faster builds, and better docs navigation.</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-badge theme="light" variant="neutral">Design</dev-badge>
        <h3 style="margin:0.75rem 0 0 0;">Anti-bootstrap spacing</h3>
        <p style="margin:0; color:var(--text-secondary);">How we keep surfaces flat while staying expressive.</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-badge theme="light" variant="neutral">Guides</dev-badge>
        <h3 style="margin:0.75rem 0 0 0;">Shadow DOM patterns</h3>
        <p style="margin:0; color:var(--text-secondary);">Best practices for theme propagation and focus management.</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  authLogin: {
    title: 'Auth – Login',
    description: 'Centered login form with email and password fields. Minimal distraction design focuses user on authentication. Place "Forgot password?" link near password field. Add "Create account" link for new users. Keep centered and constrained width (max 420px) for visual focus.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="center">
    <dev-card theme="light" padding="6" style="max-width:420px; width:100%;">
      <h2 slot="header" style="margin:0;">Log in</h2>
      <dev-stack gap="0.75rem">
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-input theme="light" label="Password" type="password" placeholder="••••••••"></dev-input>
        <dev-button theme="light">Sign in</dev-button>
      </dev-stack>
    </dev-card>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  authRegister: {
    title: 'Auth – Register',
    description: 'Centered signup form with name, email, and password. Minimal fields maximize completion rates - collect more info later. Add password requirements hint below field. Include "Already have account?" link to login. Consider social auth options to reduce friction.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="center">
    <dev-card theme="light" padding="6" style="max-width:440px; width:100%;">
      <h2 slot="header" style="margin:0;">Create account</h2>
      <dev-stack gap="0.75rem">
        <dev-input theme="light" label="Name" placeholder="Your name"></dev-input>
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-input theme="light" label="Password" type="password" placeholder="••••••••"></dev-input>
        <dev-button theme="light">Create account</dev-button>
      </dev-stack>
    </dev-card>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  authForgot: {
    title: 'Auth – Forgot password',
    description: 'Simple password reset form with just email field. Sends reset link to user. Keep minimal - single purpose reduces confusion. Add helpful copy explaining what happens next. Include "Back to login" link for navigation. Show success message after submission.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="center">
    <dev-card theme="light" padding="6" style="max-width:380px; width:100%;">
      <h2 slot="header" style="margin:0;">Reset password</h2>
      <dev-stack gap="0.75rem">
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-button theme="light">Send reset link</dev-button>
      </dev-stack>
    </dev-card>
  </dev-stack>
</dev-page-section>`.trim(),
  },
};

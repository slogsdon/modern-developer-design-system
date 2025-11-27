# Composition Patterns

Pre-baked blocks built from the existing components so you can drop in confident layouts without design guesswork. All examples work in light or dark mode; flip with `theme="dark"` where needed.

## Quick rules
- Use `dev-page-section` to keep section width and rhythm consistent.
- Keep a single accent and minimal elevation (per `technical-analysis.md`).
- Prefer `dev-stack` for vertical spacing and `dev-cluster` for inline button/link groups.

## Hero with CTA + Proof
Purpose: headline, support text, action buttons, and a code receipt to show legitimacy.

```html
<dev-page-section>
  <dev-split gap="3rem" ratio="1.1fr 0.9fr">
    <dev-stack gap="1.25rem">
      <dev-badge variant="accent">Open source</dev-badge>
      <h1 style="margin:0;">Ship developer tools without design debt.</h1>
      <p style="margin:0;color:var(--text-secondary);">
        Native web components, sensible defaults, and intentional spacing.
      </p>
      <dev-cluster gap="0.75rem">
        <dev-button variant="primary">Start free</dev-button>
        <dev-button variant="secondary">View docs</dev-button>
      </dev-cluster>
      <dev-cluster gap="0.5rem" align="center">
        <dev-avatar initials="FH"></dev-avatar>
        <span style="color:var(--text-secondary);">Loved by fast-moving teams</span>
      </dev-cluster>
    </dev-stack>
    <dev-card padding="6">
      <dev-tabs>
        <div data-label="API">
          <dev-code-block language="typescript" filename="client.ts">
import { Client } from '@modern-dev/sdk'
const client = new Client({ apiKey: 'sk_live_...' })
await client.deploy({ project: 'docs-site' })
          </dev-code-block>
        </div>
        <div data-label="CLI">
          <dev-code-block language="bash" filename="deploy.sh">
modern-dev deploy --project docs-site --watch
          </dev-code-block>
        </div>
      </dev-tabs>
    </dev-card>
  </dev-split>
</dev-page-section>
```

## Feature Grid
Purpose: trio or more of capability cards with balanced whitespace.

```html
<dev-page-section>
  <dev-stack gap="1.5rem" align="start">
    <div>
      <p style="margin:0;color:var(--text-secondary);">Why it works</p>
      <h2 style="margin:0;">Clean primitives for serious UIs</h2>
    </div>
    <dev-grid gap="1.5rem" min="260px">
      <dev-card>
        <h3 slot="header">Flat and fast</h3>
        <p>No shadows by default, just crisp borders and type.</p>
      </dev-card>
      <dev-card>
        <h3 slot="header">Code-first</h3>
        <p>Components stay in the Shadow DOM and honor your data.</p>
      </dev-card>
      <dev-card>
        <h3 slot="header">Theme aware</h3>
        <p>Flip `theme="dark"` and keep the accent consistent.</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>
```

## Sidebar Shell for Dashboards
Purpose: app chrome with persistent navigation and content area.

```html
<dev-sidebar>
  <a slot="nav" data-active="true" href="#overview">Overview</a>
  <a slot="nav" href="#usage">Usage</a>
  <a slot="nav" href="#settings">Settings</a>

  <dev-stack gap="1.5rem">
    <dev-toolbar>
      <span slot="title">Deployments</span>
      <dev-cluster slot="actions">
        <dev-button size="sm">New deploy</dev-button>
        <dev-button variant="secondary" size="sm">Docs</dev-button>
      </dev-cluster>
    </dev-toolbar>

    <dev-card padding="6">
      <dev-table>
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
              <td><dev-badge variant="success">Healthy</dev-badge></td>
              <td>3m 24s</td>
            </tr>
            <tr>
              <td>v1.4.1</td>
              <td><dev-badge variant="warning">Degraded</dev-badge></td>
              <td>6m 02s</td>
            </tr>
          </tbody>
        </table>
      </dev-table>
    </dev-card>
  </dev-stack>
</dev-sidebar>
```

## Settings Form Card
Purpose: compact forms with labels, validation, and helper text.

```html
<dev-page-section>
  <dev-split gap="2rem" ratio="1fr 0.9fr">
    <dev-card padding="6">
      <h3 slot="header">Workspace</h3>
      <dev-stack gap="1rem">
        <dev-input label="Workspace name" value="Acme Docs"></dev-input>
        <dev-input label="Support email" value="dev@acme.dev" state="success"></dev-input>
        <dev-input label="API key" placeholder="sk_live_..." state="error" help-text="Required for deployments."></dev-input>
        <dev-checkbox checked>Auto-approve deploys</dev-checkbox>
        <dev-cluster justify="flex-end">
          <dev-button variant="secondary">Cancel</dev-button>
          <dev-button>Save changes</dev-button>
        </dev-cluster>
      </dev-stack>
    </dev-card>
    <dev-callout>
      <h4 slot="title">Best practice</h4>
      <p>Use different keys per environment and rotate weekly.</p>
    </dev-callout>
  </dev-split>
</dev-page-section>
```

## Table with Filters
Purpose: data-heavy views with quick filters and pagination.

```html
<dev-page-section>
  <dev-stack gap="1.25rem">
    <dev-toolbar>
      <span slot="title">Logs</span>
      <dev-cluster slot="actions">
        <dev-dropdown label="Level">
          <button type="button" data-value="all">All</button>
          <button type="button" data-value="error">Errors</button>
          <button type="button" data-value="warn">Warnings</button>
        </dev-dropdown>
        <dev-tag size="sm">24h</dev-tag>
        <dev-button size="sm">Export</dev-button>
      </dev-cluster>
    </dev-toolbar>

    <dev-card padding="6">
      <dev-table>
        <table>
          <thead>
            <tr><th>Time</th><th>Level</th><th>Message</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>12:04:18</td>
              <td><dev-badge variant="danger">Error</dev-badge></td>
              <td>Webhook failed signature validation</td>
            </tr>
            <tr>
              <td>12:00:03</td>
              <td><dev-badge variant="warning">Warn</dev-badge></td>
              <td>Deploy queue at 80%</td>
            </tr>
          </tbody>
        </table>
      </dev-table>
      <dev-pagination total-pages="12" current-page="1"></dev-pagination>
    </dev-card>
  </dev-stack>
</dev-page-section>
```

## Docs + Code Tabs
Purpose: toggle between explanation and runnable snippets without clutter.

```html
<dev-page-section>
  <dev-card padding="6">
    <dev-tabs selected-index="0">
      <div data-label="Guide">
        <dev-stack gap="0.75rem">
          <h3 style="margin:0;">Deploy pipeline</h3>
          <p style="margin:0;">Push to `main` triggers preview deploys with rollback guards.</p>
          <dev-alert variant="info">Ship weekly; keep deploys under 10 minutes.</dev-alert>
        </dev-stack>
      </div>
      <div data-label="Code">
        <dev-code-block language="yaml" filename=".modern-dev.yml">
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
</dev-page-section>
```

## Empty State with Recovery
Purpose: gentle prompt when a dataset is empty, with actions ready.

```html
<dev-card padding="6">
  <dev-empty-state title="No monitors yet" description="Create your first check to keep uptime in sight." icon="⏱">
    <dev-button slot="actions">Create monitor</dev-button>
    <dev-button slot="actions" variant="secondary">View docs</dev-button>
  </dev-empty-state>
</dev-card>
```

## Sticky Action Bar
Purpose: keep primary actions reachable on long forms or tables.

```html
<dev-sticky-footer>
  <span>Changes are saved locally until you publish.</span>
  <dev-cluster slot="actions">
    <dev-button variant="secondary">Discard</dev-button>
    <dev-button>Publish</dev-button>
  </dev-cluster>
</dev-sticky-footer>
```

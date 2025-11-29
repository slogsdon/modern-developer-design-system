/* eslint-disable no-useless-escape */
import type { DomainComponentCatalog } from '../types';

export const feedback = {
  title: 'Feedback',
  items: {
    alert: {
      title: 'Alert',
      description:
        'Inline status messages for contextual feedback. Use info for tips, success for confirmations, warning for cautions, danger for errors. Place near related content (forms, sections). Supports dismissal for non-critical messages. More subtle than modals.',
      usage: `<div style="display:grid; gap: 1rem;">
  <dev-alert theme="light" variant="info" heading="Heads up">We rotate keys every 24 hours.</dev-alert>
  <dev-alert theme="light" variant="success" heading="Shipped" closable>New billing API is live.</dev-alert>
  <dev-alert theme="light" variant="danger" heading="Action required" closable>Update your webhook URL.</dev-alert>
</div>`.trim(),
    },
    callout: {
      title: 'Callout',
      description:
        'Prominent announcement banner for page-level messaging. Use for feature announcements, breaking changes, or important notices that apply to the entire page/section. More prominent than Alert but less intrusive than Modal. Great for changelogs.',
      usage: `<dev-callout theme="light" tone="info" title="Preview tier launched">
  Use the new preview tier for test tenants without touching production billing.
</dev-callout>`.trim(),
    },
    modal: {
      title: 'Modal',
      description:
        'Centered overlay dialog requiring user action before dismissal. Use for confirmations (delete account), forms (create resource), or critical decisions. Blocks page interaction until closed. Includes focus trap for accessibility. Choose Sheet for less critical content.',
      usage: `<dev-modal theme="light" title="Create API key" open size="md">
  <p>Generate a scoped key for CI usage and rotation.</p>
  <dev-stack theme="light" gap="0.75rem">
    <dev-input theme="light" label="Name" placeholder="CI deploy key"></dev-input>
    <dev-input theme="light" label="Scope" placeholder="billing.write"></dev-input>
    <div style="display:flex; gap: 0.75rem; justify-content: flex-end;">
      <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
      <dev-button theme="light" size="sm">Create key</dev-button>
    </div>
  </dev-stack>
</dev-modal>`.trim(),
    },
    progress: {
      title: 'Progress',
      description:
        'Linear progress indicator for determinate tasks. Shows completion percentage for uploads, downloads, builds, or multi-step processes. Use when you know total duration/steps. For indeterminate loading, use Spinner instead.',
      usage: `<div style="display:grid; gap: 1rem;">
  <dev-progress theme="light" label="Provisioning" value="64"></dev-progress>
  <dev-progress theme="light" label="Integration tests" value="18" max="24" show-value="true"></dev-progress>
</div>`.trim(),
    },
    skeleton: {
      title: 'Skeleton',
      description:
        'Placeholder blocks mimicking content structure during load. Better UX than blank space or spinners for content-heavy pages. Shows approximate layout before data arrives. Use for cards, lists, profiles, or text blocks.',
      usage: `<div style="display:grid; gap: 0.75rem; max-width: 420px;">
  <dev-skeleton theme="light" width="100%" height="16px"></dev-skeleton>
  <dev-skeleton theme="light" width="70%" height="16px"></dev-skeleton>
  <dev-skeleton theme="light" width="90%" height="48px"></dev-skeleton>
</div>`.trim(),
    },
    spinner: {
      title: 'Spinner',
      description:
        'Indeterminate loading indicator for unknown durations. Use inline with text (saving changes&hellip;) or centered in loading states. Smaller footprint than Progress for quick operations. Signals activity without specific progress.',
      usage: `<div style="display:flex; align-items:center; gap: 0.75rem;">
  <dev-spinner theme="light"></dev-spinner>
  <span style="color:#6f6658;">Fetching data&hellip;</span>
</div>`.trim(),
    },
    toast: {
      title: 'Toast Stack',
      description:
        "Non-blocking notifications that auto-dismiss. Perfect for confirmations (saved, copied, sent), errors (network timeout), or background task updates. Stacks multiple toasts and queues them intelligently. Doesn't interrupt workflow like modals.",
      usage: `<dev-toast-stack id="toastStack" theme="light"></dev-toast-stack>
<div style="display:flex; gap: 0.75rem; flex-wrap: wrap;">
  <dev-button theme="light" size="sm" id="toastSuccess">Success</dev-button>
  <dev-button theme="light" size="sm" variant="secondary" id="toastInfo">Info</dev-button>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const stack = document.getElementById('toastStack');
    const success = document.getElementById('toastSuccess');
    const info = document.getElementById('toastInfo');
    success?.addEventListener('click', () => stack?.dispatchEvent(new CustomEvent('queue-toast', { detail: { title: 'Saved', message: 'Settings updated', variant: 'success' }, bubbles: true })));
    info?.addEventListener('click', () => stack?.dispatchEvent(new CustomEvent('queue-toast', { detail: { title: 'Heads up', message: 'Deploy queued', variant: 'info' }, bubbles: true })));
  });
<\/script>`.trim(),
    },
    tooltip: {
      title: 'Tooltip',
      description:
        "Contextual hints shown on hover or focus. Use for icon buttons (what does this do?), truncated text, or supplementary info. Keep text brief (under 10 words). Accessible via keyboard. Don't hide critical info in tooltips.",
      usage: `<dev-tooltip theme="light" text="Copy to clipboard" placement="right">
  <dev-button slot="trigger" theme="light" variant="secondary" size="sm">Hover me</dev-button>
</dev-tooltip>`.trim(),
    },
    popover: {
      title: 'Popover',
      description:
        "Rich content overlay anchored to trigger element. Use for menus, option pickers, or content that needs more space than tooltips. Click-triggered (vs tooltip's hover). Great for filter panels, color pickers, or inline forms.",
      usage: `<div style="display:flex; gap: 1rem; flex-wrap: wrap;">
  <dev-button id="popoverBtn" theme="light" variant="secondary" size="sm">Open Popover</dev-button>
  <dev-popover id="myPopover" theme="light" placement="bottom">
    <p style="margin:0;">This is a popover with additional content and actions.</p>
  </dev-popover>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('popoverBtn');
    const popover = document.getElementById('myPopover');
    if (btn && popover) {
      popover.setTrigger(btn);
      btn.addEventListener('click', () => popover.toggle());
    }
  });
<\/script>`.trim(),
    },
    'hover-card': {
      title: 'Hover Card',
      description:
        'Preview card triggered by hover (with delay). Perfect for user profiles (@mentions), link previews, or item details in lists. Provides rich context without navigation. More patient than tooltips (waits before showing).',
      usage: `<div style="display:flex; gap: 0.5rem; align-items: center;">
  <span id="hoverTrigger" style="text-decoration:underline; cursor:pointer;">@username</span>
  <dev-hover-card id="userCard" theme="light" placement="right">
    <div slot="title" style="font-weight:600; margin-bottom:0.5rem;">User Profile</div>
    <p style="margin:0; font-size:0.9rem; color:#6f6658;">Full-stack developer with 5 years of experience building web applications.</p>
  </dev-hover-card>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('hoverTrigger');
    const card = document.getElementById('userCard');
    if (trigger && card) card.setTrigger(trigger);
  });
<\/script>`.trim(),
    },
    sheet: {
      title: 'Sheet',
      description:
        'Slide-in panel from screen edges (right/left/top/bottom). Use for detail views, filters, shopping carts, or settings. Less blocking than Modal, more spacious than Popover. Mobile-friendly (especially bottom sheets). Keeps main content visible.',
      usage: `<div style="display:flex; gap: 0.75rem; flex-wrap: wrap;">
  <dev-button id="sheetBtn1" theme="light" variant="secondary" size="sm">Open Right Sheet</dev-button>
  <dev-button id="sheetBtn2" theme="light" variant="secondary" size="sm">Open Bottom Sheet</dev-button>
  <dev-sheet id="sheet1" theme="light" side="right" title="Sheet Title">
    <p style="margin:0 0 1rem 0;">This is a sheet that slides in from the right side.</p>
    <p style="margin:0;">Use sheets for secondary content, forms, or detail views.</p>
  </dev-sheet>
  <dev-sheet id="sheet2" theme="light" side="bottom" title="Bottom Sheet">
    <p style="margin:0;">This sheet slides in from the bottom.</p>
  </dev-sheet>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sheetBtn1')?.addEventListener('click', () => {
      document.getElementById('sheet1').open = true;
    });
    document.getElementById('sheetBtn2')?.addEventListener('click', () => {
      document.getElementById('sheet2').open = true;
    });
  });
<\/script>`.trim(),
    },
  },
} as const satisfies DomainComponentCatalog;

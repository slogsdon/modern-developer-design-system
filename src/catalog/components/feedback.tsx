// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from '../jsx-factory';
import type { DomainComponentCatalog } from '../types';

export const feedback = {
  title: 'Feedback',
  items: {
    alert: {
      title: 'Alert',
      description:
        'Inline status messages for contextual feedback. Use info for tips, success for confirmations, warning for cautions, danger for errors. Place near related content (forms, sections). Supports dismissal for non-critical messages. More subtle than modals.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <dev-alert theme="light" variant="info" heading="Heads up">We rotate keys every 24 hours.</dev-alert>
          <dev-alert theme="light" variant="success" heading="Shipped" closable>New billing API is live.</dev-alert>
          <dev-alert theme="light" variant="danger" heading="Action required" closable>Update your webhook URL.</dev-alert>
        </div>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize alert appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-alert-1 {
                  --dev-alert-info-bg: #dbeafe;
                  --dev-alert-info-border: #3b82f6;
                  --dev-alert-info-text: #1e40af;
                }
                .custom-alert-2 {
                  --dev-alert-success-bg: #d1fae5;
                  --dev-alert-success-border: #10b981;
                  --dev-alert-radius: 12px;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <dev-alert theme="light" variant="info" heading="Custom blue" class="custom-alert-1">
                  Blue-themed alert message.
                </dev-alert>
                <dev-alert theme="light" variant="success" heading="Custom green" class="custom-alert-2">
                  Green with rounded corners.
                </dev-alert>
              </div>
            </>
          ),
        },
      },
    },
    callout: {
      title: 'Callout',
      description:
        'Prominent announcement banner for page-level messaging. Use for feature announcements, breaking changes, or important notices that apply to the entire page/section. More prominent than Alert but less intrusive than Modal. Great for changelogs.',
      usage: () => (
        <dev-callout theme="light" tone="info" title="Preview tier launched">
          Use the new preview tier for test tenants without touching production billing.
        </dev-callout>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize callout appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-callout {
                  --dev-callout-bg: #fef3c7;
                  --dev-callout-border: #f59e0b;
                  --dev-callout-title-color: #78350f;
                  --dev-callout-text-color: #92400e;
                  --dev-callout-padding: 24px;
                }
              `}</style>
              <dev-callout theme="light" tone="info" title="Custom amber callout" class="custom-callout">
                This callout uses custom amber colors for a distinct appearance.
              </dev-callout>
            </>
          ),
        },
      },
    },
    modal: {
      title: 'Modal',
      description:
        'Centered overlay dialog requiring user action before dismissal. Use for confirmations (delete account), forms (create resource), or critical decisions. Blocks page interaction until closed. Includes focus trap for accessibility. Choose Sheet for less critical content.',
      usage: () => (
        <dev-modal theme="light" title="Create API key" open size="md">
          <p>Generate a scoped key for CI usage and rotation.</p>
          <dev-stack theme="light" gap="0.75rem">
            <dev-input theme="light" label="Name" placeholder="CI deploy key"></dev-input>
            <dev-input theme="light" label="Scope" placeholder="billing.write"></dev-input>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
              <dev-button theme="light" size="sm">Create key</dev-button>
            </div>
          </dev-stack>
        </dev-modal>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize modal appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-modal {
                  --dev-modal-bg: #fdf4ff;
                  --dev-modal-border: #d946ef;
                  --dev-modal-overlay-bg: rgba(147, 51, 234, 0.3);
                  --dev-modal-radius: 16px;
                  --dev-modal-shadow: 0 20px 50px rgba(147, 51, 234, 0.3);
                }
              `}</style>
              <dev-modal theme="light" title="Purple themed" open size="sm" class="custom-modal">
                <p>This modal has custom purple styling and larger border radius.</p>
              </dev-modal>
            </>
          ),
        },
      },
    },
    progress: {
      title: 'Progress',
      description:
        'Linear progress indicator for determinate tasks. Shows completion percentage for uploads, downloads, builds, or multi-step processes. Use when you know total duration/steps. For indeterminate loading, use Spinner instead.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <dev-progress theme="light" label="Provisioning" value="64"></dev-progress>
          <dev-progress theme="light" label="Integration tests" value="18" max="24" show-value="true"></dev-progress>
        </div>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize progress bar appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-progress-1 {
                  --dev-progress-track-bg: #e0e7ff;
                  --dev-progress-fill-bg: #6366f1;
                  --dev-progress-height: 12px;
                  --dev-progress-radius: 8px;
                }
                .custom-progress-2 {
                  --dev-progress-track-bg: #fce7f3;
                  --dev-progress-fill-bg: #ec4899;
                  --dev-progress-height: 8px;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <dev-progress theme="light" label="Indigo theme" value="75" class="custom-progress-1"></dev-progress>
                <dev-progress theme="light" label="Pink theme" value="45" class="custom-progress-2"></dev-progress>
              </div>
            </>
          ),
        },
      },
    },
    skeleton: {
      title: 'Skeleton',
      description:
        'Placeholder blocks mimicking content structure during load. Better UX than blank space or spinners for content-heavy pages. Shows approximate layout before data arrives. Use for cards, lists, profiles, or text blocks.',
      usage: () => (
        <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '420px' }}>
          <dev-skeleton theme="light" width="100%" height="16px"></dev-skeleton>
          <dev-skeleton theme="light" width="70%" height="16px"></dev-skeleton>
          <dev-skeleton theme="light" width="90%" height="48px"></dev-skeleton>
        </div>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize skeleton appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-skeleton {
                  --dev-skeleton-bg: linear-gradient(90deg, #fce7f3 25%, #fbcfe8 50%, #fce7f3 75%);
                  --dev-skeleton-radius: 12px;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '420px' }}>
                <div class="custom-skeleton">
                  <dev-skeleton theme="light" width="100%" height="16px"></dev-skeleton>
                </div>
                <div class="custom-skeleton">
                  <dev-skeleton theme="light" width="80%" height="16px"></dev-skeleton>
                </div>
              </div>
            </>
          ),
        },
      },
    },
    spinner: {
      title: 'Spinner',
      description:
        'Indeterminate loading indicator for unknown durations. Use inline with text (saving changes&hellip;) or centered in loading states. Smaller footprint than Progress for quick operations. Signals activity without specific progress.',
      usage: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <dev-spinner theme="light"></dev-spinner>
          <span style={{ color: '#6f6658' }}>Fetching data&hellip;</span>
        </div>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize spinner appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-spinner-1 {
                  --dev-spinner-color: #7c3aed;
                  --dev-spinner-size: 32px;
                  --dev-spinner-border-width: 4px;
                }
                .custom-spinner-2 {
                  --dev-spinner-color: #dc2626;
                  --dev-spinner-size: 24px;
                }
              `}</style>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div class="custom-spinner-1">
                  <dev-spinner theme="light"></dev-spinner>
                </div>
                <div class="custom-spinner-2">
                  <dev-spinner theme="light"></dev-spinner>
                </div>
              </div>
            </>
          ),
        },
      },
    },
    toast: {
      title: 'Toast Stack',
      description:
        "Non-blocking notifications that auto-dismiss. Perfect for confirmations (saved, copied, sent), errors (network timeout), or background task updates. Stacks multiple toasts and queues them intelligently. Doesn't interrupt workflow like modals.",
      usage: () => {
        const stack = (<dev-toast-stack id="toastStack" theme="light"></dev-toast-stack>) as import('../../components/feedback/ToastStack').ToastStack;
        const successClick = () => {
          stack.pushToast({ title: 'Saved', message: 'Settings updated', variant: 'success' });
        };
        const infoClick = () => {
          stack.pushToast({ title: 'Heads up', message: 'Deploy queued', variant: 'info' });
        };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const toastStack = document.getElementById('toastStack');
  const successBtn = document.getElementById('toastSuccess');
  const infoBtn = document.getElementById('toastInfo');
  successBtn?.addEventListener('click', () => {
    toastStack?.pushToast?.({ title: 'Saved', message: 'Settings updated', variant: 'success' });
  });
  infoBtn?.addEventListener('click', () => {
    toastStack?.pushToast?.({ title: 'Heads up', message: 'Deploy queued', variant: 'info' });
  });
        `);
        return (
          <>
            {stack}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <dev-button id="toastSuccess" theme="light" size="sm" onClick={successClick}>Success</dev-button>
              <dev-button id="toastInfo" theme="light" size="sm" variant="secondary" onClick={infoClick}>Info</dev-button>
            </div>
          </>
        );
      },
      stories: {
        'default': {
          label: 'Toast Queue',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize toast appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-toast-stack {
                  --dev-toast-bg: #fef3c7;
                  --dev-toast-border: #f59e0b;
                  --dev-toast-text: #78350f;
                  --dev-toast-radius: 12px;
                  --dev-toast-shadow: 0 8px 24px rgba(245, 158, 11, 0.3);
                }
              `}</style>
              <div class="custom-toast-stack">
                <dev-toast-stack id="customToastStack" theme="light"></dev-toast-stack>
              </div>
            </>
          ),
        },
      },
    },
    tooltip: {
      title: 'Tooltip',
      description:
        "Contextual hints shown on hover or focus. Use for icon buttons (what does this do?), truncated text, or supplementary info. Keep text brief (under 10 words). Accessible via keyboard. Don't hide critical info in tooltips.",
      usage: () => (
        <dev-tooltip theme="light" text="Copy to clipboard" placement="right">
          <dev-button slot="trigger" theme="light" variant="secondary" size="sm">Hover me</dev-button>
        </dev-tooltip>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize tooltip appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-tooltip {
                  --dev-tooltip-bg: #7c3aed;
                  --dev-tooltip-text: white;
                  --dev-tooltip-padding: 12px 16px;
                  --dev-tooltip-radius: 8px;
                  --dev-tooltip-font-size: 14px;
                }
              `}</style>
              <div class="custom-tooltip">
                <dev-tooltip theme="light" text="Custom purple tooltip" placement="top">
                  <dev-button slot="trigger" theme="light" variant="secondary" size="sm">Hover me</dev-button>
                </dev-tooltip>
              </div>
            </>
          ),
        },
      },
    },
    popover: {
      title: 'Popover',
      description:
        "Rich content overlay anchored to trigger element. Use for menus, option pickers, or content that needs more space than tooltips. Click-triggered (vs tooltip's hover). Great for filter panels, color pickers, or inline forms.",
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const popover = document.getElementById('myPopover');
    const trigger = document.getElementById('popoverTrigger');
    if (popover && trigger && popover.setTrigger && popover.toggle) {
      popover.setTrigger(trigger);
      trigger.addEventListener('click', () => popover.toggle());
    }
  });
        `);

        return (
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <dev-button id="popoverTrigger" theme="light" variant="secondary" size="sm">
              Open Popover
            </dev-button>
            <dev-popover id="myPopover" theme="light" placement="bottom">
              <p style={{ margin: '0' }}>This is a popover with additional content and actions.</p>
            </dev-popover>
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
          description: 'Customize popover appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-popover {
                  --dev-popover-bg: #ecfeff;
                  --dev-popover-border: #06b6d4;
                  --dev-popover-shadow: 0 10px 40px rgba(6, 182, 212, 0.3);
                  --dev-popover-radius: 12px;
                  --dev-popover-padding: 20px;
                }
              `}</style>
              <div class="custom-popover">
                <dev-popover theme="light" open placement="bottom">
                  <p style={{ margin: '0' }}>Custom cyan-themed popover.</p>
                </dev-popover>
              </div>
            </>
          ),
        },
      },
    },
    'hover-card': {
      title: 'Hover Card',
      description:
        'Preview card triggered by hover (with delay). Perfect for user profiles (@mentions), link previews, or item details in lists. Provides rich context without navigation. More patient than tooltips (waits before showing).',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const hoverCard = document.getElementById('userCard');
    const trigger = document.getElementById('hoverCardTrigger');
    if (hoverCard && trigger && hoverCard.setTrigger) {
      hoverCard.setTrigger(trigger);
    }
  });
        `);

        return (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span id="hoverCardTrigger" style={{ textDecoration: 'underline', cursor: 'pointer' }}>@username</span>
            <dev-hover-card id="userCard" theme="light" placement="right">
              <div slot="title" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>User Profile</div>
              <p style={{ margin: '0', fontSize: '0.9rem', color: '#6f6658' }}>Full-stack developer with 5 years of experience building web applications.</p>
            </dev-hover-card>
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
          description: 'Customize hover card appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-hover-card {
                  --dev-hover-card-bg: #fef3c7;
                  --dev-hover-card-border: #fbbf24;
                  --dev-hover-card-shadow: 0 8px 32px rgba(251, 191, 36, 0.3);
                  --dev-hover-card-radius: 12px;
                }
              `}</style>
              <div class="custom-hover-card">
                <dev-hover-card theme="light" open placement="bottom">
                  <div slot="title">Custom Card</div>
                  <p style={{ margin: '0' }}>Yellow-themed hover card.</p>
                </dev-hover-card>
              </div>
            </>
          ),
        },
      },
    },
    sheet: {
      title: 'Sheet',
      description:
        'Slide-in panel from screen edges (right/left/top/bottom). Use for detail views, filters, shopping carts, or settings. Less blocking than Modal, more spacious than Popover. Mobile-friendly (especially bottom sheets). Keeps main content visible.',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  window.addEventListener('DOMContentLoaded', () => {
    const sheet1 = document.getElementById('sheet1');
    const sheet2 = document.getElementById('sheet2');
    const btn1 = document.getElementById('sheetBtn1');
    const btn2 = document.getElementById('sheetBtn2');

    if (btn1 && sheet1) {
      btn1.addEventListener('click', () => {
        sheet1.open = true;
      });
    }

    if (btn2 && sheet2) {
      btn2.addEventListener('click', () => {
        sheet2.open = true;
      });
    }
  });
        `);

        return (
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <dev-button id="sheetBtn1" theme="light" variant="secondary" size="sm">
              Open Right Sheet
            </dev-button>
            <dev-button id="sheetBtn2" theme="light" variant="secondary" size="sm">
              Open Bottom Sheet
            </dev-button>
            <dev-sheet id="sheet1" theme="light" side="right" title="Sheet Title">
              <p style={{ margin: '0 0 1rem 0' }}>This is a sheet that slides in from the right side.</p>
              <p style={{ margin: '0' }}>Use sheets for secondary content, forms, or detail views.</p>
            </dev-sheet>
            <dev-sheet id="sheet2" theme="light" side="bottom" title="Bottom Sheet">
              <p style={{ margin: '0' }}>This sheet slides in from the bottom.</p>
            </dev-sheet>
          </div>
        );
      },
      stories: {
        'default': {
          label: 'Default ',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize sheet appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-sheet {
                  --dev-sheet-bg: #f3e8ff;
                  --dev-sheet-border: #a78bfa;
                  --dev-sheet-overlay-bg: rgba(124, 58, 237, 0.3);
                  --dev-sheet-width: 400px;
                  --dev-sheet-shadow: -4px 0 24px rgba(124, 58, 237, 0.2);
                }
              `}</style>
              <div class="custom-sheet">
                <dev-sheet theme="light" side="right" title="Custom Sheet" open>
                  <p style={{ margin: '0' }}>Purple-themed sheet with custom styling.</p>
                </dev-sheet>
              </div>
            </>
          ),
        },
      },
    },
  },
} as const satisfies DomainComponentCatalog;

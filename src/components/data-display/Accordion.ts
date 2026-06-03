import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, createArrowHandler, observeSlot } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

type AccordionItem = {
  label: string;
  slotName: string;
  triggerId: string;
  panelId: string;
};

export interface AccordionProps extends BaseComponentProps {
  multiple?: Booleanish;
  'open-indexes'?: string;
}

export interface AccordionEventMap extends ComponentEventMap {
  'dev-accordion:toggle': CustomEvent<{ index: number; open: boolean }>;
}

/**
 * Accordion component for vertically stacked, collapsible content sections.
 *
 * @element dev-accordion
 *
 * @fires {CustomEvent<{ index: number; open: boolean }>} dev-accordion:toggle - Emitted when an accordion item is opened or closed.
 *
 * @attr {boolean} multiple - Allows multiple accordion items to be open simultaneously.
 * @attr {string} open-indexes - A comma-separated string of numbers representing the indexes of initially open items.
 *
 * @slot - Default slot for accordion items. Each direct child element is treated as an item. Use `data-label` attribute on children to set the header text.
 *
 * @csspart item - The container for each accordion item (header and panel).
 * @csspart trigger - The button element that toggles the accordion item.
 * @csspart panel - The container for the content of the accordion item.
 * @csspart chevron - The chevron icon indicating the open/closed state.
 *
 * @cssprop --dev-accordion-gap - The gap between accordion items.
 * @cssprop --dev-accordion-item-border-width - The border width of each item.
 * @cssprop --dev-accordion-item-border-color - The border color of each item.
 * @cssprop --dev-accordion-item-radius - The border radius of each item.
 * @cssprop --dev-accordion-item-bg - The background color of each item.
 * @cssprop --dev-accordion-trigger-bg - The background color of the trigger button.
 * @cssprop --dev-accordion-trigger-text - The text color of the trigger button.
 * @cssprop --dev-accordion-trigger-padding - The padding of the trigger button.
 * @cssprop --dev-accordion-trigger-font-size - The font size of the trigger button.
 * @cssprop --dev-accordion-trigger-font-weight - The font weight of the trigger button.
 *
 * @example
 * ```html
 * <dev-accordion>
 *   <div data-label="Section 1">Content for section 1.</div>
 *   <div data-label="Section 2">Content for section 2.</div>
 * </dev-accordion>
 * ```
 */
export class Accordion extends BaseComponent<AccordionEventMap> {
  // Controls whether multiple sections can be open and which indexes are expanded.
  private _allowMultiple: boolean = false;
  private _openItems: Set<number> = new Set([0]);
  // Base id used to tie triggers and panels together for accessibility.
  private _id: string = `accordion-${Math.random().toString(36).slice(2)}`;
  private _cleanupSlotObserver: (() => void) | null = null;
  private _lastItemCount: number = 0;

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowUp/ArrowDown': 'Navigate between sections',
      'ArrowLeft/ArrowRight': 'Navigate between sections',
      'Home': 'Focus first section',
      'End': 'Focus last section',
      'Enter/Space': 'Toggle focused section',
    };
  }

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'multiple', 'open-indexes'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'multiple':
        this._allowMultiple = newValue !== null;
        if (!this._allowMultiple && this._openItems.size > 1) {
          const first = [...this._openItems][0];
          this._openItems = typeof first === 'number' ? new Set([first]) : new Set();
        }
        this.render();
        break;
      case 'open-indexes':
        this._openItems = this.parseOpenIndexes(newValue);
        this.render();
        break;
    }
  }

  /**
   * Allows multiple accordion items to be open simultaneously.
   * @type {boolean}
   * @default false
   */
  get multiple(): boolean {
    return this._allowMultiple;
  }

  set multiple(value: boolean) {
    if (value) {
      this.setAttribute('multiple', '');
    } else {
      this.removeAttribute('multiple');
    }
  }

  /**
   * An array of numbers representing the indexes of initially open items.
   * @type {number[]}
   * @default [0]
   */
  get openIndexes(): number[] {
    return Array.from(this._openItems);
  }

  set openIndexes(values: number[]) {
    this.setAttribute('open-indexes', values.join(','));
  }

  protected render(): void {
    const theme = colors[this._theme];
    const items = this.collectItems();

    if (items.length && this._openItems.size === 0) {
      this._openItems.add(0);
    }
    this._lastItemCount = items.length;

    // Re-render to keep aria-expanded/panel visibility in sync with open indexes.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-accordion-font-family, ${typography.fonts.serif});
        }

        .accordion {
          display: grid;
          gap: var(--dev-accordion-gap, ${spacing[2]});
        }

        .item {
          border: var(--dev-accordion-item-border-width, 1px) solid var(--dev-accordion-item-border-color, ${theme.border.subtle});
          border-radius: var(--dev-accordion-item-radius, ${borderRadius.md});
          background: var(--dev-accordion-item-bg, ${theme.background.elevated});
        }

        .trigger {
          width: 100%;
          border: none;
          background: var(--dev-accordion-trigger-bg, transparent);
          color: var(--dev-accordion-trigger-text, ${theme.text.primary});
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dev-accordion-trigger-padding, ${spacing[4]});
          cursor: pointer;
          font-size: var(--dev-accordion-trigger-font-size, ${typography.sizes.base});
          font-weight: var(--dev-accordion-trigger-font-weight, ${typography.weights.semibold});
          border-radius: var(--dev-accordion-trigger-radius, ${borderRadius.md});
          transition: var(--dev-accordion-trigger-transition, color 0.15s ease, opacity 0.15s ease, background-color 0.15s ease);
        }

        .trigger:hover {
          opacity: var(--dev-accordion-trigger-hover-opacity, 0.9);
        }

        .trigger:focus-visible {
          outline: var(--dev-accordion-trigger-focus-outline-width, 2px) solid var(--dev-accordion-trigger-focus-outline-color, ${theme.accent.primary});
          outline-offset: var(--dev-accordion-trigger-focus-outline-offset, 2px);
        }

        .chevron {
          display: inline-block;
          transition: var(--dev-accordion-chevron-transition, transform 0.15s ease, color 0.15s ease);
          color: var(--dev-accordion-chevron-color, ${theme.text.secondary});
        }

        .item.open .chevron {
          transform: var(--dev-accordion-chevron-open-transform, rotate(90deg));
          color: var(--dev-accordion-chevron-open-color, ${theme.accent.primary});
        }

        .panel {
          padding: var(--dev-accordion-panel-padding, 0 ${spacing[4]} ${spacing[4]});
          border-top: var(--dev-accordion-panel-border-width, 1px) solid var(--dev-accordion-panel-border-color, ${theme.border.subtle});
          display: none;
          color: var(--dev-accordion-panel-text, ${theme.text.primary});
        }

        .panel.open {
          display: block;
        }

        slot[data-observer="items"] {
          display: none;
        }
      </style>
      <slot data-observer="items"></slot>
      <div class="accordion">
        ${items
          .map((item, index) => {
            const isOpen = this._openItems.has(index);
            return `
              <div class="item ${isOpen ? 'open' : ''}" part="item">
                <button
                  class="trigger"
                  type="button"
                  aria-expanded="${isOpen}"
                  aria-controls="${item.panelId}"
                  id="${item.triggerId}"
                  data-index="${index}"
                  aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Home End"
                  part="trigger"
                >
                  <span>${escapeHtml(item.label)}</span>
                  <span class="chevron" part="chevron">></span>
                </button>
                <div
                  class="panel ${isOpen ? 'open' : ''}"
                  id="${item.panelId}"
                  role="region"
                  aria-labelledby="${item.triggerId}"
                  ${isOpen ? '' : 'aria-hidden="true"'}
                  part="panel"
                >
                  <div class="panel-content">
                    <slot name="${item.slotName}"></slot>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    this.attachEvents(items);
    this.ensureSlotObservation();
  }

  // Build accordion item metadata from light-DOM children, attaching per-section slots.
  private collectItems(): AccordionItem[] {
    const nodes = Array.from(this.children).filter(
      node => node.nodeType === Node.ELEMENT_NODE
    ) as HTMLElement[];

    return nodes.map((node, index) => {
      const label =
        node.getAttribute('data-label') ||
        node.getAttribute('aria-label') ||
        `Section ${index + 1}`;
      const slotName = `section-${index}`;
      node.setAttribute('slot', slotName);

      return {
        label,
        slotName,
        triggerId: `${this._id}-trigger-${index}`,
        panelId: `${this._id}-panel-${index}`,
      };
    });
  }

  // Attach click handlers to toggles; emits composed toggle events and re-renders.
  private attachEvents(items: AccordionItem[]): void {
    const triggers = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('.trigger')
    );

    const toggleIndex = (index: number) => {
      if (index < 0 || index >= items.length) return;

      const isOpen = this._openItems.has(index);
      if (this._allowMultiple) {
        if (isOpen) {
          this._openItems.delete(index);
        } else {
          this._openItems.add(index);
        }
      } else {
        this._openItems = isOpen ? new Set() : new Set([index]);
      }

      this.emit('dev-accordion:toggle', {
        index,
        open: this._openItems.has(index),
      });

      this.render();
    };

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const index = Number(trigger.dataset.index);
        toggleIndex(index);
      });

      const index = Number(trigger.dataset.index);
      const handleKeys = createArrowHandler({
        up: () => this.focusTrigger(index - 1, triggers),
        left: () => this.focusTrigger(index - 1, triggers),
        down: () => this.focusTrigger(index + 1, triggers),
        right: () => this.focusTrigger(index + 1, triggers),
        home: () => this.focusTrigger(0, triggers),
        end: () => this.focusTrigger(triggers.length - 1, triggers),
      });

      trigger.addEventListener('keydown', handleKeys);
    });
  }

  // Parse comma-delimited open indexes into a Set for state tracking.
  private parseOpenIndexes(value: string): Set<number> {
    if (!value) return new Set();
    const parsed = value
      .split(',')
      .map(part => parseInt(part.trim(), 10))
      .filter(num => !Number.isNaN(num) && num >= 0);
    return new Set(parsed);
  }

  private focusTrigger(
    index: number,
    triggers: HTMLButtonElement[]
  ): void {
    if (!triggers.length) return;
    const total = triggers.length;
    const nextIndex = (index + total) % total;
    triggers[nextIndex]?.focus();
  }

  private ensureSlotObservation(): void {
    this._cleanupSlotObserver?.();
    const slot = this._shadowRoot.querySelector<HTMLSlotElement>(
      'slot[data-observer="items"]'
    );
    if (!slot) return;

    let firstRun = true;
    this._cleanupSlotObserver = observeSlot(slot, () => {
      if (firstRun) {
        firstRun = false;
        return;
      }
      const childCount = this.children.length;
      if (childCount !== this._lastItemCount) {
        this.render();
      }
    });
  }

  disconnectedCallback() {
    this._cleanupSlotObserver?.();
  }

}

customElements.define('dev-accordion', Accordion);

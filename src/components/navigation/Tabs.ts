import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing } from '../../tokens';
import {
  escapeHtml,
  restoreFocus,
  createRovingTabindex,
  observeSlot,
} from '../../utils';
import type { BaseComponentProps, Numberish } from '../props';

type TabItem = {
  label: string;
  slotName: string;
  tabId: string;
  panelId: string;
};

export interface TabsProps extends BaseComponentProps {
  'selected-index'?: Numberish;
}

export interface TabsEventMap extends ComponentEventMap {
  'dev-tabs:change': CustomEvent<{
    selectedIndex: number;
    previousIndex: number;
  }>;
}

export class Tabs extends BaseComponent<TabsEventMap> {
  // Currently selected tab index and base id for tab/panel associations.
  private _selectedIndex: number = 0;
  private _id: string = `tabs-${Math.random().toString(36).slice(2)}`;
  private _roving: ReturnType<typeof createRovingTabindex> | null = null;
  private _items: TabItem[] = [];
  private _cleanupSlotObserver: (() => void) | null = null;
  private _lastChildCount: number = 0;

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowLeft/ArrowRight': 'Navigate between tabs',
      'Home': 'Focus first tab',
      'End': 'Focus last tab',
      'Enter/Space': 'Activate focused tab',
    };
  }

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'selected-index'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === 'selected-index') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) {
        this._selectedIndex = parsed;
        this.render();
      }
    }
  }

  get selectedIndex(): number {
    return this._selectedIndex;
  }

  set selectedIndex(value: number) {
    this.setAttribute('selected-index', String(value));
  }

  protected render(): void {
    const theme = colors[this._theme];
    const items = this.collectItems();
    if (!items.length) {
      this._shadowRoot.innerHTML = '';
      return;
    }

    const clampedIndex = Math.min(
      Math.max(this._selectedIndex, 0),
      items.length - 1
    );
    this._selectedIndex = clampedIndex;
    this._items = items;
    this._lastChildCount = items.length;

    // Re-render to sync selected tab/panel states and aria bindings.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-tabs-font-family, ${typography.fonts.serif});
        }

        .tablist {
          display: flex;
          gap: var(--dev-tabs-list-gap, ${spacing[3]});
          border-bottom: var(--dev-tabs-list-border-width, 1px) solid var(--dev-tabs-list-border-color, ${theme.border.subtle});
          align-items: flex-end;
        }

        .tab {
          position: relative;
          border: none;
          background: var(--dev-tabs-tab-bg, transparent);
          color: var(--dev-tabs-tab-text, ${theme.text.secondary});
          font-size: var(--dev-tabs-tab-font-size, ${typography.sizes.base});
          font-weight: var(--dev-tabs-tab-font-weight, ${typography.weights.medium});
          padding: var(--dev-tabs-tab-padding, ${spacing[3]} ${spacing[1]});
          cursor: pointer;
          transition: var(--dev-tabs-tab-transition, color 0.15s ease, opacity 0.15s ease);
        }

        .tab:hover {
          color: var(--dev-tabs-tab-hover-text, ${theme.text.primary});
          opacity: var(--dev-tabs-tab-hover-opacity, 0.9);
        }

        .tab:focus-visible {
          outline: var(--dev-tabs-tab-focus-outline-width, 2px) solid var(--dev-tabs-tab-focus-outline-color, ${theme.accent.primary});
          outline-offset: var(--dev-tabs-tab-focus-outline-offset, 2px);
        }

        .tab[aria-selected="true"] {
          color: var(--dev-tabs-tab-selected-text, ${theme.text.primary});
          font-weight: var(--dev-tabs-tab-selected-font-weight, ${typography.weights.semibold});
        }

        .tab::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: var(--dev-tabs-tab-indicator-height, 2px);
          background: transparent;
          transition: var(--dev-tabs-tab-indicator-transition, background-color 0.15s ease);
        }

        .tab[aria-selected="true"]::after {
          background: var(--dev-tabs-tab-indicator-color, ${theme.accent.primary});
        }

        .panels {
          margin-top: var(--dev-tabs-panels-margin-top, ${spacing[4]});
        }

        .panel {
          display: none;
          color: var(--dev-tabs-panel-text, ${theme.text.primary});
        }

        .panel.active {
          display: block;
        }

        .panel-inner {
          padding: var(--dev-tabs-panel-padding, ${spacing[4]} ${spacing[1]} 0);
        }
        slot[data-observer="items"] {
          display: none;
        }
      </style>
      <slot data-observer="items"></slot>
      <div class="tablist" role="tablist" aria-keyshortcuts="ArrowLeft ArrowRight Home End">
        ${items
          .map((item, index) => {
            const isSelected = index === clampedIndex;
            return `
              <button
                class="tab"
                role="tab"
                id="${item.tabId}"
                aria-selected="${isSelected}"
                aria-controls="${item.panelId}"
                tabindex="${isSelected ? '0' : '-1'}"
                data-index="${index}"
              >
                ${escapeHtml(item.label)}
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="panels">
        ${items
          .map((item, index) => {
            const isSelected = index === clampedIndex;
            return `
              <div
                class="panel ${isSelected ? 'active' : ''}"
                id="${item.panelId}"
                role="tabpanel"
                aria-labelledby="${item.tabId}"
                ${isSelected ? '' : 'aria-hidden="true"'}
              >
                <div class="panel-inner">
                  <slot name="${item.slotName}"></slot>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    this.ensureRovingTabindex(clampedIndex);
    this.attachEvents(items);
    this.ensureSlotObservation();
  }

  // Derive tab metadata from light-DOM children, assigning per-panel slots and IDs.
  private collectItems(): TabItem[] {
    const nodes = Array.from(this.children).filter(
      node => node.nodeType === Node.ELEMENT_NODE
    ) as HTMLElement[];

    return nodes.map((node, index) => {
      const label =
        node.getAttribute('data-label') ||
        node.getAttribute('aria-label') ||
        `Tab ${index + 1}`;
      const slotName = `panel-${index}`;
      node.setAttribute('slot', slotName);

      return {
        label,
        slotName,
        tabId: `${this._id}-tab-${index}`,
        panelId: `${this._id}-panel-${index}`,
      };
    });
  }

  // Wire click/keyboard handlers; emits composed change events and supports arrow/home/end navigation.
  private attachEvents(_items: TabItem[]): void {
    const tabs = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('.tab')
    );

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const index = Number(tab.dataset.index);
        this.selectIndex(index);
      });
    });
  }

  private ensureRovingTabindex(currentIndex: number): void {
    if (!this._roving) {
      this._roving = createRovingTabindex(this._shadowRoot, {
        orientation: 'horizontal',
        itemSelector: '.tab',
        onNavigate: index => this.selectIndex(index, true),
      });
      this._roving.activate();
    }

    this._roving.setCurrentIndex(currentIndex, false);
    this._roving.updateTabindexes();
  }

  private selectIndex(index: number, focusAfterRender: boolean = false): void {
    const items = this._items;
    if (index < 0 || index >= items.length || index === this._selectedIndex) {
      return;
    }

    const previousIndex = this._selectedIndex;
    this._selectedIndex = index;
    this.emit('dev-tabs:change', {
      selectedIndex: index,
      previousIndex,
    });
    this.render();
    if (focusAfterRender) {
      restoreFocus(() => {
        const nextTabs = Array.from(
          this._shadowRoot.querySelectorAll<HTMLButtonElement>('.tab')
        );
        return nextTabs[index] || null;
      });
    }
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
      if (childCount !== this._lastChildCount) {
        this.render();
      }
    });
  }

  disconnectedCallback() {
    this._roving?.destroy();
    this._cleanupSlotObserver?.();
  }

}

customElements.define('dev-tabs', Tabs);

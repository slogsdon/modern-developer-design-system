import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Numberish } from '../props';

type StepItem = {
  label: string;
  description?: string;
  state?: 'complete' | 'current' | 'upcoming';
};

export interface StepsProps extends BaseComponentProps {
  current?: Numberish;
  steps?: string;
  orientation?: 'horizontal' | 'vertical';
}

export class Steps extends BaseComponent {
  // Steps source (JSON or child nodes), current index, and orientation flag.
  private _steps: StepItem[] = [];
  private _current: number = 0;
  private _orientation: 'horizontal' | 'vertical' = 'horizontal';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'steps', 'current', 'orientation'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'steps') {
      this._steps = this.parseSteps(newValue);
      this.render();
    }
    if (name === 'current') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) {
        this._current = parsed;
        this.render();
      }
    }
    if (name === 'orientation') {
      this._orientation = (newValue as 'horizontal' | 'vertical') || 'horizontal';
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const steps = this._steps.length ? this._steps : this.collectFromChildren();

    // Re-render to apply orientation, state, and theme tokens across markers/labels.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-steps-font-family, ${typography.fonts.serif});
        }

        .steps {
          display: ${this._orientation === 'horizontal' ? 'grid' : 'grid'};
          grid-auto-flow: ${this._orientation === 'horizontal' ? 'column' : 'row'};
          gap: var(--dev-steps-gap, ${spacing[4]});
        }

        .step {
          display: grid;
          gap: var(--dev-steps-gap, ${spacing[1]});
          align-items: start;
          grid-template-columns: auto 1fr;
          column-gap: var(--dev-steps-gap, ${spacing[2]});
        }

        .marker {
          width: 22px;
          height: 22px;
          border-radius: var(--dev-steps-radius, ${borderRadius.full});
          border: 1px solid var(--dev-steps-border-color, ${theme.border.subtle});
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--dev-steps-font-size, ${typography.sizes.sm});
          color: var(--dev-steps-color, ${theme.text.secondary});
          background: var(--dev-steps-bg, ${theme.background.primary});
        }

        .step[data-state="complete"] .marker {
          background: ${theme.accent.primary};
          color: var(--dev-steps-color, ${theme.text.inverse});
          border-color: ${theme.accent.primary};
        }

        .step[data-state="current"] .marker {
          border-color: ${theme.accent.primary};
          color: ${theme.accent.primary};
        }

        .label {
          font-size: var(--dev-steps-font-size, ${typography.sizes.base});
          font-weight: var(--dev-steps-font-weight, ${typography.weights.medium});
          color: var(--dev-steps-color, ${theme.text.primary});
        }

        .description {
          grid-column: 2;
          color: var(--dev-steps-color, ${theme.text.secondary});
          font-size: var(--dev-steps-font-size, ${typography.sizes.sm});
          line-height: ${typography.lineHeights.normal};
        }
      </style>
      <div class="steps" role="list">
        ${steps
          .map((step, index) => {
            const state =
              step.state ||
              (index < this._current
                ? 'complete'
                : index === this._current
                ? 'current'
                : 'upcoming');
            return `
              <div class="step" data-state="${state}" role="listitem">
                <span class="marker">${
                  state === 'complete' ? '&#10003;' : index + 1
                }</span>
                <span class="label">${escapeHtml(step.label)}</span>
                ${
                  step.description
                    ? `<span class="description">${escapeHtml(
                        step.description
                      )}</span>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  // Parse a JSON steps array from attribute.
  private parseSteps(value: string | null): StepItem[] {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed
          .map(item => ({
            label: item.label || '',
            description: item.description,
            state: item.state,
          }))
          .filter(item => item.label);
      }
    } catch {
      return [];
    }
    return [];
  }

  // Fallback: derive steps from child elements with data-label/description/state.
  private collectFromChildren(): StepItem[] {
    const steps = Array.from(this.children).filter(
      child => child.nodeType === Node.ELEMENT_NODE
    ) as HTMLElement[];
    return steps.map(step => ({
      label: step.getAttribute('data-label') || step.textContent?.trim() || '',
      description: step.getAttribute('data-description') || undefined,
      state: (step.getAttribute('data-state') as StepItem['state']) || undefined,
    }));
  }

}

customElements.define('dev-steps', Steps);

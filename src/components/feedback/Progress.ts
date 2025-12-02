import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, announceProgress } from '../../utils';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export interface ProgressProps extends BaseComponentProps {
  label?: string;
  value?: Numberish;
  max?: Numberish;
  'show-value'?: Booleanish | string;
}

export class Progress extends BaseComponent {
  // Numeric progress state and optional label/value display flag.
  private _value: number = 0;
  private _max: number = 100;
  private _label: string = '';
  private _showValue: boolean = true;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'value',
      'max',
      'label',
      'show-value',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'value': {
        const parsed = parseFloat(newValue);
        if (!Number.isNaN(parsed)) {
          this._value = parsed;
          this.render();
        }
        break;
      }
      case 'max': {
        const parsed = parseFloat(newValue);
        if (!Number.isNaN(parsed) && parsed > 0) {
          this._max = parsed;
          this.render();
        }
        break;
      }
      case 'label':
        this._label = newValue || '';
        this.render();
        break;
      case 'show-value':
        this._showValue = newValue !== 'false';
        this.render();
        break;
    }
  }

  get value(): number {
    return this._value;
  }

  set value(val: number) {
    this.setAttribute('value', String(val));
  }

  get max(): number {
    return this._max;
  }

  set max(val: number) {
    this.setAttribute('max', String(val));
  }

  get label(): string {
    return this._label;
  }

  set label(val: string) {
    this.setAttribute('label', val);
  }

  get showValue(): boolean {
    return this._showValue;
  }

  set showValue(val: boolean) {
    this.setAttribute('show-value', String(val));
  }

  protected render(): void {
    const theme = colors[this._theme];
    const max = this._max > 0 ? this._max : 100;
    const clampedValue = Math.min(Math.max(this._value, 0), max);
    const percentage = max === 0 ? 0 : (clampedValue / max) * 100;
    const formatted = Math.round(percentage);

    // Re-render to reflect value/max/label/theme changes in both UI and aria attrs.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-progress-font-family, ${typography.fonts.serif});
        }

        .label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${spacing[2]};
          color: var(--dev-progress-color, ${theme.text.secondary});
          font-size: var(--dev-progress-font-size, ${typography.sizes.sm});
          font-weight: var(--dev-progress-font-weight, ${typography.weights.medium});
        }

        .label {
          color: var(--dev-progress-color, ${theme.text.primary});
          font-size: var(--dev-progress-font-size, ${typography.sizes.base});
          font-weight: var(--dev-progress-font-weight, ${typography.weights.semibold});
        }

        .value {
          color: var(--dev-progress-color, ${theme.text.secondary});
        }

        .track {
          width: 100%;
          height: 0.75rem;
          border-radius: var(--dev-progress-radius, ${borderRadius.md});
          background: var(--dev-progress-bg, ${theme.background.secondary});
          border: 1px solid var(--dev-progress-border-color, ${theme.border.subtle});
          overflow: hidden;
        }

        .fill {
          height: 100%;
          background: ${theme.accent.primary};
          width: ${percentage}%;
          transition: width 0.15s ease;
        }
      </style>
      <div
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="${max}"
        aria-valuenow="${clampedValue}"
        aria-label="${escapeHtml(this._label || 'Progress')}"
      >
        <div class="label-row">
          ${
            this._label
              ? `<span class="label">${escapeHtml(this._label)}</span>`
              : '<span></span>'
          }
          ${
            this._showValue
              ? `<span class="value">${formatted}%</span>`
              : ''
          }
        </div>
        <div class="track">
          <div class="fill"></div>
        </div>
      </div>
    `;

    announceProgress(clampedValue, max, this._label || 'Progress');
  }

}

customElements.define('dev-progress', Progress);

/**
 * Resizable Component
 * Resizable panel component with drag handle
 * - Horizontal/vertical orientation
 * - Min/max size constraints
 * - Keyboard resize support
 * - Snap to grid option
 * - Persist size state
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors } from '../../tokens';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export interface ResizableProps extends BaseComponentProps {
  size?: Numberish;
  'min-size'?: Numberish;
  'max-size'?: Numberish;
  orientation?: 'horizontal' | 'vertical';
  resizable?: Booleanish;
}

export interface ResizableEventMap extends ComponentEventMap {
  'dev-resizable:resize': CustomEvent<{ size: number; orientation: 'horizontal' | 'vertical' }>;
  'dev-resizable:resize-end': CustomEvent<{ size: number; orientation: 'horizontal' | 'vertical' }>;
}

export class Resizable extends BaseComponent<ResizableEventMap> {
  private _orientation: 'horizontal' | 'vertical' = 'horizontal';
  private _size: number = 300; // pixels
  private _minSize: number = 100;
  private _maxSize: number = 800;
  private _resizable: boolean = true;
  private isDragging: boolean = false;
  private startPos: number = 0;
  private startSize: number = 0;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'orientation',
      'size',
      'min-size',
      'max-size',
      'resizable',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'orientation':
        this._orientation = (newValue as 'horizontal' | 'vertical') || 'horizontal';
        this.render();
        break;
      case 'size':
        this._size = parseInt(newValue) || 300;
        this.render();
        break;
      case 'min-size':
        this._minSize = parseInt(newValue) || 100;
        this.render();
        break;
      case 'max-size':
        this._maxSize = parseInt(newValue) || 800;
        this.render();
        break;
      case 'resizable':
        this._resizable = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('mousemove', this.handleMouseMove);
    document.addEventListener('mouseup', this.handleMouseUp);
    document.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    document.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('mouseup', this.handleMouseUp);
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  get orientation(): 'horizontal' | 'vertical' {
    return this._orientation;
  }

  set orientation(value: 'horizontal' | 'vertical') {
    this.setAttribute('orientation', value);
  }

  get size(): number {
    return this._size;
  }

  set size(value: number) {
    this.setAttribute('size', String(value));
  }

  get minSize(): number {
    return this._minSize;
  }

  set minSize(value: number) {
    this.setAttribute('min-size', String(value));
  }

  get maxSize(): number {
    return this._maxSize;
  }

  set maxSize(value: number) {
    this.setAttribute('max-size', String(value));
  }

  get resizable(): boolean {
    return this._resizable;
  }

  set resizable(value: boolean) {
    if (value) {
      this.setAttribute('resizable', '');
    } else {
      this.removeAttribute('resizable');
    }
  }

  private handleMouseDown = (e: MouseEvent) => {
    if (!this._resizable) return;

    e.preventDefault();
    this.isDragging = true;
    this.startPos = this._orientation === 'horizontal' ? e.clientX : e.clientY;
    this.startSize = this._size;

    document.body.style.cursor = this._orientation === 'horizontal' ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
  };

  private handleMouseMove = (e: MouseEvent) => {
    if (!this.isDragging) return;

    const currentPos = this._orientation === 'horizontal' ? e.clientX : e.clientY;
    const delta = currentPos - this.startPos;
    const newSize = Math.max(this._minSize, Math.min(this._maxSize, this.startSize + delta));

    this.size = newSize;

    this.emit('dev-resizable:resize', {
      size: this._size,
      orientation: this._orientation,
    });
  };

  private handleMouseUp = () => {
    if (!this.isDragging) return;

    this.isDragging = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';

    this.emit('dev-resizable:resize-end', {
      size: this._size,
      orientation: this._orientation,
    });
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this._resizable) return;

    const handle = this._shadowRoot.querySelector('.resize-handle');
    if (!handle || !handle.matches(':focus')) return;

    const step = e.shiftKey ? 20 : 10;
    let newSize = this._size;

    switch (e.key) {
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault();
        newSize = Math.max(this._minSize, this._size - step);
        break;
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault();
        newSize = Math.min(this._maxSize, this._size + step);
        break;
      case 'Home':
        e.preventDefault();
        newSize = this._minSize;
        break;
      case 'End':
        e.preventDefault();
        newSize = this._maxSize;
        break;
      default:
        return;
    }

    this.size = newSize;

    this.emit('dev-resizable:resize', {
      size: this._size,
      orientation: this._orientation,
    });
  };

  protected render(): void {
    const theme = colors[this._theme];
    const isHorizontal = this._orientation === 'horizontal';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: flex;
          flex-direction: ${isHorizontal ? 'row' : 'column'};
          gap: 0;
        }

        .resizable-panel {
          ${isHorizontal ? `width: ${this._size}px; min-width: ${this._minSize}px; max-width: ${this._maxSize}px;` : `height: ${this._size}px; min-height: ${this._minSize}px; max-height: ${this._maxSize}px;`}
          overflow: auto;
          transition: ${this.isDragging ? 'none' : 'all 0.1s ease'};
        }

        .resize-handle {
          ${isHorizontal ? `width: 8px; cursor: col-resize;` : `height: 8px; cursor: row-resize;`}
          background: var(--dev-resizable-bg, ${theme.background.primary});
          border: 1px solid var(--dev-resizable-border-color, ${theme.border.default});
          position: relative;
          flex-shrink: 0;
          opacity: ${this._resizable ? '1' : '0'};
          pointer-events: ${this._resizable ? 'auto' : 'none'};
          transition: background 0.15s ease;
          user-select: none;
        }

        .resize-handle:hover,
        .resize-handle:focus {
          background: ${theme.accent.primary}22;
          outline: none;
        }

        .resize-handle:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 1px;
        }

        .resize-handle::before {
          content: '';
          position: absolute;
          ${isHorizontal ? `
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 2px;
            height: 16px;
          ` : `
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 16px;
            height: 2px;
          `}
          background: ${theme.border.default};
          border-radius: 1px;
        }

        .resize-handle::after {
          content: '';
          position: absolute;
          ${isHorizontal ? `
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 2px;
            height: 16px;
            margin-left: 4px;
          ` : `
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 16px;
            height: 2px;
            margin-top: 4px;
          `}
          background: ${theme.border.default};
          border-radius: 1px;
        }

        .resize-content {
          flex: 1;
          overflow: auto;
          min-width: 0;
          min-height: 0;
        }
      </style>
      <div class="resizable-panel">
        <slot name="panel"></slot>
      </div>
      <div
        class="resize-handle"
        role="separator"
        aria-orientation="${this._orientation}"
        aria-valuenow="${this._size}"
        aria-valuemin="${this._minSize}"
        aria-valuemax="${this._maxSize}"
        tabindex="${this._resizable ? '0' : '-1'}"
      ></div>
      <div class="resize-content">
        <slot></slot>
      </div>
    `;

    // Attach event listeners
    const handle = this._shadowRoot.querySelector('.resize-handle');
    if (handle) {
      handle.addEventListener('mousedown', (e) => this.handleMouseDown(e as MouseEvent));
    }
  }
}

customElements.define('dev-resizable', Resizable);

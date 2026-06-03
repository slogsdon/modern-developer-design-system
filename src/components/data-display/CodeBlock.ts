import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export interface CodeBlockProps extends BaseComponentProps {
  language?: string;
  filename?: string;
  'show-line-numbers'?: Booleanish;
}

/**
 * CodeBlock Component
 * Displays a block of code with syntax highlighting.
 *
 * @element dev-code-block
 *
 * @attr {string} [language='typescript'] - The language of the code for syntax highlighting.
 * @attr {boolean} [show-line-numbers=true] - Whether to display line numbers.
 * @attr {string} [filename] - An optional filename to display at the top of the code block.
 *
 * @csspart container - The main container for the code block.
 * @csspart filename-bar - The bar that displays the filename.
 * @csspart filename - The text of the filename.
 * @csspart wrapper - The wrapper for the line numbers and code content.
 * @csspart line-numbers - The container for the line numbers.
 * @csspart line-number - A single line number.
 * @csspart content - The container for the code content.
 * @csspart line - A single line of code.
 *
 * @cssprop --dev-code-block-bg - The background color of the code block.
 * @cssprop --dev-code-block-radius - The border radius of the code block.
 * @cssprop --dev-code-block-font-family - The font family of the code block.
 * @cssprop --dev-code-block-font-size - The font size of the code block.
 * @cssprop --dev-code-block-padding - The padding of the code block.
 * @cssprop --dev-code-block-color - The text color of the code block.
 * @cssprop --dev-code-block-border-color - The border color of the code block.
 *
 * @example
 * ```html
 * <dev-code-block language="javascript" filename="example.js">
 *  const x = 1;
 * </dev-code-block>
 * ```
 */
export class CodeBlock extends BaseComponent {
  // Language hint, line-number toggle, filename label, and observer for content changes.
  private _language: string = 'typescript';
  private _showLineNumbers: boolean = true;
  private _filename: string = '';
  private _observer?: MutationObserver;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'language',
      'show-line-numbers',
      'filename',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'language':
        this._language = newValue || 'typescript';
        this.render();
        break;
      case 'show-line-numbers':
        this._showLineNumbers = newValue !== 'false';
        this.render();
        break;
      case 'filename':
        this._filename = newValue || '';
        this.render();
        break;
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    // Re-render when light DOM content changes (e.g., programmatic text updates)
    this._observer = new MutationObserver(() => this.render());
    this._observer.observe(this, {
      characterData: true,
      childList: true,
      subtree: true,
    });
  }

  disconnectedCallback(): void {
    this._observer?.disconnect();
  }

  /**
   * The language of the code for syntax highlighting.
   * @type {string}
   * @default 'typescript'
   */
  get language(): string {
    return this._language;
  }

  set language(value: string) {
    this.setAttribute('language', value);
  }

  /**
   * Whether to display line numbers.
   * @type {boolean}
   * @default true
   */
  get showLineNumbers(): boolean {
    return this._showLineNumbers;
  }

  set showLineNumbers(value: boolean) {
    this.setAttribute('show-line-numbers', String(value));
  }

  /**
   * An optional filename to display at the top of the code block.
   * @type {string}
   * @default ''
   */
  get filename(): string {
    return this._filename;
  }

  set filename(value: string) {
    this.setAttribute('filename', value);
  }

  protected render(): void {
    const theme = colors[this._theme];
    const codeContent = this.dedentCode(this.textContent || '');
    const lines = codeContent.split('\n');
    const highlightedLines = lines.map(line => this.highlightSyntax(line));

    const filenameBar = this._filename
      ? `
      <div class="filename-bar" part="filename-bar">
        <span class="filename" part="filename">${this._filename}</span>
      </div>
    `
      : '';

    const lineNumbersHtml = this._showLineNumbers
      ? `
      <div class="line-numbers" part="line-numbers">
        ${lines.map((_, i) => `<div class="line-number" part="line-number">${i + 1}</div>`).join('')}
      </div>
    `
      : '';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .code-container {
          background: var(--dev-code-block-bg, ${theme.background.code});
          border-radius: var(--dev-code-block-radius, ${borderRadius.lg});
          overflow: hidden;
          font-family: var(--dev-code-block-font-family, ${typography.fonts.mono});
          font-size: var(--dev-code-block-font-size, ${typography.sizes.sm});
          line-height: ${typography.lineHeights.relaxed};
        }

        .filename-bar {
          background: var(--dev-code-block-bg, ${theme.background.elevated});
          padding: var(--dev-code-block-padding, ${spacing[3]}) ${spacing[4]};
          border: 1px solid var(--dev-code-block-border-color, ${theme.border.subtle});
        }

        .filename {
          color: var(--dev-code-block-color, ${theme.text.secondary});
          font-size: var(--dev-code-block-font-size, ${typography.sizes.sm});
        }

        .code-wrapper {
          display: flex;
          overflow-x: auto;
        }

        .line-numbers {
          padding: var(--dev-code-block-padding, ${spacing[4]}) ${spacing[3]};
          color: var(--dev-code-block-color, ${theme.text.secondary});
          user-select: none;
          text-align: right;
          border-right: 1px solid ${theme.border.subtle};
          min-width: 3rem;
          font-family: var(--dev-code-block-font-family, ${typography.fonts.mono});
          font-size: var(--dev-code-block-font-size, ${typography.sizes.sm});
          line-height: ${typography.lineHeights.relaxed};
        }

        .line-number {
          opacity: 0.5;
        }

        .code-content {
          flex: 1;
          padding: var(--dev-code-block-padding, ${spacing[4]});
          overflow-x: auto;
        }

        .code-line {
          color: var(--dev-code-block-color, ${theme.text.inverse});
          white-space: pre;
        }

        /* Syntax highlighting classes */
        .keyword {
          color: ${theme.syntax.keyword};
          font-weight: var(--dev-code-block-font-weight, ${typography.weights.semibold});
        }

        .string {
          color: ${theme.syntax.string};
        }

        .function {
          color: ${theme.syntax.function};
        }

        .comment {
          color: ${theme.syntax.comment};
          font-style: italic;
        }

        .number {
          color: ${theme.syntax.number};
        }
      </style>
      <div class="code-container" part="container">
        ${filenameBar}
        <div class="code-wrapper" part="wrapper">
          ${lineNumbersHtml}
          <div class="code-content" part="content">
            ${highlightedLines.map(line => `<div class="code-line" part="line">${line}</div>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Basic syntax highlighting; escapes first, then applies minimal token spans.
  private highlightSyntax(line: string): string {
    // Basic syntax highlighting - conservative for HTML to avoid breaking attributes
    const lang = (this._language || '').toLowerCase();

    // Always escape first
    let highlighted = escapeHtml(line);

    // For HTML/XML-like content, return escaped only (no inline token spans)
    if (lang === 'html' || lang === 'xml' || lang === 'svg') {
      // HTML-aware highlighting on escaped content (&lt; &gt; &quot;)
      // Comments
      highlighted = highlighted.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="comment">$1</span>');

      // Process only inside escaped tags to avoid touching injected <span> elements
      highlighted = highlighted.replace(/(&lt;\/?)([^&]*?)(&gt;)/g, (_m, open: string, inner: string, close: string) => {
        const match = inner.match(/^([a-zA-Z][a-zA-Z0-9:-]*)([\s\S]*)$/);
        if (!match) return `${open}${inner}${close}`;
        const tagName = match[1];
        let attrs = match[2] || '';
        // Attribute values (quoted)
        attrs = attrs.replace(/(&quot;[^&]*?&quot;)/g, '<span class="string">$1</span>');
        // Attribute names (before equals)
        attrs = attrs.replace(/(\s)([a-zA-Z_:][a-zA-Z0-9:._-]*)(=)/g, '$1<span class="function">$2</span>$3');
        return `${open}<span class="keyword">${tagName}</span>${attrs}${close}`;
      });

      return highlighted;
    }

    const keywords = [
      'import',
      'export',
      'from',
      'const',
      'let',
      'var',
      'function',
      'class',
      'interface',
      'type',
      'extends',
      'implements',
      'return',
      'if',
      'else',
      'for',
      'while',
      'async',
      'await',
      'new',
      'this',
      'super',
      'static',
      'public',
      'private',
      'protected',
    ];

    // Helper: apply replacements only to text outside existing tags
    const applyOutsideTags = (
      input: string,
      re: RegExp,
      replacement: string
    ): string => {
      return input
        .split(/(<[^>]+>)/g)
        .map(part => (part.startsWith('<') ? part : part.replace(re, replacement)))
        .join('');
    };

    // Highlight comments
    highlighted = applyOutsideTags(
      highlighted,
      /(\/\/.*$|\/\*[\s\S]*?\*\/)/g,
      '<span class="comment">$1</span>'
    );

    // Highlight strings
    highlighted = applyOutsideTags(
      highlighted,
      /(['"`])((?:\\.|(?!\1).)*?)\1/g,
      '<span class="string">$1$2$1</span>'
    );

    // Highlight numbers
    highlighted = applyOutsideTags(
      highlighted,
      /\b(\d+\.?\d*)\b/g,
      '<span class="number">$1</span>'
    );

    // Highlight keywords
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
      highlighted = applyOutsideTags(
        highlighted,
        regex,
        '<span class="keyword">$1</span>'
      );
    });

    // Highlight function calls
    highlighted = applyOutsideTags(
      highlighted,
      /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g,
      '<span class="function">$1</span>('
    );

    return highlighted;
  }

  /**
   * Smart dedenting: preserves intentional whitespace while removing common indentation
   * Removes leading/trailing blank lines and dedents based on minimum indentation
   */
  private dedentCode(source: string): string {
    if (!source) return '';

    const lines = source.split('\n');

    // Remove leading blank lines
    while (lines.length && !lines[0].trim()) {
      lines.shift();
    }

    // Remove trailing blank lines
    while (lines.length && !lines[lines.length - 1].trim()) {
      lines.pop();
    }

    if (!lines.length) return '';

    // Find minimum indentation from non-empty lines
    const minIndent = lines
      .filter(line => line.trim().length > 0)
      .reduce((min, line) => {
        const match = line.match(/^(\s*)/);
        const indent = match ? match[1].length : 0;
        return Math.min(min, indent);
      }, Infinity);

    // If all lines are empty or no common indentation, return as-is
    if (minIndent === Infinity || minIndent === 0) {
      return lines.join('\n');
    }

    // Dedent all lines by removing the minimum indentation
    const dedented = lines.map(line => {
      // Preserve empty lines
      if (!line.trim()) return '';
      // Remove common indentation
      return line.slice(minIndent);
    });

    return dedented.join('\n');
  }

}

customElements.define('dev-code-block', CodeBlock);

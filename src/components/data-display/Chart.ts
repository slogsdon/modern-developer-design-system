import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps } from '../props';

type ChartType = 'line' | 'bar' | 'area';

type ChartPoint = {
  label: string;
  value: number;
};

export interface ChartProps extends BaseComponentProps {
  type?: ChartType | string;
  data?: string;
}

/**
 * A simple chart component for visualizing data.
 *
 * @element dev-chart
 *
 * @attr {'line' | 'bar' | 'area'} [type='line'] - The type of chart to display.
 * @attr {string} data - The data to display in the chart, as a JSON string. The data can be an array of numbers or an array of objects with `label` and `value` properties.
 *
 * @csspart chart - The main chart container.
 * @csspart header - The header of the chart.
 * @csspart title - The title of the chart.
 * @csspart caption - The caption of the chart.
 * @csspart labels - The container for the data labels.
 * @csspart empty - The message displayed when there is no data.
 *
 * @cssprop --dev-chart-font-family - The font family of the chart.
 * @cssprop --dev-chart-border-color - The border color of the chart.
 * @cssprop --dev-chart-radius - The border radius of the chart.
 * @cssprop --dev-chart-bg - The background color of the chart.
 * @cssprop --dev-chart-padding - The padding of the chart.
 * @cssprop --dev-chart-color - The text color of the chart.
 * @cssprop --dev-chart-font-size - The font size of the chart.
 * @cssprop --dev-chart-font-weight - The font weight of the chart.
 * @cssprop --dev-chart-gap - The gap between the data labels.
 *
 * @example
 * ```html
 * <dev-chart type="bar" data='[{"label": "A", "value": 10}, {"label": "B", "value": 20}]'></dev-chart>
 * ```
 */
export class Chart extends BaseComponent {
  // Chart type and parsed data set; defaults to a simple line chart.
  private _type: ChartType = 'line';
  private _data: ChartPoint[] = [];

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'type', 'data'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (oldValue === newValue) return;

    switch (name) {
      case 'type':
        this._type = this.parseType(newValue);
        this.render();
        break;
      case 'data':
        this._data = this.parseData(newValue);
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  private parseType(value: string | null): ChartType {
    if (value === 'bar' || value === 'area') return value;
    return 'line';
  }

  // Accepts JSON arrays of numbers or `{ label, value }` objects.
  private parseData(value: string | null): ChartPoint[] {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        if (parsed.every(item => typeof item === 'number')) {
          return parsed.map((val, index) => ({
            label: `Item ${index + 1}`,
            value: Number(val),
          }));
        }
        return parsed
          .map(item => ({
            label: item.label ?? 'Item',
            value: Number(item.value),
          }))
          .filter(point => !Number.isNaN(point.value));
      }
    } catch {
      return [];
    }
    return [];
  }

  protected render(): void {
    const theme = colors[this._theme];
    const data = this._data;
    const hasData = data.length > 0;
    const maxValue = hasData
      ? Math.max(...data.map(point => point.value), 0)
      : 0;
    const padding = 24;
    const height = 200;
    const width = 600;
    const chartHeight = height - padding * 2;
    const chartWidth = width - padding * 2;

    const xForIndex = (index: number) => {
      if (data.length <= 1) return padding;
      return padding + (index / (data.length - 1)) * chartWidth;
    };

    const yForValue = (value: number) => {
      if (maxValue === 0) return padding + chartHeight;
      const clamped = Math.max(0, value);
      const ratio = clamped / maxValue;
      return padding + chartHeight - ratio * chartHeight;
    };

    const linePath = hasData
      ? data
          .map((point, index) => {
            const x = xForIndex(index);
            const y = yForValue(point.value);
            return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
          })
          .join(' ')
      : '';

    const areaPath = hasData
      ? `${linePath} L ${padding + chartWidth} ${padding + chartHeight} L ${padding} ${
          padding + chartHeight
        } Z`
      : '';

    const bars = hasData
      ? data.map((point, index) => {
          const barWidth = chartWidth / Math.max(data.length * 1.25, 1);
          const x = padding + index * (chartWidth / data.length) + barWidth * 0.125;
          const y = yForValue(point.value);
          const h = padding + chartHeight - y;
          return { x, y, h, width: barWidth, label: point.label, value: point.value };
        })
      : [];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-chart-font-family, ${typography.fonts.serif});
        }

        .chart {
          width: 100%;
          border: 1px solid var(--dev-chart-border-color, var(--dev-chart-border-color, ${theme.border.subtle}));
          border-radius: var(--dev-chart-radius, ${borderRadius.lg});
          background: var(--dev-chart-bg, ${theme.background.primary});
          padding: var(--dev-chart-padding, ${spacing[4]});
          color: var(--dev-chart-color, ${theme.text.primary});
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: ${spacing[3]};
        }

        .title {
          margin: 0;
          font-size: var(--dev-chart-font-size, ${typography.sizes.base});
          font-weight: var(--dev-chart-font-weight, ${typography.weights.semibold});
        }

        .caption {
          margin: 0;
          color: var(--dev-chart-color, ${theme.text.secondary});
          font-size: var(--dev-chart-font-size, ${typography.sizes.sm});
        }

        svg {
          width: 100%;
          height: ${height}px;
          display: block;
        }

        .axis {
          stroke: ${theme.border.subtle};
          stroke-width: 1;
        }

        .line {
          fill: none;
          stroke: ${theme.accent.primary};
          stroke-width: 2;
        }

        .area {
          fill: ${theme.accent.primary};
          opacity: 0.12;
        }

        .bar {
          fill: ${theme.accent.primary};
          opacity: 0.85;
        }

        .labels {
          display: grid;
          grid-template-columns: repeat(${Math.max(
            1,
            data.length
          )}, minmax(0, 1fr));
          gap: var(--dev-chart-gap, ${spacing[2]});
          margin-top: ${spacing[3]};
          font-size: var(--dev-chart-font-size, ${typography.sizes.sm});
          color: var(--dev-chart-color, ${theme.text.secondary});
        }

        .empty {
          margin: 0;
          font-size: var(--dev-chart-font-size, ${typography.sizes.sm});
          color: var(--dev-chart-color, ${theme.text.secondary});
        }
      </style>
      <div class="chart" part="chart" role="img" aria-label="${escapeHtml(
        this._type.charAt(0).toUpperCase() + this._type.slice(1)
      )} chart">
        <div class="header" part="header">
          <p class="title" part="title">${escapeHtml(
            this._type === 'bar'
              ? 'Bar Chart'
              : this._type === 'area'
              ? 'Area Chart'
              : 'Line Chart'
          )}</p>
          <p class="caption" part="caption">${hasData ? `${data.length} data points` : 'No data'}</p>
        </div>
        ${
          hasData
            ? `
              <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
                <line class="axis" x1="${padding}" y1="${
                padding + chartHeight
              }" x2="${padding + chartWidth}" y2="${padding + chartHeight}" />
                <line class="axis" x1="${padding}" y1="${padding}" x2="${padding}" y2="${
                padding + chartHeight
              }" />
                ${
                  this._type === 'bar'
                    ? bars
                        .map(
                          bar =>
                            `<rect class="bar" x="${bar.x}" y="${bar.y}" width="${bar.width}" height="${bar.h}" rx="6" />`
                        )
                        .join('')
                    : ''
                }
                ${
                  this._type === 'area'
                    ? `<path class="area" d="${areaPath}" />`
                    : ''
                }
                ${
                  this._type === 'line' || this._type === 'area'
                    ? `<path class="line" d="${linePath}" />`
                    : ''
                }
              </svg>
              <div class="labels" part="labels">
                ${data
                  .map(
                    point =>
                      `<span title="${escapeHtml(
                        point.label
                      )}">${escapeHtml(point.label)}</span>`
                  )
                  .join('')}
              </div>
            `
            : `<p class="empty" part="empty">Provide data via the \`data\` attribute.</p>`
        }
      </div>
    `;
  }
}

customElements.define('dev-chart', Chart);

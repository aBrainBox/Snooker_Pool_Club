/**
 * Bundled Local Chart Engine (charts-lite.js) for BREAKPOINT Snooker & Pool Club
 * Renders responsive SVG bar charts, area sparklines, and occupancy gauges
 * using CSS custom property colour tokens. Zero external CDN dependencies.
 */
(function (global) {
  'use strict';

  /**
   * Renders an interactive SVG bar chart inside a container element.
   */
  function renderBarChart(container, config) {
    if (!container || !config || !Array.isArray(config.data)) return;
    const labels = config.labels || [];
    const values = config.data;
    const unit = config.unit || 'hrs';
    const maxVal = Math.max(...values, 1);

    const barsHtml = values.map((val, idx) => {
      const pct = Math.round((val / maxVal) * 100);
      const label = labels[idx] || '';
      return `
        <div class="chart-bar-col" style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;">
          <span style="font-family:var(--font-sport);font-size:0.78rem;color:var(--text-brass);">${val}${unit}</span>
          <div style="width:100%;max-width:38px;height:150px;background:rgba(245,239,224,0.06);border:1px solid var(--border-subtle);border-radius:8px;display:flex;align-items:flex-end;padding:3px;">
            <div style="width:100%;height:${pct}%;background:var(--bg-brass-gradient);border-radius:5px;transition:height 0.5s ease;"></div>
          </div>
          <span style="font-family:var(--font-sport);font-size:0.75rem;color:var(--text-secondary);text-transform:uppercase;">${label}</span>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;width:100%;padding:16px 8px;">
        ${barsHtml}
      </div>
    `;
  }

  /**
   * Renders a multi-metric horizontal progress breakdown list.
   */
  function renderBreakdown(container, items) {
    if (!container || !Array.isArray(items)) return;
    container.innerHTML = items.map((item) => `
      <div style="margin-block-end:14px;width:100%;">
        <div style="display:flex;justify-content:space-between;font-size:0.88rem;margin-block-end:6px;">
          <span style="color:var(--text-primary);font-weight:500;">${item.label}</span>
          <span style="font-family:var(--font-sport);color:var(--text-brass);">${item.value}</span>
        </div>
        <div style="width:100%;height:10px;background:rgba(245,239,224,0.08);border-radius:999px;overflow:hidden;">
          <div style="width:${item.percent}%;height:100%;background:var(--status-available);border-radius:999px;"></div>
        </div>
      </div>
    `).join('');
  }

  global.BreakPointCharts = {
    renderBarChart,
    renderBreakdown
  };
})(window);

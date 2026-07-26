// Admin Console Module

export function renderAdminPanel(state, app) {
  return `
    <div class="admin-panel-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">Admin Management Console</h1>
          <p class="page-desc">Monitor 1M+ target user metrics, revenue streams, AI token usage, and feature flags.</p>
        </div>
        <span class="nav-badge accent" style="padding: 6px 12px; font-size: 0.8rem;">SYSTEM HEALTH: 99.99%</span>
      </div>

      <div class="grid-4" style="margin-bottom: 24px;">
        <div class="glass-card">
          <div style="font-size: 0.75rem; color: var(--text-dim); font-weight: 700;">TOTAL USERS</div>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800;">14,280</div>
          <span style="font-size: 0.75rem; color: var(--accent-emerald); font-weight: 600;">+18.4% this week</span>
        </div>

        <div class="glass-card">
          <div style="font-size: 0.75rem; color: var(--text-dim); font-weight: 700;">MONTHLY REVENUE</div>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800; color: var(--accent-emerald);">$168,450</div>
          <span style="font-size: 0.75rem; color: var(--accent-emerald); font-weight: 600;">8,865 Paid Subs</span>
        </div>

        <div class="glass-card">
          <div style="font-size: 0.75rem; color: var(--text-dim); font-weight: 700;">AI INFERENCE TOKENS</div>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800; color: var(--primary);">4.2M</div>
          <span style="font-size: 0.75rem; color: var(--text-muted);">Avg 110ms latency</span>
        </div>

        <div class="glass-card">
          <div style="font-size: 0.75rem; color: var(--text-dim); font-weight: 700;">CONVERSION RATE</div>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800; color: var(--accent-cyan);">14.2%</div>
          <span style="font-size: 0.75rem; color: var(--accent-emerald); font-weight: 600;">Free $\rightarrow$ Premium</span>
        </div>
      </div>

      <!-- User Directory & Feature Flags -->
      <div class="grid-2">
        <div class="glass-card">
          <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="users"></i> User Directory Snapshot</h3>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem;">
            <div style="display: flex; justify-content: space-between; padding: 10px; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-color);">
              <div>
                <strong>Alex Chen</strong>
                <div style="font-size: 0.75rem; color: var(--text-dim);">alex.chen@university.edu</div>
              </div>
              <span class="nav-badge accent">PREMIUM</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 10px; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-color);">
              <div>
                <strong>Sarah Jenkins</strong>
                <div style="font-size: 0.75rem; color: var(--text-dim);">sarah.j@design.io</div>
              </div>
              <span class="nav-badge accent">PREMIUM</span>
            </div>
          </div>
        </div>

        <div class="glass-card">
          <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="toggle-left"></i> System Feature Flags</h3>
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.88rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>Real-time Voice Mock Interview Engine</span>
              <span class="nav-badge accent">ENABLED</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>GPT-4o Priority Inference Stream</span>
              <span class="nav-badge accent">ENABLED</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>Webcam Body Language Vision Model (Phase 2)</span>
              <span class="nav-badge" style="background: var(--bg-surface-elevated);">BETA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

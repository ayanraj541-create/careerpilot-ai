// Module 6: Salary Insights & Negotiator

export function renderSalaryInsights(state, app) {
  return `
    <div class="salary-insights-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">Salary Insights & Offer Negotiator</h1>
          <p class="page-desc">Benchmark market compensation data by role, location, and experience, and generate winning negotiation scripts.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 24px;">
        <!-- Left: Salary Benchmark Input -->
        <div class="glass-card">
          <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="dollar-sign"></i> Benchmark Parameters</h3>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Role Title</label>
              <input type="text" id="sal-role" class="form-input" value="Software Engineer">
            </div>
            <div class="form-group">
              <label class="form-label">Location / City</label>
              <input type="text" id="sal-location" class="form-input" value="San Francisco, CA">
            </div>
            <div class="form-group">
              <label class="form-label">Experience (Years)</label>
              <input type="number" id="sal-exp" class="form-input" value="2">
            </div>
            <div class="form-group">
              <label class="form-label">Company Tier</label>
              <select id="sal-tier" class="form-select">
                <option value="tier1">Tier 1 Tech (Stripe, Linear, OpenAI)</option>
                <option value="tier2">Growth SaaS (Datadog, Vercel)</option>
                <option value="enterprise">Fortune 500 Enterprise</option>
              </select>
            </div>
          </div>
          <button id="calc-salary-btn" class="btn btn-primary" style="width: 100%;">
            <i data-lucide="calculator"></i> Calculate Compensation Range
          </button>
        </div>

        <!-- Right: Salary Output Card -->
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="trending-up" style="color: var(--accent-emerald);"></i> Benchmark Range</h3>
            <span class="nav-badge accent">SAN FRANCISCO, CA</span>
          </div>

          <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 0.75rem; color: var(--text-dim); font-weight: 700;">ESTIMATED BASE SALARY</div>
            <div style="font-family: var(--font-heading); font-size: 2.6rem; font-weight: 800; color: var(--accent-emerald);">$145,000 / yr</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Total Compensation Range: $130,000 - $175,000 + Equity</div>
          </div>

          <!-- Range Bar Visualization -->
          <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; color: var(--text-muted); margin-bottom: 4px;">
              <span>Low: $130k</span>
              <span style="color: var(--primary);">Market Median: $145k</span>
              <span>High (P90): $175k</span>
            </div>
            <div style="width: 100%; height: 12px; background: var(--bg-surface-elevated); border-radius: 6px; position: relative; overflow: hidden;">
              <div style="position: absolute; left: 15%; right: 15%; height: 100%; background: linear-gradient(90deg, var(--primary), var(--accent-emerald)); border-radius: 6px;"></div>
            </div>
          </div>

          <!-- Negotiation Playbook -->
          <div style="padding: 12px; border-radius: var(--radius-md); background: rgba(99, 102, 241, 0.1); border: 1px solid var(--primary-glow);">
            <div style="font-weight: 700; font-size: 0.85rem; color: var(--primary); margin-bottom: 4px;">💡 AI Negotiation Script Prompt</div>
            <p style="font-size: 0.8rem; color: var(--text-muted);">
              <em>"Thank you for the initial offer of $135k! Based on market data for Software Engineers in SF with my background in React & performance optimization, similar roles average $148k. Can we explore meeting at $145k base salary?"</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Module 2: ATS Score Checker

export function renderATSChecker(state, app) {
  const resume = state.resumes[0] || {};
  const sampleResumeText = resume.personal ? `${resume.personal.summary} ${(resume.skills || []).join(' ')}` : '';

  return `
    <div class="ats-checker-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">ATS Match & Keyword Scanner</h1>
          <p class="page-desc">Compare your resume against target Job Descriptions to optimize keyword density, formatting, and pass ATS algorithms.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 24px;">
        <!-- Left: Inputs -->
        <div class="glass-card">
          <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="file-input"></i> Input Data</h3>
          
          <div class="form-group">
            <label class="form-label">Your Resume Text</label>
            <textarea id="ats-resume-input" class="form-textarea" style="min-height: 140px;" placeholder="Paste resume text or current active draft...">${sampleResumeText}</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Target Job Description</label>
            <textarea id="ats-jd-input" class="form-textarea" style="min-height: 160px;" placeholder="Paste job description from Stripe, Linear, Notion, Vercel..."></textarea>
          </div>

          <button id="run-ats-scan-btn" class="btn btn-primary" style="width: 100%;">
            <i data-lucide="scan"></i> Run ATS Match Scan
          </button>
        </div>

        <!-- Right: Realtime Analysis Results Card -->
        <div class="glass-card" id="ats-results-panel">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="bar-chart-3" style="color: var(--accent-cyan);"></i> ATS Scan Results</h3>
            <span class="nav-badge accent" id="ats-score-badge">SCORE: 84/100</span>
          </div>

          <!-- Match Meter -->
          <div style="display: flex; align-items: center; gap: 20px; padding: 16px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); margin-bottom: 16px;">
            <div style="font-family: var(--font-heading); font-size: 2.8rem; font-weight: 800; color: var(--accent-cyan);" id="ats-score-display">84%</div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem;">High Match Probability</div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">Your resume meets 84% of the target job parameters. Add missing keywords below to pass the 90% threshold.</div>
            </div>
          </div>

          <!-- Missing Keywords Cloud -->
          <div style="margin-bottom: 16px;">
            <label class="form-label" style="display: flex; align-items: center; justify-content: space-between;">
              <span>Missing Critical Keywords (Click to copy)</span>
              <span style="font-size: 0.75rem; color: var(--status-warning);">5 Gaps Identified</span>
            </label>
            <div id="missing-keywords-cloud" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;">
              <span class="nav-badge" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-amber); color: var(--accent-amber); cursor: pointer;">+ GraphQL</span>
              <span class="nav-badge" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-amber); color: var(--accent-amber); cursor: pointer;">+ CI/CD Pipelines</span>
              <span class="nav-badge" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-amber); color: var(--accent-amber); cursor: pointer;">+ Docker</span>
              <span class="nav-badge" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-amber); color: var(--accent-amber); cursor: pointer;">+ System Design</span>
              <span class="nav-badge" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-amber); color: var(--accent-amber); cursor: pointer;">+ Unit Testing</span>
            </div>
          </div>

          <!-- Weak Bullet Points -->
          <div style="margin-bottom: 16px;">
            <label class="form-label">Weak Bullet Point Alerts</label>
            <div id="weak-bullets-list" style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px;">
              <div style="padding: 10px; border-radius: var(--radius-sm); background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); font-size: 0.82rem;">
                ⚠️ <strong>"Responsible for fixing bugs"</strong> — Missing quantitative metric. Change to: <em>"Resolved 25+ critical UI latency bugs, improving page speed by 28%."</em>
              </div>
            </div>
          </div>

          <!-- Action Plan -->
          <div>
            <label class="form-label">Actionable Recommendations</label>
            <ul style="padding-left: 18px; font-size: 0.82rem; color: var(--text-muted);" id="ats-recommendations-list">
              <li>Incorporate missing keywords into your technical skills section.</li>
              <li>Ensure header section follows standard ATS layout without multi-column table tags.</li>
              <li>Convert passive sentences into action verbs (e.g. Spearheaded, Architected, Optimized).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

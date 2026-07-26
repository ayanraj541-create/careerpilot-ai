// Module 10: Cover Letter Generator

export function renderCoverLetter(state, app) {
  const user = state.user;

  return `
    <div class="cover-letter-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Cover Letter Generator</h1>
          <p class="page-desc">Generate tailored, company-specific cover letters matched to target job descriptions in seconds.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 24px;">
        <!-- Left: Inputs -->
        <div class="glass-card">
          <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="pen-tool"></i> Application Details</h3>
          
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Target Company</label>
              <input type="text" id="cl-company" class="form-input" value="Stripe">
            </div>
            <div class="form-group">
              <label class="form-label">Role Title</label>
              <input type="text" id="cl-role" class="form-input" value="Software Engineer - Dashboard">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Tone Selection</label>
            <select id="cl-tone" class="form-select">
              <option value="confident">Confident & High Impact</option>
              <option value="professional">Classic Professional</option>
              <option value="friendly">Friendly & Startup Focused</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Key Achievement to Highlight</label>
            <textarea id="cl-achievement" class="form-textarea" style="min-height: 80px;">Built real-time React dashboard with WebSockets, boosting engagement by 35% and reducing query latency by 74%.</textarea>
          </div>

          <button id="generate-cl-btn" class="btn btn-primary" style="width: 100%;">
            <i data-lucide="sparkles"></i> Generate Cover Letter
          </button>
        </div>

        <!-- Right: Generated Document Preview -->
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="file-text"></i> Generated Cover Letter</h3>
            <button id="copy-cl-btn" class="btn btn-secondary btn-sm"><i data-lucide="copy"></i> Copy Text</button>
          </div>

          <div id="cl-output-box" style="background: var(--bg-surface); padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 0.88rem; line-height: 1.6; color: var(--text-main); min-height: 300px;">
            Dear Stripe Hiring Team,<br><br>
            I am writing to express my strong enthusiasm for the Software Engineer - Dashboard position at Stripe. As a Computer Science graduate with hands-on experience building high-throughput web applications using React, TypeScript, and Node.js, I am deeply inspired by Stripe's commitment to developer-first infrastructure.<br><br>
            In my recent work, I engineered a real-time analytics dashboard using React and WebSockets that increased active user engagement by 35% while slashing P99 database query latency from 420ms down to 110ms. My background aligns perfectly with your team's push for sub-100ms dashboard responsiveness and clean, modular component architecture.<br><br>
            I would welcome the opportunity to discuss how my technical expertise can contribute to Stripe's mission. Thank you for your time and consideration.<br><br>
            Sincerely,<br>
            <strong>${user.name}</strong><br>
            ${user.email}
          </div>
        </div>
      </div>
    </div>
  `;
}

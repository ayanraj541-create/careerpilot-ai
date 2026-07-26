// Module 5: LinkedIn Reviewer & Recruiter Outreach (Phase 2 Enhanced)

export function renderLinkedInReview(state, app) {
  const profile = state.user;

  return `
    <div class="linkedin-review-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">LinkedIn Profile & Recruiter Outreach</h1>
          <p class="page-desc">Optimize profile visibility and generate personalized recruiter cold emails & LinkedIn connection messages.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 24px;">
        <!-- Left Column: LinkedIn Optimizer -->
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <div class="glass-card">
            <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="linkedin" style="color: #0A66C2;"></i> Profile Inputs</h3>
            
            <div class="form-group">
              <label class="form-label">Current Headline</label>
              <input type="text" id="li-headline" class="form-input" value="${profile.headline || ''}">
            </div>

            <div class="form-group">
              <label class="form-label">About / Summary Section</label>
              <textarea id="li-about" class="form-textarea" style="min-height: 100px;" placeholder="Paste your LinkedIn About section..."></textarea>
            </div>

            <button id="optimize-linkedin-btn" class="btn btn-primary" style="width: 100%;">
              <i data-lucide="sparkles"></i> Generate SEO Profile & Keywords
            </button>
          </div>

          <!-- SEO Keywords Cloud -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="award"></i> Profile Score: 92/100</h3>
              <span class="nav-badge accent">TOP 5% VISIBILITY</span>
            </div>

            <div style="margin-bottom: 16px;">
              <label class="form-label" style="color: var(--primary);">Recommended High-SEO Headline Option</label>
              <div style="padding: 12px; border-radius: var(--radius-md); background: rgba(99, 102, 241, 0.1); border: 1px solid var(--primary-glow); font-size: 0.88rem; font-weight: 600;">
                "Software Engineer | React, TypeScript & Node.js Specialist | Building Scalable Web Apps & AI Solutions | UC Berkeley '26"
              </div>
            </div>

            <div>
              <label class="form-label">Recruiter Search Keywords to Add</label>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px;">
                <span class="nav-badge accent">+ Full Stack Development</span>
                <span class="nav-badge accent">+ RESTful APIs</span>
                <span class="nav-badge accent">+ Microservices</span>
                <span class="nav-badge accent">+ Cloud Architecture</span>
                <span class="nav-badge accent">+ System Design</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Recruiter Cold Email & Connection Generator -->
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="send" style="color: var(--accent-cyan);"></i> Recruiter Outreach Generator</h3>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Target Company</label>
              <input type="text" id="outreach-company" class="form-input" value="Stripe">
            </div>
            <div class="form-group">
              <label class="form-label">Recipient Role</label>
              <input type="text" id="outreach-recipient" class="form-input" value="Technical Recruiter">
            </div>
          </div>

          <button id="generate-outreach-btn" class="btn btn-secondary" style="width: 100%; margin-bottom: 16px; border-color: var(--accent-cyan); color: var(--accent-cyan);">
            <i data-lucide="mail"></i> Generate Cold Email & LinkedIn Note
          </button>

          <div style="margin-bottom: 14px;">
            <label class="form-label">Recruiter Cold Email Template</label>
            <div id="outreach-email-box" style="background: var(--bg-surface); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 0.82rem; line-height: 1.5; color: var(--text-main); min-height: 140px;">
              Subject: CS Graduate & Software Engineer - Interest in Stripe Engineering Team<br><br>
              Hi Technical Recruiter,<br><br>
              I admire Stripe's developer-first products! As a Software Engineer specializing in React, TypeScript, and Node.js, I recently engineered a real-time dashboard that reduced query latency by 74%. Would love 5 minutes to connect!
            </div>
          </div>

          <div>
            <label class="form-label">LinkedIn Connection Note (300 Char limit)</label>
            <div id="outreach-linkedin-box" style="background: var(--bg-surface); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 0.82rem; color: var(--text-main);">
              Hi! I admire your work leading technical recruitment at Stripe. I'm a Software Engineer (React/TypeScript) passionate about high-throughput web apps. Would love to connect and keep in touch regarding engineering roles!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Module 12: AI Portfolio Builder & Showcase Generator

export function renderPortfolioBuilder(state, app) {
  const user = state.user;
  const resume = state.resumes[0] || {};
  const p = resume.personal || {};

  return `
    <div class="portfolio-builder-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Personal Portfolio Builder</h1>
          <p class="page-desc">Turn your active resume and projects into a high-converting, responsive personal portfolio website in 1 click.</p>
        </div>
        <div style="display: flex; gap: 12px;">
          <button id="export-portfolio-html-btn" class="btn btn-primary"><i data-lucide="download"></i> Download Standalone HTML</button>
        </div>
      </div>

      <!-- Split Screen: Left Configuration Panel vs Right Live Web Preview -->
      <div style="display: grid; grid-template-columns: 380px 1fr; gap: 24px;">
        <!-- Left Panel: Customization Options -->
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <div class="glass-card">
            <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="palette"></i> Theme & Customization</h3>
            
            <div class="form-group">
              <label class="form-label">Visual Theme</label>
              <select id="portfolio-theme-select" class="form-select">
                <option value="cyber">Dark Neon Cyber (Electric Indigo)</option>
                <option value="slate">Minimalist Slate & Pearl</option>
                <option value="emerald">Tech Founder (Emerald & Black)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Hero Title Headline</label>
              <input type="text" id="pf-headline" class="form-input" value="${user.headline || 'Full Stack Engineer & AI Developer'}">
            </div>

            <div class="form-group">
              <label class="form-label">Primary Call to Action</label>
              <input type="text" id="pf-cta" class="form-input" value="View Featured Projects">
            </div>
          </div>

          <!-- Featured Projects Card -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="layers"></i> Featured Projects</h3>
            </div>
            ${(resume.projects || []).map(proj => `
              <div style="padding: 12px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); margin-bottom: 8px;">
                <strong style="font-size: 0.9rem; color: var(--primary);">${proj.name}</strong>
                <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;">${proj.technologies}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Right Panel: Live Website Preview Frame -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted);">LIVE WEBSITE PREVIEW</span>
            <span class="nav-badge accent" style="font-size: 0.75rem;">RESPONSIVE MOBILE / DESKTOP</span>
          </div>

          <!-- Rendered Portfolio Container -->
          <div id="portfolio-preview-frame" style="background: #0B0F19; color: #F9FAFB; border-radius: var(--radius-lg); border: 1px solid var(--border-color); overflow: hidden; box-shadow: var(--shadow-lg); min-height: 580px;">
            <!-- Portfolio Topbar -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 28px; border-bottom: 1px solid rgba(255,255,255,0.08); background: rgba(17, 24, 39, 0.8);">
              <strong style="font-family: var(--font-heading); font-size: 1.1rem; color: #FFF;">${user.name}<span style="color: #6366F1;">.dev</span></strong>
              <div style="display: flex; gap: 16px; font-size: 0.82rem; color: #9CA3AF;">
                <span>Projects</span>
                <span>Experience</span>
                <span>Skills</span>
                <span>Contact</span>
              </div>
            </div>

            <!-- Hero Section -->
            <div style="padding: 40px 28px; text-align: center; background: radial-gradient(circle at top, rgba(99, 102, 241, 0.2), transparent 70%);">
              <span style="background: rgba(99, 102, 241, 0.2); color: #818CF8; border: 1px solid rgba(99, 102, 241, 0.4); padding: 4px 12px; border-radius: 99px; font-size: 0.75rem; font-weight: 700;">AVAILABLE FOR SOFTWARE ROLES</span>
              <h1 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; margin-top: 12px; line-height: 1.2;">
                Hi, I'm <span style="color: #6366F1;">${user.name}</span>
              </h1>
              <p style="font-size: 0.95rem; color: #9CA3AF; max-width: 520px; margin: 8px auto 20px;">
                ${user.headline || 'Building scalable web applications using React, TypeScript & Node.js.'}
              </p>
              <div style="display: flex; justify-content: center; gap: 12px;">
                <button class="btn btn-primary btn-sm">Explore Projects</button>
                <button class="btn btn-secondary btn-sm">Get in Touch</button>
              </div>
            </div>

            <!-- Projects Grid -->
            <div style="padding: 28px;">
              <h3 style="font-size: 0.95rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #6366F1; margin-bottom: 14px;">Featured Engineering Projects</h3>
              <div class="grid-2">
                ${(resume.projects || []).map(proj => `
                  <div style="padding: 16px; border-radius: var(--radius-md); background: rgba(31, 41, 55, 0.6); border: 1px solid rgba(255,255,255,0.08);">
                    <h4 style="font-size: 1rem; font-weight: 700; color: #FFF;">${proj.name}</h4>
                    <div style="font-size: 0.78rem; color: #818CF8; margin: 4px 0 8px;">${proj.technologies}</div>
                    <p style="font-size: 0.8rem; color: #9CA3AF; line-height: 1.4;">${proj.description}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

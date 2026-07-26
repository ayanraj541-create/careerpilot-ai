// Module 1: AI Resume Builder (Enhanced Phase 2)

export function renderResumeBuilder(state, app) {
  const resume = state.resumes[0] || {};
  const p = resume.personal || {};
  const accentColor = resume.accentColor || '#6366F1';

  return `
    <div class="resume-builder-view">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Resume Builder & Tailor</h1>
          <p class="page-desc">Create ATS-optimized resumes with 1-click AI bullet enhancement, target job tailoring, and live split-screen preview.</p>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <button id="trigger-one-click-tailor-btn" class="btn btn-secondary" style="border-color: var(--primary); color: var(--primary);">
            <i data-lucide="wand-2"></i> 1-Click AI Tailor for Job
          </button>
          <select id="resume-template-select" class="form-select" style="width: auto;">
            <option value="modern" ${resume.template === 'modern' ? 'selected' : ''}>Template: Modern Minimal</option>
            <option value="executive" ${resume.template === 'executive' ? 'selected' : ''}>Template: Executive Classic</option>
            <option value="tech" ${resume.template === 'tech' ? 'selected' : ''}>Template: Tech Focus</option>
          </select>
          <button id="export-pdf-btn" class="btn btn-primary"><i data-lucide="download"></i> Export PDF</button>
        </div>
      </div>

      <!-- Split Screen Layout: Left Form vs Right Preview -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
        <!-- Left Column: Form Editor -->
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <!-- Section 1: Personal Info -->
          <div class="glass-card">
            <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="user"></i> Personal Information</h3>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" id="res-name" class="form-input" value="${p.fullName || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" id="res-email" class="form-input" value="${p.email || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">Phone</label>
                <input type="text" id="res-phone" class="form-input" value="${p.phone || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">Location</label>
                <input type="text" id="res-location" class="form-input" value="${p.location || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">LinkedIn URL</label>
                <input type="text" id="res-linkedin" class="form-input" value="${p.linkedin || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">GitHub / Portfolio</label>
                <input type="text" id="res-github" class="form-input" value="${p.github || ''}">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Professional Summary</label>
              <textarea id="res-summary" class="form-textarea">${p.summary || ''}</textarea>
            </div>
          </div>

          <!-- Section 2: Work Experience & AI Bullet Generator -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="briefcase"></i> Work Experience</h3>
              <button id="trigger-ai-bullet-modal" class="btn btn-secondary btn-sm"><i data-lucide="sparkles" style="color: var(--secondary);"></i> AI Bullet Generator</button>
            </div>
            ${(resume.experience || []).map((exp) => `
              <div style="padding: 14px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); margin-bottom: 12px;">
                <div class="grid-2">
                  <div class="form-group">
                    <label class="form-label">Role / Position</label>
                    <input type="text" class="form-input res-exp-role" value="${exp.role}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Company</label>
                    <input type="text" class="form-input res-exp-company" value="${exp.company}">
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Bullet Points (STAR Format)</label>
                  <textarea class="form-textarea res-exp-bullets" style="min-height: 110px;">${(exp.bullets || []).join('\n')}</textarea>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Section 3: Skills & Education -->
          <div class="glass-card">
            <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="code"></i> Skills & Education</h3>
            <div class="form-group">
              <label class="form-label">Technical Skills (Comma separated)</label>
              <input type="text" id="res-skills" class="form-input" value="${(resume.skills || []).join(', ')}">
            </div>
          </div>
        </div>

        <!-- Right Column: Live Resume Preview Document -->
        <div>
          <div style="position: sticky; top: 90px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted);">LIVE ATS PREVIEW</span>
              <span class="nav-badge accent" style="font-size: 0.75rem;">ATS SCORE: ${resume.atsScore || 92}/100</span>
            </div>

            <!-- Rendered Document Panel -->
            <div id="resume-preview-doc" style="background: #FFFFFF; color: #111827; padding: 32px; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); font-family: 'Inter', sans-serif; min-height: 600px;">
              <h1 id="pv-name" style="font-size: 1.6rem; font-weight: 800; color: #0F172A; border-bottom: 2px solid ${accentColor}; padding-bottom: 6px; margin-bottom: 4px;">
                ${p.fullName || 'Alex Chen'}
              </h1>
              <div id="pv-contact" style="font-size: 0.8rem; color: #475569; margin-bottom: 16px;">
                ${p.email || 'alex.chen@example.com'} • ${p.phone || '+1 (555) 234-5678'} • ${p.location || 'San Francisco, CA'} • ${p.linkedin || 'linkedin.com/in/alexchen'}
              </div>

              <!-- Summary -->
              <div style="margin-bottom: 16px;">
                <div style="font-size: 0.85rem; font-weight: 800; text-transform: uppercase; color: ${accentColor}; border-bottom: 1px solid #E2E8F0; padding-bottom: 2px; margin-bottom: 6px;">
                  Professional Summary
                </div>
                <p id="pv-summary" style="font-size: 0.82rem; color: #334155; line-height: 1.5;">
                  ${p.summary || ''}
                </p>
              </div>

              <!-- Experience -->
              <div style="margin-bottom: 16px;">
                <div style="font-size: 0.85rem; font-weight: 800; text-transform: uppercase; color: ${accentColor}; border-bottom: 1px solid #E2E8F0; padding-bottom: 2px; margin-bottom: 6px;">
                  Work Experience
                </div>
                ${(resume.experience || []).map(e => `
                  <div style="margin-bottom: 10px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 700;">
                      <span>${e.role} — ${e.company}</span>
                      <span style="font-size: 0.78rem; color: #64748B;">${e.startDate || '2025'} - ${e.endDate || 'Present'}</span>
                    </div>
                    <ul style="padding-left: 18px; margin-top: 4px; font-size: 0.8rem; color: #334155;">
                      ${(e.bullets || []).map(b => `<li style="margin-bottom: 3px;">${b}</li>`).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>

              <!-- Skills -->
              <div>
                <div style="font-size: 0.85rem; font-weight: 800; text-transform: uppercase; color: ${accentColor}; border-bottom: 1px solid #E2E8F0; padding-bottom: 2px; margin-bottom: 6px;">
                  Technical Skills
                </div>
                <div id="pv-skills" style="display: flex; flex-wrap: wrap; gap: 6px;">
                  ${(resume.skills || []).map(s => `
                    <span style="background: #EEF2FF; color: #4338CA; font-size: 0.75rem; font-weight: 600; padding: 2px 8px; border-radius: 4px; border: 1px solid #C7D2FE;">${s}</span>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

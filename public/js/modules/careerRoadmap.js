// Module 7: AI Career Roadmap Generator

export function renderCareerRoadmap(state, app) {
  const user = state.user;

  const MILESTONES = [
    { week: 'Weeks 1 - 2', title: 'ATS Resume Tailoring & Portfolio Prep', desc: 'Optimize master resume, deploy 2 fullstack showcase projects to Vercel/GitHub.', done: true },
    { week: 'Weeks 3 - 4', title: 'System Design & Algorithm Mastery', desc: 'Solve 30 targeted LeetCode questions (Arrays, Graphs, Trees) & review REST/WebSockets design.', done: true },
    { week: 'Weeks 5 - 6', title: 'Active Application Sprints', desc: 'Apply to 15 target Tier-1 SaaS roles with tailored cover letters & alumni referrals.', done: false },
    { week: 'Weeks 7 - 8', title: 'Mock Interview Blitz & Offer Negotiation', desc: 'Complete 5 voice AI mock interviews, practice behavioral STAR responses, finalize salary negotiation strategy.', done: false }
  ];

  return `
    <div class="career-roadmap-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">Personal Career Growth Roadmap</h1>
          <p class="page-desc">Step-by-step 8-week AI blueprint to land your target role as a ${user.targetRole}.</p>
        </div>
        <button id="generate-roadmap-btn" class="btn btn-primary"><i data-lucide="sparkles"></i> Regenerate Roadmap</button>
      </div>

      <!-- Roadmap Timeline Container -->
      <div class="glass-card" style="margin-bottom: 24px;">
        <div class="card-header">
          <h3 class="card-title"><i data-lucide="compass" style="color: var(--primary);"></i> Target Timeline: 8 Weeks to Offer</h3>
          <span class="nav-badge accent">PROGRESS: 50%</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px; margin-top: 16px;">
          ${MILESTONES.map((m, idx) => `
            <div style="display: flex; gap: 16px; align-items: flex-start; padding: 16px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid ${m.done ? 'var(--primary-glow)' : 'var(--border-color)'};">
              <div style="width: 32px; height: 32px; border-radius: var(--radius-full); background: ${m.done ? 'var(--primary)' : 'var(--bg-surface-elevated)'}; color: #FFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem;">
                ${m.done ? '✓' : (idx + 1)}
              </div>
              <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <strong style="font-size: 1rem;">${m.title}</strong>
                  <span class="nav-badge" style="font-size: 0.75rem;">${m.week}</span>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">${m.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// Module: Main Dashboard

export function renderDashboard(state, app) {
  const user = state.user;
  const stats = state.stats;
  const tasks = state.tasks;
  const apps = state.jobApplications;

  return `
    <div class="dashboard-view">
      <!-- Welcome Hero Banner -->
      <div class="glass-card welcome-banner" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15)); border-color: var(--primary-glow); margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
              <span class="nav-badge accent">CAREER CO-PILOT ACTIVE</span>
              <span class="nav-badge">${user.tier} PLAN</span>
            </div>
            <h1 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800;">Welcome back, ${user.name}! 👋</h1>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-top: 4px;">
              Target Role: <strong style="color: var(--text-main);">${user.targetRole}</strong> • Career Score: <strong style="color: var(--primary);">${user.careerScore}/100</strong>
            </p>
          </div>
          <div style="display: flex; gap: 12px;">
            <a href="#interview" class="btn btn-primary"><i data-lucide="mic"></i> Start Mock Interview</a>
            <a href="#resume" class="btn btn-secondary"><i data-lucide="file-text"></i> Build Resume</a>
          </div>
        </div>
      </div>

      <!-- Core Metrics & Gauges Row -->
      <div class="grid-4" style="margin-bottom: 24px;">
        <!-- Career Score Gauge Card -->
        <div class="glass-card" style="text-align: center;">
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim);">CAREER READINESS</span>
          <div class="score-gauge-box">
            <div class="gauge-circle">
              <svg viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="gauge-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#6366F1"/>
                    <stop offset="100%" stop-color="#8B5CF6"/>
                  </linearGradient>
                </defs>
                <circle class="gauge-bg" cx="60" cy="60" r="50"></circle>
                <circle class="gauge-fill" cx="60" cy="60" r="50" style="stroke: url(#gauge-grad-1); stroke-dashoffset: ${314 - (314 * user.careerScore / 100)};"></circle>
              </svg>
              <div class="gauge-value">
                <span class="gauge-num" style="color: var(--primary);">${user.careerScore}</span>
                <span class="gauge-lbl">SCORE</span>
              </div>
            </div>
          </div>
          <span style="font-size: 0.78rem; color: var(--status-success); font-weight: 600;">Top 12% of Applicants</span>
        </div>

        <!-- ATS Score Gauge Card -->
        <div class="glass-card" style="text-align: center;">
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim);">LATEST ATS MATCH</span>
          <div class="score-gauge-box">
            <div class="gauge-circle">
              <svg viewBox="0 0 120 120">
                <circle class="gauge-bg" cx="60" cy="60" r="50"></circle>
                <circle class="gauge-fill" cx="60" cy="60" r="50" style="stroke: var(--accent-cyan); stroke-dashoffset: ${314 - (314 * stats.atsScore / 100)};"></circle>
              </svg>
              <div class="gauge-value">
                <span class="gauge-num" style="color: var(--accent-cyan);">${stats.atsScore}%</span>
                <span class="gauge-lbl">MATCH</span>
              </div>
            </div>
          </div>
          <a href="#ats" style="font-size: 0.78rem; color: var(--primary); text-decoration: none; font-weight: 600;">Optimize ATS Match →</a>
        </div>

        <!-- Profile Completion Card -->
        <div class="glass-card">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim);">PROFILE COMPLETION</span>
            <span style="font-weight: 700; color: var(--accent-emerald);">${user.profileCompletionPct}%</span>
          </div>
          <div style="width: 100%; height: 8px; background: var(--bg-surface-elevated); border-radius: 4px; overflow: hidden; margin: 12px 0;">
            <div style="width: ${user.profileCompletionPct}%; height: 100%; background: linear-gradient(90deg, var(--accent-emerald), var(--accent-cyan)); border-radius: 4px;"></div>
          </div>
          <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 12px;">Add certifications & portfolio links to reach 100%.</p>
          <a href="#profile" class="btn btn-secondary btn-sm" style="width: 100%; text-align: center;">Complete Profile</a>
        </div>

        <!-- Monthly Applications Counter -->
        <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim);">APPLICATIONS THIS MONTH</span>
            <div style="font-family: var(--font-heading); font-size: 2.8rem; font-weight: 800; color: var(--text-main); margin-top: 4px;">
              ${stats.applicationsThisMonth}
            </div>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border-color); padding-top: 10px;">
            <span style="font-size: 0.78rem; color: var(--text-muted);"><strong style="color: var(--accent-amber);">${stats.upcomingInterviews}</strong> Interviews Scheduled</span>
            <a href="#tracker" style="font-size: 0.78rem; color: var(--primary); text-decoration: none; font-weight: 600;">View Board →</a>
          </div>
        </div>
      </div>

      <!-- Main Dashboard Grid: Quick Actions & Tasks vs AI Feed -->
      <div class="grid-dashboard">
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <!-- Quick Actions Grid -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="zap" style="color: var(--accent-amber);"></i> Quick Actions</h3>
            </div>
            <div class="grid-2">
              <a href="#resume" class="quick-action-card">
                <div class="qa-icon"><i data-lucide="file-text"></i></div>
                <div>
                  <div class="qa-title">AI Resume Builder</div>
                  <div class="qa-desc">Create or 1-click tailor bullets</div>
                </div>
              </a>

              <a href="#ats" class="quick-action-card">
                <div class="qa-icon" style="color: var(--accent-cyan); background: rgba(6, 182, 212, 0.15);"><i data-lucide="file-check-2"></i></div>
                <div>
                  <div class="qa-title">ATS Match Checker</div>
                  <div class="qa-desc">Scan gaps against job spec</div>
                </div>
              </a>

              <a href="#interview" class="quick-action-card">
                <div class="qa-icon" style="color: var(--accent-emerald); background: rgba(16, 185, 129, 0.15);"><i data-lucide="mic"></i></div>
                <div>
                  <div class="qa-title">AI Mock Interview</div>
                  <div class="qa-desc">Voice practice & feedback</div>
                </div>
              </a>

              <a href="#tracker" class="quick-action-card">
                <div class="qa-icon" style="color: var(--accent-amber); background: rgba(245, 158, 11, 0.15);"><i data-lucide="kanban"></i></div>
                <div>
                  <div class="qa-title">Job Application Board</div>
                  <div class="qa-desc">Track status & interviews</div>
                </div>
              </a>
            </div>
          </div>

          <!-- Today's Tasks Widget -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="check-square" style="color: var(--primary);"></i> Today's Career Tasks</h3>
              <a href="#tasks" style="font-size: 0.8rem; color: var(--primary); text-decoration: none; font-weight: 600;">View All (${tasks.length})</a>
            </div>

            <div class="task-list">
              ${tasks.map(t => `
                <div class="task-item ${t.isCompleted ? 'completed' : ''}">
                  <div class="task-checkbox ${t.isCompleted ? 'checked' : ''}" data-task-id="${t.id}">
                    ${t.isCompleted ? '<i data-lucide="check" style="width:14px;height:14px;"></i>' : ''}
                  </div>
                  <div class="task-content">
                    <div class="task-text">${t.title}</div>
                    <div class="task-tag">${t.category} • +${t.xp} XP</div>
                  </div>
                  <span class="nav-badge" style="font-size:0.7rem;">${t.dueDate}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Side Widget Column -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <!-- Upcoming Interviews Widget -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="calendar" style="color: var(--accent-amber);"></i> Upcoming Interviews</h3>
            </div>
            <div style="display: flex; flex-direction: column; gap: 12px;">
              ${apps.filter(a => a.interviewDate).map(a => `
                <div style="padding: 12px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color);">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <strong style="font-size: 0.95rem;">${a.company}</strong>
                    <span class="nav-badge accent" style="font-size: 0.7rem;">${a.status.replace('_', ' ')}</span>
                  </div>
                  <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">${a.roleTitle}</div>
                  <div style="font-size: 0.78rem; color: var(--accent-amber); margin-top: 6px; font-weight: 600; display: flex; align-items: center; gap: 4px;">
                    <i data-lucide="clock" style="width:14px;height:14px;"></i> Date: ${a.interviewDate}
                  </div>
                </div>
              `).join('') || '<div style="color: var(--text-dim); font-size: 0.85rem; text-align: center; padding: 12px;">No scheduled interviews yet.</div>'}
            </div>
          </div>

          <!-- AI Personal Recommendations Feed -->
          <div class="glass-card">
            <div class="card-header">
              <h3 class="card-title"><i data-lucide="sparkles" style="color: var(--secondary);"></i> AI Suggestions</h3>
            </div>
            <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.85rem;">
              <div style="padding: 12px; border-radius: var(--radius-md); background: rgba(99, 102, 241, 0.1); border: 1px solid var(--primary-glow);">
                <div style="font-weight: 700; color: var(--primary); margin-bottom: 2px;">💡 Tailor Resume for Stripe</div>
                <div style="color: var(--text-muted);">Your ATS match is 84%. Adding "REST API" and "GraphQL" will boost your score to 92%.</div>
              </div>
              <div style="padding: 12px; border-radius: var(--radius-md); background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2);">
                <div style="font-weight: 700; color: var(--accent-emerald); margin-bottom: 2px;">🎙️ Mock Practice Recommended</div>
                <div style="color: var(--text-muted);">You have a Stripe tech interview in 4 days. Run a 10-minute technical interview simulation now.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

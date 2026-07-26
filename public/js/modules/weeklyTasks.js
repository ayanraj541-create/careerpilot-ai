// Module 8: Weekly Career Tasks & Gamification

export function renderWeeklyTasks(state, app) {
  const user = state.user;
  const tasks = state.tasks || [];

  const BADGES = [
    { name: 'ATS Master', desc: 'Scored 85%+ on ATS scan', icon: 'file-check', unlocked: true },
    { name: 'Mock Pro', desc: 'Completed 5 voice interviews', icon: 'mic', unlocked: true },
    { name: 'Streak Legend', desc: 'Maintained 5-day streak', icon: 'flame', unlocked: true },
    { name: 'Offer Hunter', desc: 'Applied to 10+ jobs', icon: 'trophy', unlocked: false }
  ];

  return `
    <div class="weekly-tasks-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">Weekly Career Tasks & Gamification</h1>
          <p class="page-desc">Complete weekly AI-generated career tasks, earn XP points, maintain your streak, and unlock achievement badges.</p>
        </div>
      </div>

      <!-- Gamification Overview Banner -->
      <div class="grid-3" style="margin-bottom: 24px;">
        <div class="glass-card" style="text-align: center;">
          <i data-lucide="zap" style="width: 32px; height: 32px; color: var(--accent-cyan); margin-bottom: 6px;"></i>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800;">${user.xp} XP</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">Career Experience Points</div>
        </div>

        <div class="glass-card" style="text-align: center;">
          <i data-lucide="flame" style="width: 32px; height: 32px; color: var(--accent-amber); margin-bottom: 6px;"></i>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800;">${user.streakDays} Days</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">Active Daily Streak</div>
        </div>

        <div class="glass-card" style="text-align: center;">
          <i data-lucide="award" style="width: 32px; height: 32px; color: var(--secondary); margin-bottom: 6px;"></i>
          <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800;">3 Unlocked</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">Achievement Badges</div>
        </div>
      </div>

      <!-- Main Tasks List & Badges Column -->
      <div class="grid-2">
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="check-square"></i> Active Weekly Goals</h3>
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
                <span class="nav-badge">${t.dueDate}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Badges Grid -->
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="shield" style="color: var(--secondary);"></i> Achievement Badges</h3>
          </div>
          <div class="grid-2" style="gap: 12px;">
            ${BADGES.map(b => `
              <div style="padding: 14px; border-radius: var(--radius-md); background: ${b.unlocked ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-surface)'}; border: 1px solid ${b.unlocked ? 'var(--primary-glow)' : 'var(--border-color)'}; opacity: ${b.unlocked ? 1 : 0.5};">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <i data-lucide="${b.icon}" style="color: ${b.unlocked ? 'var(--primary)' : 'var(--text-dim)'};"></i>
                  <div>
                    <strong style="font-size: 0.88rem; display: block;">${b.name}</strong>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">${b.desc}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

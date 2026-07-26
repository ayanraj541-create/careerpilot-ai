// Module 3: Job Application Tracker (Kanban Board)

export function renderJobTracker(state, app) {
  const apps = state.jobApplications || [];

  const STAGES = [
    { key: 'WISHLIST', title: 'Wishlist', icon: 'bookmark' },
    { key: 'APPLIED', title: 'Applied', icon: 'send' },
    { key: 'ASSESSMENT', title: 'Assessment', icon: 'code' },
    { key: 'INTERVIEW_HR', title: 'HR Interview', icon: 'users' },
    { key: 'INTERVIEW_TECH', title: 'Tech Round', icon: 'cpu' },
    { key: 'OFFER', title: 'Offer Received', icon: 'trophy' }
  ];

  return `
    <div class="job-tracker-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">Job Application Pipeline</h1>
          <p class="page-desc">Track application statuses, interview dates, salary offers, and follow-up reminders in real-time.</p>
        </div>
        <button id="open-add-job-modal" class="btn btn-primary"><i data-lucide="plus"></i> Log Application</button>
      </div>

      <!-- Kanban Columns Container -->
      <div class="kanban-board">
        ${STAGES.map(stage => {
          const stageApps = apps.filter(a => a.status === stage.key);
          return `
            <div class="kanban-col" data-stage="${stage.key}">
              <div class="kanban-header">
                <span class="kanban-title">
                  <i data-lucide="${stage.icon}"></i>
                  ${stage.title}
                </span>
                <span class="nav-badge">${stageApps.length}</span>
              </div>

              <div class="kanban-cards">
                ${stageApps.map(a => `
                  <div class="kanban-card" data-app-id="${a.id}">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
                      <div class="kanban-company">${a.company}</div>
                      <button class="icon-btn delete-app-btn" data-id="${a.id}" style="width:24px;height:24px;border:none;background:transparent;"><i data-lucide="trash-2" style="width:14px;height:14px;color:var(--text-dim);"></i></button>
                    </div>
                    <div class="kanban-role">${a.roleTitle}</div>
                    
                    <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px;">
                      ${a.salaryRange ? `<span class="nav-badge" style="font-size: 0.7rem;">${a.salaryRange}</span>` : ''}
                      ${a.location ? `<span class="nav-badge" style="font-size: 0.7rem;">${a.location}</span>` : ''}
                    </div>

                    <div class="kanban-meta">
                      <span>${a.appliedDate ? `Applied: ${a.appliedDate}` : 'Draft'}</span>
                      ${a.interviewDate ? `<span style="color: var(--accent-amber); font-weight: 700;">📅 ${a.interviewDate}</span>` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

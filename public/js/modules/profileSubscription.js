// Module 11: User Profile & Subscription Management (Enhanced)

export function renderProfileSubscription(state, app) {
  const user = state.user;
  const isPremium = user.tier === 'PREMIUM';

  return `
    <div class="profile-subscription-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">Profile & Subscription Plan</h1>
          <p class="page-desc">Manage account details, career targets, subscription plan, and data backup exports.</p>
        </div>
        <a href="/api/v1/user/export" target="_blank" class="btn btn-secondary"><i data-lucide="download"></i> Export Backup (.json)</a>
      </div>

      <div class="grid-2" style="margin-bottom: 24px;">
        <!-- Profile Account Info -->
        <div class="glass-card">
          <h3 class="card-title" style="margin-bottom: 14px;"><i data-lucide="user"></i> Account Profile</h3>
          
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-input" value="${user.name}">
          </div>

          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" value="${user.email}" readonly>
          </div>

          <div class="form-group">
            <label class="form-label">Target Role Title</label>
            <input type="text" class="form-input" value="${user.targetRole}">
          </div>
        </div>

        <!-- Subscription Tier Pricing Card -->
        <div class="glass-card" style="border-color: ${isPremium ? 'var(--primary-glow)' : 'var(--border-color)'};">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="crown" style="color: var(--accent-amber);"></i> Current Plan: ${user.tier}</h3>
            <span class="nav-badge ${isPremium ? 'accent' : ''}">${isPremium ? 'ACTIVE' : 'FREE TIER'}</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; color: var(--primary);">
              ${isPremium ? '$19 / month' : '$0 / month'}
            </div>
            <p style="font-size: 0.82rem; color: var(--text-muted);">
              ${isPremium ? 'Unlimited AI Resume Tailoring, Mock Voice Interviews, and Priority GPT-4o Inference.' : 'Limited to 1 Resume version and 5 ATS scans per month.'}
            </p>
          </div>

          <div style="margin-bottom: 20px;">
            <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); margin-bottom: 8px;">PLAN FEATURES INCLUDED:</div>
            <ul style="padding-left: 18px; font-size: 0.82rem; color: var(--text-main); display: flex; flex-direction: column; gap: 6px;">
              <li>✓ Unlimited AI Resume Bullet Generators</li>
              <li>✓ Real-time Speech & Code Mock Interviewer</li>
              <li>✓ Live ATS Keyword Scan & Gap Analysis</li>
              <li>✓ Recruiter Cold Email & Connection Generator</li>
              <li>✓ 8-Week Personalized Career Roadmap</li>
              <li>✓ 24/7 AI Career Chat Co-pilot</li>
            </ul>
          </div>

          <button id="toggle-sub-plan-btn" class="btn ${isPremium ? 'btn-secondary' : 'btn-primary'}" style="width: 100%;">
            ${isPremium ? 'Switch to Free Tier' : 'Upgrade to Premium Pro ($19/mo)'}
          </button>
        </div>
      </div>
    </div>
  `;
}

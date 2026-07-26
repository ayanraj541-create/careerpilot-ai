// User Profile & Subscription Management Module for CareerPilot AI (₹99/mo UPI & Bank Details)

export function renderProfileSubscription(state) {
  const user = state.user || {};
  const isPremium = user.tier === 'PREMIUM';

  const upiId = 'bsraj242-2@oksbi';
  const upiPayUrl = `upi://pay?pa=${upiId}&pn=CareerPilot%20AI&am=99&cu=INR&tn=CareerPilot%20AI%20Premium%20Subscription`;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Profile & Subscription Plan</h1>
        <p class="page-desc">Manage your account credentials, tier settings, and ₹99/mo subscription.</p>
      </div>
      <button id="export-json-btn" class="btn btn-secondary" onclick="window.location.href='/api/v1/user/export'">
        <i data-lucide="download"></i> Export Data Backup (.json)
      </button>
    </div>

    <div class="grid-2">
      <!-- Profile Card -->
      <div class="glass-card">
        <h3 class="card-title"><i data-lucide="user"></i> Account Details</h3>
        <div style="margin-top: 16px;">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-input" value="${user.name || 'Alex Chen'}">
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" value="${user.email || 'alex.chen@university.edu'}">
          </div>
          <div class="form-group">
            <label class="form-label">Target Role Title</label>
            <input type="text" class="form-input" value="${user.targetRole || 'Software Engineer'}">
          </div>
          <div class="form-group">
            <label class="form-label">Headline / Bio</label>
            <input type="text" class="form-input" value="${user.headline || 'Aspiring Full Stack Engineer | CS Graduate'}">
          </div>
          <button class="btn btn-primary" onclick="alert('Profile details saved!')" style="width: 100%; margin-top: 8px;">Save Profile Details</button>
        </div>
      </div>

      <!-- Subscription Tier & Payment Card -->
      <div class="glass-card">
        <h3 class="card-title"><i data-lucide="crown" style="color: var(--accent-amber);"></i> Subscription Tier</h3>
        
        <div style="margin-top: 16px; padding: 20px; border-radius: var(--radius-lg); background: ${isPremium ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.2))' : 'var(--bg-surface)'}; border: 1px solid ${isPremium ? 'var(--primary-glow)' : 'var(--border-color)'};">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <span class="nav-badge ${isPremium ? 'accent' : ''}">${isPremium ? 'PREMIUM TIER' : 'FREE PLAN'}</span>
              <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; margin-top: 8px;">
                ${isPremium ? '₹99 / month' : '₹0 / free'}
              </h2>
            </div>
            <div style="font-size: 2rem; color: ${isPremium ? 'var(--accent-amber)' : 'var(--text-dim)'}">
              <i data-lucide="${isPremium ? 'zap' : 'shield'}"></i>
            </div>
          </div>

          <div style="margin: 16px 0; font-size: 0.88rem; color: var(--text-muted);">
            <p>• Unlimited AI Resume Tailoring (1-Click ATS 95%)</p>
            <p>• Voice & Coding Technical Mock Interviews</p>
            <p>• Recruiter Outreach & Cold Email Generator</p>
            <p>• Personal Portfolio Builder & HTML Exporter</p>
          </div>

          <button id="toggle-sub-plan-btn" class="btn ${isPremium ? 'btn-outline' : 'btn-primary'}" style="width: 100%;">
            ${isPremium ? 'Switch to Free Tier' : 'Upgrade to Premium (₹99/mo)'}
          </button>
        </div>

        <!-- Official Payment Portal Card (Reflecting CareerPilot AI) -->
        <div style="margin-top: 20px; padding: 18px; border-radius: var(--radius-lg); background: rgba(99, 102, 241, 0.08); border: 1px solid var(--primary-glow);">
          <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.95rem; color: var(--primary);">
            <i data-lucide="credit-card"></i> Official Payment Portal — CareerPilot AI
          </div>
          
          <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem;">
            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--bg-surface); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <span style="color: var(--text-dim);">Merchant / Business Name</span>
              <strong style="color: var(--text-main);">CareerPilot AI</strong>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: var(--bg-surface); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <span style="color: var(--text-dim);">UPI ID (GPay / PhonePe / Paytm)</span>
              <strong style="color: var(--accent-emerald); letter-spacing: 0.5px;">${upiId}</strong>
            </div>

            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--bg-surface); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <span style="color: var(--text-dim);">Bank Name</span>
              <strong style="color: var(--text-main);">IndusInd Bank</strong>
            </div>

            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--bg-surface); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
              <span style="color: var(--text-dim);">Account Number</span>
              <strong style="color: var(--text-main);">159929425632</strong>
            </div>
          </div>

          <!-- Quick Action Buttons -->
          <div style="display: flex; gap: 10px; margin-top: 14px;">
            <a href="${upiPayUrl}" class="btn btn-primary btn-sm" style="flex: 1; text-align: center;">
              <i data-lucide="smartphone"></i> Pay ₹99 via UPI / GPay
            </a>
            <button class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${upiId}'); alert('UPI ID copied to clipboard!');">
              <i data-lucide="copy"></i> Copy UPI ID
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

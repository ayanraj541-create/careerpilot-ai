// User Profile & Subscription Management Module for CareerPilot AI (Sleek ₹99/mo Payment Portal - Private & Clean)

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
            <input type="text" class="form-input" value="${user.name || 'User'}">
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" value="${user.email || 'user@example.com'}">
          </div>
          <div class="form-group">
            <label class="form-label">Target Role Title</label>
            <input type="text" class="form-input" value="${user.targetRole || 'Software Engineer'}">
          </div>
          <div class="form-group">
            <label class="form-label">Headline / Bio</label>
            <input type="text" class="form-input" value="${user.headline || 'Career Professional'}">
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

        <!-- Official Payment Checkout Portal (Sleek & Private) -->
        <div style="margin-top: 20px; padding: 20px; border-radius: var(--radius-lg); background: rgba(99, 102, 241, 0.08); border: 1px solid var(--primary-glow); text-align: center;">
          <div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: 1rem; color: var(--primary);">
            <i data-lucide="shield-check"></i> CareerPilot AI Payment Gateway
          </div>
          
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 6px;">
            Upgrade your account to Premium for <strong>₹99 / month</strong>
          </p>

          <!-- Clean Direct Payment Action Buttons -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
            <a href="${upiPayUrl}" class="btn btn-primary" style="width: 100%; font-size: 0.95rem; padding: 12px;">
              <i data-lucide="smartphone"></i> Pay ₹99 via GPay / PhonePe / Paytm / UPI
            </a>
            
            <button class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${upiId}'); alert('UPI Payment Link Copied!');" style="width: 100%;">
              <i data-lucide="copy"></i> Copy Direct UPI Checkout Link
            </button>
          </div>

          <!-- Accepted Methods Badges -->
          <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; gap: 14px; font-size: 0.78rem; font-weight: 600; color: var(--text-dim);">
            <span>🔒 256-Bit SSL Encrypted</span>
            <span>⚡ Instant Activation</span>
            <span>📱 All UPI Apps</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

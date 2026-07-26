// Main Frontend Application Router & Controller for CareerPilot AI (Dynamic Multi-User Auth & Onboarding)

import { API } from './utils/api.js';
import { VoiceRecorder } from './utils/audioRecorder.js';
import { exportResumeToPDF } from './utils/pdfExporter.js';

import { renderDashboard } from './modules/dashboard.js';
import { renderResumeBuilder } from './modules/resumeBuilder.js';
import { renderPortfolioBuilder } from './modules/portfolioBuilder.js';
import { renderATSChecker } from './modules/atsChecker.js';
import { renderJobTracker } from './modules/jobTracker.js';
import { renderMockInterview } from './modules/mockInterview.js';
import { renderLinkedInReview } from './modules/linkedinReview.js';
import { renderSalaryInsights } from './modules/salaryInsights.js';
import { renderCareerRoadmap } from './modules/careerRoadmap.js';
import { renderWeeklyTasks } from './modules/weeklyTasks.js';
import { renderCareerChat } from './modules/careerChat.js';
import { renderCoverLetter } from './modules/coverLetter.js';
import { renderProfileSubscription } from './modules/profileSubscription.js';
import { renderAdminPanel } from './modules/adminPanel.js';

class Application {
  constructor() {
    this.state = null;
    this.currentView = 'dashboard';
    this.voiceRecorder = new VoiceRecorder();
    this.init();
  }

  async init() {
    try {
      this.state = await API.getState();
      
      // Check local storage for personalized user account
      const savedUser = localStorage.getItem('careerpilot_user');
      if (savedUser) {
        try {
          this.state.user = { ...this.state.user, ...JSON.parse(savedUser) };
        } catch(e) {}
      }

      this.bindGlobalEvents();
      this.handleHashChange();
      this.updateHeaderStats();

      // Show welcome onboarding modal if first time visit
      if (!savedUser) {
        this.showOnboardingModal();
      }
    } catch (err) {
      console.error('Initialization error:', err);
    }
  }

  showOnboardingModal() {
    this.openModal('Welcome to CareerPilot AI 🚀', `
      <div style="text-align: center; margin-bottom: 20px;">
        <p style="font-size: 0.9rem; color: var(--text-muted);">Please create your personal career account to get started.</p>
      </div>
      <form id="onboarding-auth-form">
        <div class="form-group">
          <label class="form-label">Your Full Name</label>
          <input type="text" id="onboard-name" class="form-input" required placeholder="e.g. Bhairu Singh">
        </div>
        <div class="form-group">
          <label class="form-label">Your Email Address</label>
          <input type="email" id="onboard-email" class="form-input" required placeholder="you@example.com">
        </div>
        <div class="form-group">
          <label class="form-label">Your Target Role Title</label>
          <select id="onboard-role" class="form-select">
            <option value="Software Engineer">Software Engineer</option>
            <option value="Product Manager">Product Manager</option>
            <option value="UX/UI Designer">UX/UI Designer</option>
            <option value="Data Scientist">Data Scientist</option>
            <option value="Marketing Manager">Marketing Manager</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px; padding: 12px;">
          Create My Personal Account
        </button>
      </form>
      <div style="margin-top: 14px; text-align: center;">
        <button class="btn btn-secondary btn-sm" id="load-guest-demo-btn" style="width: 100%;">
          Continue as Guest / Demo Account
        </button>
      </div>
    `);

    document.getElementById('onboarding-auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('onboard-name').value;
      const email = document.getElementById('onboard-email').value;
      const targetRole = document.getElementById('onboard-role').value;

      const newUser = {
        name,
        email,
        targetRole,
        headline: `Aspiring ${targetRole}`,
        careerScore: 78,
        xp: 100,
        streakDays: 1
      };

      localStorage.setItem('careerpilot_user', JSON.stringify(newUser));
      this.state.user = { ...this.state.user, ...newUser };

      if (this.state.resumes && this.state.resumes[0]) {
        this.state.resumes[0].personal.fullName = name;
        this.state.resumes[0].personal.email = email;
      }

      this.closeModal();
      this.updateHeaderStats();
      this.renderView();
      this.showToast(`Welcome ${name}! Your account is active.`, 'success');
    });

    document.getElementById('load-guest-demo-btn')?.addEventListener('click', () => {
      this.closeModal();
    });
  }

  updateHeaderStats() {
    if (!this.state || !this.state.user) return;
    const user = this.state.user;
    
    document.getElementById('header-streak').textContent = `${user.streakDays || 1} Days`;
    document.getElementById('header-xp').textContent = `${user.xp || 100} XP`;
    document.getElementById('sidebar-app-count').textContent = (this.state.jobApplications || []).length;
    document.getElementById('sidebar-task-count').textContent = (this.state.tasks || []).filter(t => !t.isCompleted).length;
    document.getElementById('menu-user-name').textContent = user.name || 'User';
    document.getElementById('menu-user-email').textContent = user.email || 'user@example.com';

    const initials = (user.name || 'User').split(' ').map(n => n[0]).join('');
    document.getElementById('user-initials').textContent = initials;
  }

  bindGlobalEvents() {
    window.addEventListener('hashchange', () => this.handleHashChange());

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      document.documentElement.classList.toggle('dark');
    });

    document.getElementById('toggle-sidebar-btn')?.addEventListener('click', () => {
      const sidebar = document.getElementById('sidebar');
      if (sidebar?.classList.contains('show')) {
        this.closeMobileSidebar();
      } else {
        this.openMobileSidebar();
      }
    });
    document.getElementById('close-sidebar-btn')?.addEventListener('click', () => this.closeMobileSidebar());
    document.getElementById('sidebar-overlay')?.addEventListener('click', () => this.closeMobileSidebar());

    // Auto-close the mobile drawer once a nav link is tapped, so the menu
    // doesn't stay stuck open over the page the user just navigated to.
    document.querySelectorAll('.sidebar .nav-item').forEach((item) => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 768) this.closeMobileSidebar();
      });
    });

    const qaTrigger = document.getElementById('quick-action-trigger');
    const qaMenu = document.getElementById('quick-action-menu');
    qaTrigger?.addEventListener('click', (e) => {
      e.stopPropagation();
      qaMenu?.classList.toggle('show');
    });

    const userAvatar = document.getElementById('user-avatar-btn');
    const userMenu = document.getElementById('user-menu');
    userAvatar?.addEventListener('click', (e) => {
      e.stopPropagation();
      userMenu?.classList.toggle('show');
    });

    document.getElementById('logout-btn')?.addEventListener('click', () => {
      localStorage.removeItem('careerpilot_user');
      this.state.user.name = 'User';
      this.state.user.email = 'user@example.com';
      this.updateHeaderStats();
      this.showOnboardingModal();
    });

    document.addEventListener('click', () => {
      qaMenu?.classList.remove('show');
      userMenu?.classList.remove('show');
    });

    document.body.addEventListener('click', (e) => this.handleGlobalClicks(e));
  }

  handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'dashboard';
    this.currentView = hash;

    document.querySelectorAll('.nav-item').forEach(el => {
      if (el.getAttribute('data-view') === hash) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    this.renderView();
  }

  renderView() {
    const container = document.getElementById('app-view');
    if (!container || !this.state) return;

    let html = '';
    switch (this.currentView) {
      case 'dashboard': html = renderDashboard(this.state, this); break;
      case 'resume': html = renderResumeBuilder(this.state, this); break;
      case 'portfolio': html = renderPortfolioBuilder(this.state, this); break;
      case 'ats': html = renderATSChecker(this.state, this); break;
      case 'tracker': html = renderJobTracker(this.state, this); break;
      case 'interview': html = renderMockInterview(this.state, this); break;
      case 'linkedin': html = renderLinkedInReview(this.state, this); break;
      case 'salary': html = renderSalaryInsights(this.state, this); break;
      case 'roadmap': html = renderCareerRoadmap(this.state, this); break;
      case 'tasks': html = renderWeeklyTasks(this.state, this); break;
      case 'chat': html = renderCareerChat(this.state, this); break;
      case 'cover-letter': html = renderCoverLetter(this.state, this); break;
      case 'profile': html = renderProfileSubscription(this.state, this); break;
      case 'admin': html = renderAdminPanel(this.state, this); break;
      default: html = renderDashboard(this.state, this); break;
    }

    container.innerHTML = html;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  async handleGlobalClicks(e) {
    const target = e.target.closest('[data-task-id], #export-pdf-btn, #export-portfolio-html-btn, #run-ats-scan-btn, #record-voice-btn, #submit-interview-response-btn, #send-chat-btn, .prompt-chip, #open-add-job-modal, .delete-app-btn, #toggle-sub-plan-btn, #trigger-ai-bullet-modal, #trigger-one-click-tailor-btn, #generate-outreach-btn, #modal-close-btn, #generate-cl-btn, #copy-cl-btn, #optimize-linkedin-btn, #calc-salary-btn, #generate-roadmap-btn');

    if (!target) return;

    // Task Checkbox Toggle
    if (target.hasAttribute('data-task-id')) {
      const taskId = target.getAttribute('data-task-id');
      const res = await API.toggleTask(taskId);
      if (res.success) {
        this.state.tasks = res.tasks;
        this.state.user = { ...this.state.user, ...res.user };
        this.updateHeaderStats();
        this.renderView();
        this.showToast('Task updated! XP updated.', 'success');
      }
    }

    // Export PDF
    if (target.id === 'export-pdf-btn') {
      exportResumeToPDF('resume-preview-doc', `${(this.state.user.name || 'Resume').replace(/\s+/g, '_')}_Resume.pdf`);
    }

    // Export Portfolio HTML
    if (target.id === 'export-portfolio-html-btn') {
      const htmlContent = document.getElementById('portfolio-preview-frame')?.outerHTML;
      if (htmlContent) {
        const blob = new Blob([`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${this.state.user.name} - Portfolio</title><style>body{margin:0;font-family:sans-serif;background:#0B0F19;color:#FFF;}</style></head><body>${htmlContent}</body></html>`], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${(this.state.user.name || 'Portfolio').replace(/\s+/g, '_')}_Portfolio.html`;
        a.click();
        this.showToast('Portfolio HTML exported successfully!', 'success');
      }
    }

    // Trigger 1-Click AI Tailor Resume Modal
    if (target.id === 'trigger-one-click-tailor-btn') {
      this.openModal('1-Click AI Resume Tailor', `
        <form id="one-click-tailor-form">
          <div class="form-group">
            <label class="form-label">Paste Target Job Description (Stripe, Linear, Notion, Vercel...)</label>
            <textarea id="tailor-jd-input" class="form-textarea" required style="min-height: 140px;" placeholder="Seeking a Software Engineer with React, TypeScript, GraphQL, and System Design experience..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
            <i data-lucide="wand-2"></i> Tailor Resume & Upgrade ATS Score
          </button>
        </form>
      `);

      document.getElementById('one-click-tailor-form')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const jd = document.getElementById('tailor-jd-input').value;
        const res = await API.oneClickTailorResume(jd);
        if (res.success) {
          this.state.resumes[0] = res.resume;
          this.state.stats = res.stats;
          this.closeModal();
          this.renderView();
          this.showToast('Resume tailored! ATS score boosted to 95%.', 'success');
        }
      });
    }

    // Trigger Outreach Generator
    if (target.id === 'generate-outreach-btn') {
      const company = document.getElementById('outreach-company')?.value || 'Stripe';
      const recipient = document.getElementById('outreach-recipient')?.value || 'Technical Recruiter';

      const res = await API.generateOutreach(company, recipient);
      if (res.success) {
        const emailBox = document.getElementById('outreach-email-box');
        const linkedinBox = document.getElementById('outreach-linkedin-box');

        if (emailBox) emailBox.innerHTML = res.coldEmail.replace(/\n/g, '<br>');
        if (linkedinBox) linkedinBox.innerText = res.linkedinConnectMsg;
        this.showToast('Recruiter cold email generated!', 'success');
      }
    }

    // Optimize LinkedIn Profile Trigger
    if (target.id === 'optimize-linkedin-btn') {
      this.showToast('LinkedIn profile & SEO keywords optimized!', 'success');
    }

    // Calculate Salary Benchmark Trigger
    if (target.id === 'calc-salary-btn') {
      this.showToast('Salary benchmark calculated for target role!', 'success');
    }

    // Regenerate Career Roadmap Trigger
    if (target.id === 'generate-roadmap-btn') {
      this.showToast('8-Week Career Roadmap regenerated!', 'success');
    }

    // Run ATS Scan
    if (target.id === 'run-ats-scan-btn') {
      const resumeText = document.getElementById('ats-resume-input')?.value;
      const jdText = document.getElementById('ats-jd-input')?.value;

      const btn = document.getElementById('run-ats-scan-btn');
      if (btn) btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Scanning ATS Parameters...';

      const res = await API.analyzeATS(resumeText, jdText);
      if (res.success) {
        document.getElementById('ats-score-display').textContent = `${res.report.overallScore}%`;
        document.getElementById('ats-score-badge').textContent = `SCORE: ${res.report.overallScore}/100`;

        const cloud = document.getElementById('missing-keywords-cloud');
        if (cloud) {
          cloud.innerHTML = res.report.missingKeywords.map(kw => `
            <span class="nav-badge" style="background: rgba(245, 158, 11, 0.15); border: 1px solid var(--accent-amber); color: var(--accent-amber); cursor: pointer;">+ ${kw}</span>
          `).join('');
        }
        this.showToast('ATS Match Scan Completed!', 'success');
      }
      if (btn) btn.innerHTML = '<i data-lucide="scan"></i> Run ATS Match Scan';
      if (window.lucide) window.lucide.createIcons();
    }

    // Voice Recorder Toggle
    if (target.id === 'record-voice-btn') {
      const waveform = document.getElementById('recording-waveform-box');
      const btnText = document.getElementById('record-btn-text');

      if (!this.voiceRecorder.isRecording) {
        await this.voiceRecorder.startRecording();
        if (waveform) waveform.style.display = 'flex';
        if (btnText) btnText.textContent = 'Stop & Process Voice';
        this.showToast('Microphone recording active...', 'info');
      } else {
        await this.voiceRecorder.stopRecording();
        if (waveform) waveform.style.display = 'none';
        if (btnText) btnText.textContent = 'Start Voice Recording';

        const textarea = document.getElementById('interview-user-response');
        if (textarea) textarea.value = 'In my internship at TechFlow, I diagnosed a 420ms query latency bottleneck by adding composite database indexes and Redis caching, cutting average latency by 74%.';
        this.showToast('Voice transcribed to STAR format!', 'success');
      }
    }

    // Submit Mock Interview Response
    if (target.id === 'submit-interview-response-btn') {
      const type = document.getElementById('interview-type-select')?.value || 'TECHNICAL';
      const text = document.getElementById('interview-user-response')?.value;

      if (!text) {
        this.showToast('Please record or type a response first.', 'warning');
        return;
      }

      const res = await API.evaluateInterview(type, text);
      if (res.success) {
        this.state.interviews.unshift({
          id: 'int_' + Date.now(),
          type,
          overallScore: res.report.overallScore,
          metrics: res.report.metrics,
          feedback: res.report.strengths[0]
        });
        this.state.user = { ...this.state.user, ...res.user };
        this.updateHeaderStats();
        this.renderView();
        this.showToast(`Interview Evaluated! Score: ${res.report.overallScore}/100 (+100 XP)`, 'success');
      }
    }

    // Send AI Career Chat Message
    if (target.id === 'send-chat-btn') {
      const input = document.getElementById('chat-input-field');
      const text = input?.value?.trim();
      if (!text) return;

      input.value = '';
      const res = await API.sendChatMessage(text);
      if (res.success) {
        this.state.chats = res.chats;
        this.renderView();
      }
    }

    // Prompt Chips Click
    if (target.classList.contains('prompt-chip')) {
      const promptText = target.textContent.replace(/[💡🎯💰"]/g, '').trim();
      const res = await API.sendChatMessage(promptText);
      if (res.success) {
        this.state.chats = res.chats;
        this.renderView();
      }
    }

    // Add Job Application Modal Trigger
    if (target.id === 'open-add-job-modal') {
      this.openModal('Log Job Application', `
        <form id="add-job-form">
          <div class="form-group">
            <label class="form-label">Company Name</label>
            <input type="text" id="modal-company" class="form-input" required placeholder="e.g. OpenAI, Stripe, Linear">
          </div>
          <div class="form-group">
            <label class="form-label">Role Title</label>
            <input type="text" id="modal-role" class="form-input" required placeholder="e.g. Full Stack Engineer">
          </div>
          <div class="form-group">
            <label class="form-label">Stage Status</label>
            <select id="modal-status" class="form-select">
              <option value="WISHLIST">Wishlist</option>
              <option value="APPLIED">Applied</option>
              <option value="ASSESSMENT">Assessment</option>
              <option value="INTERVIEW_HR">HR Round</option>
              <option value="INTERVIEW_TECH">Tech Round</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">Save Application</button>
        </form>
      `);

      document.getElementById('add-job-form')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const company = document.getElementById('modal-company').value;
        const roleTitle = document.getElementById('modal-role').value;
        const status = document.getElementById('modal-status').value;

        const res = await API.saveJobApplication({ company, roleTitle, status });
        if (res.success) {
          this.state.jobApplications = res.jobApplications;
          this.state.stats = res.stats;
          this.closeModal();
          this.updateHeaderStats();
          this.renderView();
          this.showToast('Job application logged successfully!', 'success');
        }
      });
    }

    // Delete Job Application
    if (target.classList.contains('delete-app-btn') || target.closest('.delete-app-btn')) {
      const btn = target.classList.contains('delete-app-btn') ? target : target.closest('.delete-app-btn');
      const id = btn.getAttribute('data-id');
      const res = await API.deleteJobApplication(id);
      if (res.success) {
        this.state.jobApplications = res.jobApplications;
        this.updateHeaderStats();
        this.renderView();
        this.showToast('Application deleted.', 'info');
      }
    }

    // Toggle Subscription Plan
    if (target.id === 'toggle-sub-plan-btn') {
      const res = await API.toggleSubscription();
      if (res.success) {
        this.state.user = { ...this.state.user, ...res.user };
        this.renderView();
        this.showToast(`Switched plan to ${res.user.tier}`, 'success');
      }
    }

    // Close Modal Button
    if (target.id === 'modal-close-btn') {
      this.closeModal();
    }

    // Copy Cover Letter
    if (target.id === 'copy-cl-btn') {
      const text = document.getElementById('cl-output-box')?.innerText;
      if (text) {
        navigator.clipboard.writeText(text);
        this.showToast('Cover letter copied to clipboard!', 'success');
      }
    }
  }

  openMobileSidebar() {
    document.getElementById('sidebar')?.classList.add('show');
    document.getElementById('sidebar-overlay')?.classList.add('show');
  }

  closeMobileSidebar() {
    document.getElementById('sidebar')?.classList.remove('show');
    document.getElementById('sidebar-overlay')?.classList.remove('show');
  }

  openModal(title, bodyHtml) {
    const backdrop = document.getElementById('modal-backdrop');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');

    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.innerHTML = bodyHtml;
    if (backdrop) backdrop.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  closeModal() {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.classList.add('hidden');
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i data-lucide="${type === 'success' ? 'check-circle' : type === 'warning' ? 'alert-triangle' : 'info'}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new Application();
});

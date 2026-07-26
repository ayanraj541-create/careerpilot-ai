// API Fetch Helper for CareerPilot AI REST Endpoints

export const API = {
  async getState() {
    const res = await fetch('/api/v1/state');
    return await res.json();
  },

  async generateBullet(text, role) {
    const res = await fetch('/api/v1/resumes/ai-bullet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, role })
    });
    return await res.json();
  },

  async oneClickTailorResume(jobDescription) {
    const res = await fetch('/api/v1/resumes/one-click-tailor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDescription })
    });
    return await res.json();
  },

  async analyzeATS(resumeText, jobDescription) {
    const res = await fetch('/api/v1/ats/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobDescription })
    });
    return await res.json();
  },

  async generateOutreach(company, recipientRole) {
    const res = await fetch('/api/v1/outreach/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company, recipientRole })
    });
    return await res.json();
  },

  async evaluateCode(problem, code) {
    const res = await fetch('/api/v1/interviews/evaluate-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problem, code })
    });
    return await res.json();
  },

  async saveJobApplication(appData) {
    const res = await fetch('/api/v1/job-tracker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appData)
    });
    return await res.json();
  },

  async deleteJobApplication(id) {
    const res = await fetch(`/api/v1/job-tracker/${id}`, {
      method: 'DELETE'
    });
    return await res.json();
  },

  async evaluateInterview(type, userResponse) {
    const res = await fetch('/api/v1/interviews/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, userResponse })
    });
    return await res.json();
  },

  async sendChatMessage(message) {
    const res = await fetch('/api/v1/chat/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    return await res.json();
  },

  async toggleTask(id) {
    const res = await fetch('/api/v1/tasks/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    return await res.json();
  },

  async toggleSubscription() {
    const res = await fetch('/api/v1/subscription/toggle', {
      method: 'POST'
    });
    return await res.json();
  }
};

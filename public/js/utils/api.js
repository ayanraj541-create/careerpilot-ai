// API Utility module for CareerPilot AI REST Endpoints

const BASE_URL = '/api/v1';

export const API = {
  async login(email, password) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  async signup(name, email, password, targetRole) {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, targetRole })
    });
    return res.json();
  },

  async getState() {
    const res = await fetch(`${BASE_URL}/state`);
    return res.json();
  },

  async generateAIBullets(text, role) {
    const res = await fetch(`${BASE_URL}/resumes/ai-bullet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, role })
    });
    return res.json();
  },

  async oneClickTailorResume(jobDescription) {
    const res = await fetch(`${BASE_URL}/resumes/one-click-tailor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDescription })
    });
    return res.json();
  },

  async analyzeATS(resumeText, jobDescription) {
    const res = await fetch(`${BASE_URL}/ats/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobDescription })
    });
    return res.json();
  },

  async evaluateCode(problem, code, language = 'javascript') {
    const res = await fetch(`${BASE_URL}/interviews/evaluate-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problem, code, language })
    });
    return res.json();
  },

  async generateOutreach(company, recipientRole) {
    const res = await fetch(`${BASE_URL}/outreach/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company, recipientRole })
    });
    return res.json();
  },

  async saveJobApplication(appData) {
    const res = await fetch(`${BASE_URL}/job-tracker`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appData)
    });
    return res.json();
  },

  async deleteJobApplication(id) {
    const res = await fetch(`${BASE_URL}/job-tracker/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  async evaluateInterview(type, userResponse) {
    const res = await fetch(`${BASE_URL}/interviews/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, userResponse })
    });
    return res.json();
  },

  async sendChatMessage(message) {
    const res = await fetch(`${BASE_URL}/chat/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    return res.json();
  },

  async toggleTask(id) {
    const res = await fetch(`${BASE_URL}/tasks/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    return res.json();
  },

  async toggleSubscription() {
    const res = await fetch(`${BASE_URL}/subscription/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    return res.json();
  }
};

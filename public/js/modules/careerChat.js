// Module 9: AI Career Chat Assistant

export function renderCareerChat(state, app) {
  const chats = state.chats || [];

  return `
    <div class="career-chat-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Career Co-pilot</h1>
          <p class="page-desc">24/7 AI career mentor for resume tailoring, interview prep, salary negotiation, and career strategy.</p>
        </div>
      </div>

      <!-- Quick Prompt Suggestion Chips -->
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
        <button class="nav-badge prompt-chip" style="cursor: pointer; padding: 6px 12px; font-size: 0.8rem; background: var(--bg-surface-elevated); border: 1px solid var(--border-color); color: var(--text-main);">
          💡 "Review my resume bullet points for STAR format"
        </button>
        <button class="nav-badge prompt-chip" style="cursor: pointer; padding: 6px 12px; font-size: 0.8rem; background: var(--bg-surface-elevated); border: 1px solid var(--border-color); color: var(--text-main);">
          🎯 "How do I answer 'Tell me about yourself'?"
        </button>
        <button class="nav-badge prompt-chip" style="cursor: pointer; padding: 6px 12px; font-size: 0.8rem; background: var(--bg-surface-elevated); border: 1px solid var(--border-color); color: var(--text-main);">
          💰 "What is the negotiation script for a $145k offer?"
        </button>
      </div>

      <!-- Main Chat Container -->
      <div class="chat-container">
        <div class="chat-messages" id="chat-messages-list">
          ${chats.map(c => `
            <div class="chat-bubble ${c.sender}">
              <div style="font-size: 0.72rem; font-weight: 700; color: ${c.sender === 'ai' ? 'var(--primary)' : 'rgba(255,255,255,0.7)'}; margin-bottom: 2px;">
                ${c.sender === 'ai' ? 'CareerPilot AI' : 'You'} • ${c.timestamp}
              </div>
              <div>${c.text.replace(/\n/g, '<br>')}</div>
            </div>
          `).join('')}
        </div>

        <div class="chat-input-bar">
          <input type="text" id="chat-input-field" class="form-input" placeholder="Ask AI anything about your job search, interview, or resume..." style="flex: 1;">
          <button id="send-chat-btn" class="btn btn-primary"><i data-lucide="send"></i> Send</button>
        </div>
      </div>
    </div>
  `;
}

// Module 4: AI Mock Interview & Coding Sandbox Studio (Enhanced)

export function renderMockInterview(state, app) {
  const latestEval = state.interviews[0] || null;

  return `
    <div class="mock-interview-view">
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Mock Interview & Technical Coding Studio</h1>
          <p class="page-desc">Practice voice behavioral STAR answers or solve live coding challenges with AI complexity analysis & test execution.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 24px;">
        <!-- Left: Practice Room / Code Editor -->
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="video" style="color: var(--primary);"></i> Live Studio Room</h3>
            <div style="display: flex; gap: 8px;">
              <select id="interview-type-select" class="form-select" style="width: auto;">
                <option value="TECHNICAL">Technical Round</option>
                <option value="CODING">Coding Challenge (LeetCode)</option>
                <option value="BEHAVIORAL">Behavioral (STAR)</option>
                <option value="HR">HR & Cultural Fit</option>
              </select>
            </div>
          </div>

          <!-- AI Interviewer Question / Coding Problem Header -->
          <div style="padding: 16px; border-radius: var(--radius-md); background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1)); border: 1px solid var(--primary-glow); margin-bottom: 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div style="width: 32px; height: 32px; border-radius: var(--radius-full); background: var(--primary); color: #FFF; display: flex; align-items: center; justify-content: center;">
                  <i data-lucide="bot"></i>
                </div>
                <strong style="font-size: 0.9rem;">AI Interviewer • Alex Co-pilot</strong>
              </div>
              <span class="nav-badge accent" id="problem-difficulty-badge">DIFFICULTY: EASY / MED</span>
            </div>
            
            <div style="font-size: 0.95rem; font-weight: 600; line-height: 1.5; color: var(--text-main);" id="ai-question-box">
              "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Optimize your solution for linear O(N) time complexity."
            </div>
          </div>

          <!-- Live Code Editor / Response Input -->
          <div class="form-group">
            <label class="form-label" style="display: flex; justify-content: space-between;">
              <span>Your Response / Solution Code</span>
              <span style="color: var(--accent-cyan); font-size: 0.78rem;">JavaScript / TypeScript / Python</span>
            </label>
            <textarea id="interview-user-response" class="form-textarea" style="min-height: 160px; font-family: monospace; font-size: 0.88rem; background: #0D1117; color: #E6EDE3;" placeholder="function twoSum(nums, target) {&#10;  const map = new Map();&#10;  for (let i = 0; i < nums.length; i++) {&#10;    const comp = target - nums[i];&#10;    if (map.has(comp)) return [map.get(comp), i];&#10;    map.set(nums[i], i);&#10;  }&#10;}"></textarea>
          </div>

          <!-- Waveform Animation Box -->
          <div id="recording-waveform-box" class="waveform-visualizer" style="display: none;">
            <div class="wave-bar"></div>
            <div class="wave-bar"></div>
            <div class="wave-bar"></div>
            <div class="wave-bar"></div>
            <div class="wave-bar"></div>
          </div>

          <div style="display: flex; gap: 12px;">
            <button id="record-voice-btn" class="btn btn-secondary" style="flex: 1;">
              <i data-lucide="mic"></i> <span id="record-btn-text">Voice Response</span>
            </button>
            <button id="submit-interview-response-btn" class="btn btn-primary" style="flex: 1;">
              <i data-lucide="play"></i> Run Code & Evaluate
            </button>
          </div>
        </div>

        <!-- Right: Realtime Feedback & Score Card -->
        <div class="glass-card" id="interview-eval-report-card">
          <div class="card-header">
            <h3 class="card-title"><i data-lucide="award" style="color: var(--accent-emerald);"></i> AI Feedback & Complexity Report</h3>
            ${latestEval ? `<span class="nav-badge accent">SCORE: ${latestEval.overallScore}/100</span>` : ''}
          </div>

          ${latestEval ? `
            <div class="grid-2" style="gap: 12px; margin-bottom: 16px;">
              <div style="padding: 12px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-dim);">CONFIDENCE / PASS</div>
                <div style="font-size: 1.4rem; font-weight: 800; color: var(--primary);">${latestEval.metrics?.confidence || 92}%</div>
              </div>
              <div style="padding: 12px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-dim);">COMMUNICATION</div>
                <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-cyan);">${latestEval.metrics?.communication || 90}%</div>
              </div>
              <div style="padding: 12px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-dim);">TECH ACCURACY</div>
                <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-emerald);">${latestEval.metrics?.technicalAccuracy || 94}%</div>
              </div>
              <div style="padding: 12px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-color); text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-dim);">FILLER WORDS</div>
                <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-amber);">${latestEval.metrics?.fillerWordsCount || 2} detected</div>
              </div>
            </div>

            <div style="margin-bottom: 14px;">
              <div style="font-weight: 700; font-size: 0.85rem; margin-bottom: 4px; color: var(--accent-emerald);">Key Strengths & Solution Analysis:</div>
              <p style="font-size: 0.82rem; color: var(--text-muted);">${latestEval.feedback}</p>
            </div>
          ` : `
            <div style="text-align: center; color: var(--text-dim); padding: 40px;">
              <i data-lucide="cpu" style="width: 48px; height: 48px; margin-bottom: 12px;"></i>
              <p>Type your code or speak your answer to receive instant complexity feedback.</p>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

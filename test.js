// Automated Integration Test Suite for CareerPilot AI REST Endpoints

import http from 'node:http';

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';

async function request(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data || '{}') });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting CareerPilot AI Integration Test Suite...\n');
  let passed = 0;
  let total = 0;

  async function assert(name, fn) {
    total++;
    try {
      await fn();
      console.log(`  ✅ PASSED: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAILED: ${name} ->`, err.message);
    }
  }

  // Test 1: Fetch State
  await assert('GET /api/v1/state returns user profile & stats', async () => {
    const res = await request('/api/v1/state');
    if (res.status !== 200 || !res.data.user) throw new Error(`Expected 200 OK, got ${res.status}`);
  });

  // Test 2: AI Bullet Generator
  await assert('POST /api/v1/resumes/ai-bullet returns STAR bullets', async () => {
    const res = await request('/api/v1/resumes/ai-bullet', 'POST', { text: 'Fixed bugs in API', role: 'Software Engineer' });
    if (res.status !== 200 || !res.data.bullets || res.data.bullets.length === 0) throw new Error('Failed to generate bullets');
  });

  // Test 3: 1-Click AI Resume Tailor
  await assert('POST /api/v1/resumes/one-click-tailor boosts ATS score', async () => {
    const res = await request('/api/v1/resumes/one-click-tailor', 'POST', { jobDescription: 'React TypeScript Engineer' });
    if (res.status !== 200 || !res.data.resume) throw new Error('Failed to tailor resume');
  });

  // Test 4: ATS Scan
  await assert('POST /api/v1/ats/analyze evaluates keyword gaps', async () => {
    const res = await request('/api/v1/ats/analyze', 'POST', { resumeText: 'React TypeScript', jobDescription: 'React Node Docker' });
    if (res.status !== 200 || !res.data.report) throw new Error('Failed ATS scan');
  });

  // Test 5a: Career Pipeline features are blocked for a FREE user
  await assert('POST /api/v1/job-tracker is blocked for a FREE-tier user (paywall)', async () => {
    const res = await request('/api/v1/job-tracker', 'POST', { company: 'Test Co' });
    if (res.status !== 402 || res.data.error !== 'PREMIUM_REQUIRED') throw new Error(`Expected 402 PREMIUM_REQUIRED, got ${res.status}`);
  });

  // Test 5b: Unlock Premium for the remaining Career Pipeline tests
  await assert('POST /api/v1/subscription/toggle upgrades user to PREMIUM', async () => {
    const res = await request('/api/v1/subscription/toggle', 'POST');
    if (res.status !== 200 || res.data.user.tier !== 'PREMIUM') throw new Error('Failed to upgrade to PREMIUM');
  });

  // Test 5c: Technical Coding Evaluation (Mock Interview module, now PREMIUM-gated)
  await assert('POST /api/v1/interviews/evaluate-code analyzes complexity', async () => {
    const res = await request('/api/v1/interviews/evaluate-code', 'POST', { problem: 'Two Sum', code: 'function twoSum(nums, target) { const map = new Map(); }' });
    if (res.status !== 200 || !res.data.report) throw new Error('Failed code evaluation');
  });

  // Test 5d: Interview evaluation reflects the actual answer given (not random)
  await assert('POST /api/v1/interviews/evaluate scores a detailed answer higher than a weak one', async () => {
    const weak = await request('/api/v1/interviews/evaluate', 'POST', { type: 'BEHAVIORAL', answerText: 'um, like, I did stuff' });
    const strong = await request('/api/v1/interviews/evaluate', 'POST', { type: 'BEHAVIORAL', answerText: 'The situation was a slow API. The task was to fix latency. I built a caching layer. As a result I reduced latency by 45%.' });
    if (weak.status !== 200 || strong.status !== 200) throw new Error('Evaluation request failed');
    if (!(strong.data.report.overallScore > weak.data.report.overallScore)) throw new Error('Score did not reflect actual answer quality');
  });

  // Test 5e: Salary Insights returns a real, location-aware estimate
  await assert('POST /api/v1/salary/estimate returns role/location-based figures', async () => {
    const res = await request('/api/v1/salary/estimate', 'POST', { role: 'Software Engineer', location: 'San Francisco' });
    if (res.status !== 200 || !res.data.result || !res.data.result.median) throw new Error('Failed salary estimate');
  });

  // Test 5f: Career Roadmap returns a real, role-aware 8-week plan
  await assert('POST /api/v1/roadmap/generate returns an 8-week roadmap', async () => {
    const res = await request('/api/v1/roadmap/generate', 'POST', { targetRole: 'Software Engineer' });
    if (res.status !== 200 || !res.data.roadmap || res.data.roadmap.length !== 8) throw new Error('Failed roadmap generation');
  });

  // Test 5g: ATS check works WITHOUT a job description
  await assert('POST /api/v1/ats/analyze works with no job description', async () => {
    const res = await request('/api/v1/ats/analyze', 'POST', { resumeText: 'Responsible for fixing bugs on the team.' });
    if (res.status !== 200 || res.data.report.mode !== 'GENERAL') throw new Error('General ATS mode failed');
  });

  // Test 6: Recruiter Outreach Generator
  await assert('POST /api/v1/outreach/generate builds cold emails', async () => {
    const res = await request('/api/v1/outreach/generate', 'POST', { company: 'Stripe', recipientRole: 'Recruiter' });
    if (res.status !== 200 || !res.data.coldEmail) throw new Error('Failed outreach generation');
  });

  // Test 7: Data Backup Export
  await assert('GET /api/v1/user/export exports JSON backup', async () => {
    const res = await request('/api/v1/user/export');
    if (res.status !== 200 || !res.data.user) throw new Error('Failed data export');
  });

  console.log(`\n🎉 Test Suite Finished: ${passed}/${total} Tests Passed!`);
  if (passed !== total) process.exit(1);
}

runTests().catch(err => {
  console.error('Fatal Test Runner Error:', err);
  process.exit(1);
});

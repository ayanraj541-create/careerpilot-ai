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

  // Test 5: Technical Coding Evaluation
  await assert('POST /api/v1/interviews/evaluate-code analyzes complexity', async () => {
    const res = await request('/api/v1/interviews/evaluate-code', 'POST', { problem: 'Two Sum', code: 'function twoSum(nums, target) { const map = new Map(); }' });
    if (res.status !== 200 || !res.data.report) throw new Error('Failed code evaluation');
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

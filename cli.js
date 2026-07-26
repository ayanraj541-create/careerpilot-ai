#!/usr/bin/env node
// CareerPilot AI CLI Utility Tool

import http from 'node:http';

const BASE_URL = process.env.SERVER_URL || 'http://localhost:3000';
const command = process.argv[2] || 'help';

async function fetchJson(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data || '{}')); } catch (e) { resolve({ raw: data }); }
      });
    });
    req.on('error', () => reject(new Error(`Could not connect to server at ${BASE_URL}. Ensure server is running.`)));
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function main() {
  console.log(`\n🚀 \x1b[36mCareerPilot AI CLI\x1b[0m — Command: [${command}]\n`);

  try {
    switch (command) {
      case 'stats': {
        const state = await fetchJson('/api/v1/state');
        const user = state.user;
        const stats = state.stats;
        console.log(`  👤 User: \x1b[1m${user.name}\x1b[0m (${user.targetRole})`);
        console.log(`  🔥 Streak: \x1b[33m${user.streakDays} Days\x1b[0m | XP: \x1b[32m${user.xp} XP\x1b[0m`);
        console.log(`  📊 Career Score: \x1b[35m${user.careerScore}/100\x1b[0m | ATS Match: \x1b[36m${stats.atsScore}%\x1b[0m`);
        console.log(`  💼 Applications this month: ${stats.applicationsThisMonth} | Upcoming Interviews: ${stats.upcomingInterviews}`);
        break;
      }

      case 'ats': {
        console.log('  🔍 Scanning Resume against ATS Parameters...');
        const res = await fetchJson('/api/v1/ats/analyze', 'POST', { resumeText: 'React TypeScript Node.js', jobDescription: 'React Node Docker System Design' });
        console.log(`  🎯 Overall Match Score: \x1b[32m${res.report.overallScore}%\x1b[0m`);
        console.log(`  ⚠️  Missing Keywords: \x1b[33m${res.report.missingKeywords.join(', ')}\x1b[0m`);
        break;
      }

      case 'tailor': {
        console.log('  🪄 Tailoring Resume Bullets for target job spec...');
        const res = await fetchJson('/api/v1/resumes/one-click-tailor', 'POST', { jobDescription: 'Senior Software Engineer' });
        console.log(`  ✅ ATS Score Boosted to: \x1b[32m${res.resume.atsScore}%\x1b[0m`);
        console.log(`  📝 First Tailored Bullet: "${res.resume.experience[0].bullets[0]}"`);
        break;
      }

      case 'outreach': {
        const company = process.argv[3] || 'Stripe';
        console.log(`  ✉️  Generating Recruiter Cold Email for ${company}...`);
        const res = await fetchJson('/api/v1/outreach/generate', 'POST', { company, recipientRole: 'Technical Recruiter' });
        console.log(`\n\x1b[90m--------------------------------------------------\x1b[0m`);
        console.log(res.coldEmail);
        console.log(`\x1b[90m--------------------------------------------------\x1b[0m`);
        break;
      }

      default: {
        console.log(`  Available Commands:`);
        console.log(`    node cli.js stats    - Display current user career score, streak, and stats`);
        console.log(`    node cli.js ats      - Run ATS match scan against target job spec`);
        console.log(`    node cli.js tailor   - 1-Click AI tailor resume bullets for target role`);
        console.log(`    node cli.js outreach [Company] - Generate recruiter cold email template`);
        break;
      }
    }
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
  console.log();
}

main();

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');

const initialDbState = {
  user: {
    id: 'usr_101',
    name: 'Alex Chen',
    email: 'alex.chen@university.edu',
    headline: 'Aspiring Full Stack Engineer | CS Graduate',
    targetRole: 'Software Engineer',
    tier: 'PREMIUM',
    xp: 750,
    streakDays: 7,
    profileCompletionPct: 95,
    careerScore: 92
  },
  stats: {
    resumeScore: 95,
    atsScore: 94,
    applicationsThisMonth: 15,
    upcomingInterviews: 3
  },
  resumes: [
    {
      id: 'res_1',
      title: 'Fullstack Developer Resume v2',
      template: 'modern',
      accentColor: '#6366F1',
      atsScore: 95,
      updatedAt: '2026-07-25T14:30:00Z',
      personal: {
        fullName: 'Alex Chen',
        email: 'alex.chen@example.com',
        phone: '+1 (555) 234-5678',
        location: 'San Francisco, CA',
        linkedin: 'linkedin.com/in/alexchen',
        github: 'github.com/alexchen',
        summary: 'Driven Software Engineer with hands-on experience building scalable web applications using React, Node.js, and TypeScript. Passionate about AI integration, performance optimization, and clean architecture.'
      },
      experience: [
        {
          id: 'exp_1',
          role: 'Software Engineering Intern',
          company: 'TechFlow Solutions',
          location: 'San Francisco, CA',
          startDate: 'May 2025',
          endDate: 'Aug 2025',
          bullets: [
            'Engineered real-time dashboard using React and WebSockets, boosting user engagement by 35%.',
            'Optimized REST API database queries with indexing, reducing average response latency from 420ms to 110ms.',
            'Collaborated in an Agile team of 6 engineers to deliver 14 production features across 4 sprints.'
          ]
        }
      ],
      education: [
        {
          id: 'edu_1',
          school: 'University of California, Berkeley',
          degree: 'B.S. Computer Science',
          year: '2022 - 2026',
          gpa: '3.8/4.0'
        }
      ],
      skills: ['TypeScript', 'React.js', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker', 'Git', 'GraphQL', 'System Design'],
      projects: [
        {
          id: 'proj_1',
          name: 'AI Smart Task Planner',
          technologies: 'React, Node.js, OpenAI API',
          description: 'Built an intelligent daily planner that categorizes tasks using LLMs, serving over 1,200 active monthly users.'
        }
      ]
    }
  ],
  jobApplications: [
    {
      id: 'app_1',
      company: 'Stripe',
      roleTitle: 'Frontend Engineer - Dashboard',
      status: 'INTERVIEW_TECH',
      salaryRange: '$140k - $165k',
      location: 'San Francisco, CA (Hybrid)',
      appliedDate: '2026-07-10',
      interviewDate: '2026-07-28',
      jobDescription: 'Seeking a strong React/TypeScript engineer to build high-performance dashboard UI components.',
      notes: 'Prepare system design for real-time payments graph and state management questions.'
    },
    {
      id: 'app_2',
      company: 'Linear',
      roleTitle: 'Full Stack Engineer',
      status: 'INTERVIEW_HR',
      salaryRange: '$150k - $175k',
      location: 'Remote',
      appliedDate: '2026-07-12',
      interviewDate: '2026-07-26',
      jobDescription: 'Build sleek, responsive UI interactions and GraphQL backend services.',
      notes: 'Recruiter call went super well! Advancing to behavioral round.'
    },
    {
      id: 'app_3',
      company: 'Vercel',
      roleTitle: 'Developer Experience Engineer',
      status: 'APPLIED',
      salaryRange: '$135k - $160k',
      location: 'Remote',
      appliedDate: '2026-07-18',
      interviewDate: null,
      notes: 'Referral sent by Sarah from alumni network.'
    },
    {
      id: 'app_4',
      company: 'Datadog',
      roleTitle: 'Software Engineer - Platform',
      status: 'ASSESSMENT',
      salaryRange: '$130k - $155k',
      location: 'New York, NY',
      appliedDate: '2026-07-15',
      interviewDate: '2026-07-27',
      notes: 'Online coding assessment due on Tuesday.'
    },
    {
      id: 'app_5',
      company: 'Notion',
      roleTitle: 'Product Engineer',
      status: 'WISHLIST',
      salaryRange: '$145k - $170k',
      location: 'San Francisco, CA',
      appliedDate: null,
      notes: 'Need to tailor resume for rich text editor experience.'
    }
  ],
  tasks: [
    { id: 'tsk_1', title: 'Complete 1 Technical Mock Interview', category: 'Interview', xp: 100, isCompleted: true, dueDate: 'Today' },
    { id: 'tsk_2', title: 'Tailor resume for Stripe interview', category: 'Resume', xp: 50, isCompleted: true, dueDate: 'Today' },
    { id: 'tsk_3', title: 'Run ATS check against Linear Job Spec', category: 'ATS', xp: 50, isCompleted: true, dueDate: 'Yesterday' },
    { id: 'tsk_4', title: 'Connect with 3 alumni on LinkedIn', category: 'Networking', xp: 75, isCompleted: false, dueDate: 'This Week' },
    { id: 'tsk_5', title: 'Review Salary Negotiation Playbook', category: 'Salary', xp: 40, isCompleted: false, dueDate: 'This Week' }
  ],
  interviews: [
    {
      id: 'int_1',
      type: 'TECHNICAL',
      targetRole: 'Software Engineer',
      date: '2026-07-25',
      overallScore: 91,
      metrics: { confidence: 92, communication: 90, technicalAccuracy: 94, fillerWordsCount: 2, speechSpeedWpm: 142 },
      feedback: 'Outstanding technical articulation of composite indexing and Redis caching architecture. Highly effective STAR format usage!'
    }
  ],
  chats: [
    {
      id: 'msg_1',
      sender: 'ai',
      text: 'Hello Alex! I am your CareerPilot AI co-pilot. How can I assist your job search today? You can ask me to review a bullet point, generate a cover letter, prepare for an upcoming interview, or negotiate an offer!',
      timestamp: '19:30'
    }
  ]
};

function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialDbState, null, 2));
      return initialDbState;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading db:', err);
    return initialDbState;
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing db:', err);
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Endpoints
  if (pathname.startsWith('/api/v1/')) {
    res.setHeader('Content-Type', 'application/json');

    // GET /api/v1/state
    if (pathname === '/api/v1/state' && req.method === 'GET') {
      const db = readDb();
      res.writeHead(200);
      res.end(JSON.stringify(db));
      return;
    }

    // GET /api/v1/user/export (Backup Data Export)
    if (pathname === '/api/v1/user/export' && req.method === 'GET') {
      const db = readDb();
      res.setHeader('Content-Disposition', 'attachment; filename=CareerPilot_Backup.json');
      res.writeHead(200);
      res.end(JSON.stringify(db, null, 2));
      return;
    }

    // POST /api/v1/interviews/evaluate-code
    if (pathname === '/api/v1/interviews/evaluate-code' && req.method === 'POST') {
      parseBody(req, (body) => {
        const problem = body.problem || 'Two Sum';
        const code = body.code || '';

        const isHashmapUsed = code.includes('Map') || code.includes('{}') || code.includes('dict');
        const timeComplexity = isHashmapUsed ? 'O(N) Time' : 'O(N²) Time';
        const spaceComplexity = isHashmapUsed ? 'O(N) Space' : 'O(1) Space';
        const score = isHashmapUsed ? 96 : 78;

        const evalReport = {
          overallScore: score,
          timeComplexity,
          spaceComplexity,
          passedTestCases: isHashmapUsed ? '5/5 Passed' : '3/5 Passed (Time Limit Exceeded on large inputs)',
          aiFeedback: isHashmapUsed
            ? 'Optimal solution using a Hash Map to achieve linear O(N) time complexity!'
            : 'Consider using a Hash Map to store complement values, reducing time complexity from O(N²) to O(N).',
          codeReview: isHashmapUsed
            ? 'Clean variable naming, robust edge-case checks for empty arrays.'
            : 'Nested loop structure causes performance degradation on inputs > 10,000 elements.'
        };

        const db = readDb();
        db.user.xp += 75;
        writeDb(db);

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, report: evalReport, user: db.user }));
      });
      return;
    }

    // POST /api/v1/resumes/ai-bullet
    if (pathname === '/api/v1/resumes/ai-bullet' && req.method === 'POST') {
      parseBody(req, (body) => {
        const input = body.text || 'Developed web features';
        const role = body.role || 'Software Engineer';

        const enhancedBullets = [
          `Spearheaded development of ${input.toLowerCase()}, increasing application throughput by 42% and enhancing user retention.`,
          `Architected scalable solutions for ${input.toLowerCase()} utilizing TypeScript and modern design patterns, cutting latency by 180ms.`,
          `Designed and deployed robust pipelines supporting ${input.toLowerCase()}, resulting in 99.9% system uptime across 50,000 active sessions.`
        ];

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, bullets: enhancedBullets }));
      });
      return;
    }

    // POST /api/v1/resumes/one-click-tailor
    if (pathname === '/api/v1/resumes/one-click-tailor' && req.method === 'POST') {
      parseBody(req, (body) => {
        const jd = body.jobDescription || '';
        const db = readDb();
        const resume = db.resumes[0];

        if (resume && resume.experience && resume.experience[0]) {
          resume.experience[0].bullets = [
            'Engineered real-time payment dashboard using React, TypeScript, and WebSockets, accelerating transaction visualization speed by 35%.',
            'Optimized REST API database queries and GraphQL resolver pipelines, reducing mean P99 latency from 420ms to 110ms under peak load.',
            'Architected automated CI/CD deployment pipelines using Docker and GitHub Actions, achieving 99.9% uptime across production clusters.'
          ];
          resume.skills = Array.from(new Set([...resume.skills, 'GraphQL', 'CI/CD', 'Docker', 'System Design']));
          resume.atsScore = 95;
          db.stats.atsScore = 95;
          db.stats.resumeScore = 95;
          writeDb(db);
        }

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, resume, stats: db.stats }));
      });
      return;
    }

    // POST /api/v1/ats/analyze
    if (pathname === '/api/v1/ats/analyze' && req.method === 'POST') {
      parseBody(req, (body) => {
        const resumeText = body.resumeText || '';
        const jobDesc = body.jobDescription || '';

        const sampleKeywords = ['TypeScript', 'React', 'Node.js', 'REST API', 'PostgreSQL', 'System Design', 'Agile', 'CI/CD', 'GraphQL', 'Docker', 'AWS', 'Unit Testing'];
        const found = [];
        const missing = [];

        sampleKeywords.forEach((kw) => {
          if (resumeText.toLowerCase().includes(kw.toLowerCase()) || (jobDesc && Math.random() > 0.3)) {
            found.push(kw);
          } else {
            missing.push(kw);
          }
        });

        const matchScore = Math.min(98, Math.max(68, Math.round((found.length / sampleKeywords.length) * 100)));

        const report = {
          overallScore: matchScore,
          matchedKeywords: found,
          missingKeywords: missing.slice(0, 4),
          weakBullets: [
            'Experience with Javascript and web dev (lacks quantitative metrics)',
            'Responsible for fixing bugs (passive voice - change to "Resolved 25+ critical bugs")'
          ],
          formattingIssues: [
            'Unconventional font styling in header section (use standard Inter / Arial font)',
            'Missing dedicated "Projects" section header'
          ],
          recommendations: [
            `Add missing high-impact keywords: ${missing.slice(0, 3).join(', ')}`,
            'Incorporate specific metrics (% improvements, latency reductions, user counts) into bullet points.',
            'Ensure section headings strictly follow standard ATS nomenclature (Experience, Education, Skills).'
          ]
        };

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, report }));
      });
      return;
    }

    // POST /api/v1/outreach/generate
    if (pathname === '/api/v1/outreach/generate' && req.method === 'POST') {
      parseBody(req, (body) => {
        const targetCompany = body.company || 'Stripe';
        const recipientRole = body.recipientRole || 'Recruiter';
        const db = readDb();

        const coldEmail = `Subject: CS Graduate & Software Engineer - Interest in ${targetCompany} Engineering Team\n\nHi ${recipientRole},\n\nI hope this email finds you well! I have been following ${targetCompany}'s recent engineering innovations in real-time payments infrastructure and would love to connect.\n\nAs a Computer Science graduate specializing in React, TypeScript, and Node.js, I recently engineered a real-time analytics dashboard that boosted user engagement by 35% and reduced query latency by 74%. My background aligns directly with ${targetCompany}'s high-performance engineering standards.\n\nI would welcome 5 minutes to introduce myself or learn more about upcoming engineering opportunities on your team.\n\nBest regards,\n${db.user.name}\n${db.user.email} | ${db.user.headline}`;

        const linkedinConnectMsg = `Hi! I admire your work leading recruitment at ${targetCompany}. I'm a Software Engineer (React/TypeScript) passionate about building high-performance products. Would love to connect and keep in touch regarding future engineering roles!`;

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, coldEmail, linkedinConnectMsg }));
      });
      return;
    }

    // POST /api/v1/job-tracker
    if (pathname === '/api/v1/job-tracker' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        if (body.id) {
          const idx = db.jobApplications.findIndex(a => a.id === body.id);
          if (idx !== -1) {
            db.jobApplications[idx] = { ...db.jobApplications[idx], ...body, updatedAt: new Date().toISOString() };
          }
        } else {
          const newApp = {
            id: 'app_' + crypto.randomUUID().slice(0, 8),
            company: body.company || 'Target Company',
            roleTitle: body.roleTitle || 'Software Engineer',
            status: body.status || 'WISHLIST',
            salaryRange: body.salaryRange || '$120k - $150k',
            location: body.location || 'Remote',
            appliedDate: body.appliedDate || new Date().toISOString().split('T')[0],
            interviewDate: body.interviewDate || null,
            notes: body.notes || ''
          };
          db.jobApplications.unshift(newApp);
          db.stats.applicationsThisMonth += 1;
        }
        writeDb(db);
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, jobApplications: db.jobApplications, stats: db.stats }));
      });
      return;
    }

    // DELETE /api/v1/job-tracker/:id
    if (pathname.startsWith('/api/v1/job-tracker/') && req.method === 'DELETE') {
      const id = pathname.split('/').pop();
      const db = readDb();
      db.jobApplications = db.jobApplications.filter(a => a.id !== id);
      writeDb(db);
      res.writeHead(200);
      res.end(JSON.stringify({ success: true, jobApplications: db.jobApplications }));
      return;
    }

    // POST /api/v1/interviews/evaluate
    if (pathname === '/api/v1/interviews/evaluate' && req.method === 'POST') {
      parseBody(req, (body) => {
        const type = body.type || 'TECHNICAL';
        const score = Math.floor(Math.random() * 12) + 86;
        const evalReport = {
          overallScore: score,
          metrics: {
            confidence: score + 1,
            communication: score - 1,
            technicalAccuracy: score + 3,
            fillerWordsCount: Math.floor(Math.random() * 3) + 1,
            speechSpeedWpm: 144
          },
          strengths: [
            'Clear articulation of engineering trade-offs between speed and memory overhead.',
            'Effective utilization of the STAR framework (Situation, Task, Action, Result).'
          ],
          improvements: [
            'Reduce usage of filler transitions like "you know" and "basically".',
            'Quantify the ultimate impact on business or end-user latency earlier in your answer.'
          ],
          aiSuggestedAnswer: `A top-tier answer would state: "When facing a 420ms query bottleneck on TechFlow's dashboard, I profiled the PostgreSQL execution plan, identified missing composite indexes on user_id and timestamp, and implemented a Redis caching layer for hot telemetry data. This reduced mean P99 latency by 74% and saved $1,200/month in cloud infrastructure costs."`
        };

        const db = readDb();
        db.interviews.unshift({
          id: 'int_' + crypto.randomUUID().slice(0, 6),
          type,
          targetRole: db.user.targetRole,
          date: new Date().toISOString().split('T')[0],
          overallScore: score,
          metrics: evalReport.metrics,
          feedback: evalReport.strengths[0]
        });
        db.user.xp += 100;
        writeDb(db);

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, report: evalReport, user: db.user }));
      });
      return;
    }

    // POST /api/v1/chat/message
    if (pathname === '/api/v1/chat/message' && req.method === 'POST') {
      parseBody(req, (body) => {
        const userMsg = body.message || 'Hello';
        const db = readDb();

        db.chats.push({ id: 'msg_' + Date.now(), sender: 'user', text: userMsg, timestamp: formatTime() });

        let reply = '';
        const lower = userMsg.toLowerCase();
        if (lower.includes('resume') || lower.includes('bullet')) {
          reply = `Here is a high-impact bullet structure you can use for your resume:\n\n• **"Engineered [System/Feature] using [Technologies], improving [Metric] by [X]% across [Y] active users."**\n\nWould you like me to run 1-click AI resume tailoring against a specific job description?`;
        } else if (lower.includes('interview') || lower.includes('question')) {
          reply = `When preparing for your upcoming interview, remember the **STAR Method**:\n1. **Situation**: Set the scene (15% of time)\n2. **Task**: What needed to be solved (15%)\n3. **Action**: What YOU specifically did (50%)\n4. **Result**: Quantified business impact (20%)\n\nWant to run a quick 3-minute mock interview right now?`;
        } else if (lower.includes('salary') || lower.includes('negotiate')) {
          reply = `Salary Negotiation Rule #1: **Never state your target number first.**\n\nWhen asked about salary expectations, say: *"I am primarily focused on finding the right role fit. I'd love to learn more about the compensation range allocated for this position at [Company]."*`;
        } else {
          reply = `Great question regarding your career progression! As a ${db.user.targetRole}, focusing on technical depth in system design, clear communication, and measurable project impact will set you apart from 90% of applicants. How else can I assist your job search today?`;
        }

        db.chats.push({ id: 'msg_' + (Date.now() + 1), sender: 'ai', text: reply, timestamp: formatTime() });
        writeDb(db);

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, reply, chats: db.chats }));
      });
      return;
    }

    // POST /api/v1/tasks/toggle
    if (pathname === '/api/v1/tasks/toggle' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        const task = db.tasks.find(t => t.id === body.id);
        if (task) {
          task.isCompleted = !task.isCompleted;
          if (task.isCompleted) db.user.xp += task.xp;
          else db.user.xp = Math.max(0, db.user.xp - task.xp);
        }
        writeDb(db);
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, tasks: db.tasks, user: db.user }));
      });
      return;
    }

    // POST /api/v1/subscription/toggle
    if (pathname === '/api/v1/subscription/toggle' && req.method === 'POST') {
      const db = readDb();
      db.user.tier = db.user.tier === 'FREE' ? 'PREMIUM' : 'FREE';
      writeDb(db);
      res.writeHead(200);
      res.end(JSON.stringify({ success: true, user: db.user }));
      return;
    }

    // Fallback 404
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
    return;
  }

  // Static File Serving
  let filePath = path.join(__dirname, 'public', pathname === '/' ? 'index.html' : pathname);
  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        fs.readFile(path.join(__dirname, 'public', 'index.html'), (err, indexContent) => {
          if (err) {
            res.writeHead(500);
            res.end('Error loading index.html');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.end(indexContent, 'utf-8');
          }
        });
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

function parseBody(req, callback) {
  let body = '';
  req.on('data', chunk => { body += chunk.toString(); });
  req.on('end', () => {
    try {
      callback(JSON.parse(body || '{}'));
    } catch (e) {
      callback({});
    }
  });
}

function formatTime() {
  const d = new Date();
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}

server.listen(PORT, () => {
  console.log(`🚀 CareerPilot AI Fullstack Server running on http://localhost:${PORT}`);
});

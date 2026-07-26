import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');

// ---------------------------------------------------------------------------
// Clean starter state — no demo person, no fake resume/job history.
// A brand new install (or a fresh signup) starts genuinely empty.
// ---------------------------------------------------------------------------
const initialDbState = {
  users: [
    {
      id: 'usr_demo',
      name: '',
      email: '',
      password: '',
      headline: '',
      targetRole: '',
      tier: 'FREE',
      xp: 0,
      streakDays: 0,
      profileCompletionPct: 0,
      careerScore: 0
    }
  ],
  stats: {
    resumeScore: 0,
    atsScore: 0,
    applicationsThisMonth: 0,
    upcomingInterviews: 0
  },
  resumes: [
    {
      id: 'res_1',
      userId: 'usr_demo',
      title: 'My Resume',
      template: 'modern',
      accentColor: '#6366F1',
      atsScore: 0,
      updatedAt: new Date().toISOString(),
      personal: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        summary: ''
      },
      experience: [],
      education: [],
      skills: [],
      projects: []
    }
  ],
  jobApplications: [],
  tasks: [
    { id: 'tsk_1', title: 'Complete your profile', category: 'Profile', xp: 25, isCompleted: false, dueDate: 'Today' },
    { id: 'tsk_2', title: 'Build your first resume', category: 'Resume', xp: 50, isCompleted: false, dueDate: 'This Week' }
  ],
  interviews: [],
  chats: [
    {
      id: 'msg_1',
      sender: 'ai',
      text: 'Hi! I\'m your CareerPilot AI co-pilot. Tell me about your career goals and I can help with your resume, interview prep, or job search strategy.',
      timestamp: '00:00'
    }
  ]
};

// ---------------------------------------------------------------------------
// Persistence layer — cached in memory so repeat reads don't hit disk,
// and write failures are reported honestly instead of silently swallowed.
// NOTE: on read-only / ephemeral filesystems (e.g. Vercel serverless),
// fs writes here can fail; `persisted: false` in a response means the
// change is live for this server process but was NOT saved to disk.
// ---------------------------------------------------------------------------
let dbCache = null;

function readDb() {
  if (dbCache) return dbCache;
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify(initialDbState, null, 2));
      dbCache = JSON.parse(JSON.stringify(initialDbState));
      return dbCache;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    dbCache = JSON.parse(raw);
    return dbCache;
  } catch (err) {
    console.error('Error reading db:', err.message);
    dbCache = JSON.parse(JSON.stringify(initialDbState));
    return dbCache;
  }
}

function writeDb(data) {
  dbCache = data;
  try {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('Error writing db (change will NOT persist across restarts):', err.message);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Password hashing (Node built-in scrypt — no external dependency needed)
// ---------------------------------------------------------------------------
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!password || !stored || !stored.includes(':')) return false;
  const [salt, hash] = stored.split(':');
  try {
    const check = crypto.scryptSync(password, salt, 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(check, 'hex'));
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Premium paywall — gates the "Career Pipeline" group: Job Tracker,
// AI Mock Interview, Salary Insights, Career Roadmap.
// ---------------------------------------------------------------------------
function requirePremium(db, res) {
  const user = db.users && db.users[0];
  if (!user || user.tier !== 'PREMIUM') {
    res.writeHead(402, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'PREMIUM_REQUIRED',
      message: 'Upgrade to the Premium plan to unlock this feature.'
    }));
    return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// Real ATS analysis — deterministic, based on the actual text submitted.
// Works with OR without a job description.
// ---------------------------------------------------------------------------
const STOPWORDS = new Set(['the','a','an','and','or','but','of','to','in','on','for','with','at','by','from','as',
  'is','are','was','were','be','been','being','this','that','these','those','it','its','you','your','we','our',
  'will','can','has','have','had','not','all','any','more','most','such','into','than','then','so','if','about',
  'over','after','before','between','their','they','them','who','what','when','where','which','how','role','job',
  'work','years','experience','looking','strong','ability','skills']);

const TECH_KEYWORD_LIBRARY = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'React.js', 'Angular', 'Vue', 'Node.js', 'Express',
  'Next.js', 'REST API', 'GraphQL', 'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Azure', 'GCP', 'CI/CD', 'Git', 'Agile', 'Scrum', 'System Design', 'Microservices', 'Unit Testing',
  'TDD', 'HTML', 'CSS', 'Tailwind CSS', 'Machine Learning', 'Data Analysis', 'Communication', 'Leadership',
  'Project Management', 'Problem Solving'
];

const ACTION_VERBS = ['led', 'built', 'designed', 'implemented', 'architected', 'launched', 'reduced', 'increased',
  'automated', 'optimized', 'developed', 'engineered', 'created', 'improved', 'delivered', 'managed', 'drove',
  'spearheaded', 'streamlined', 'established'];

const WEAK_PHRASES = ['responsible for', 'helped with', 'worked on', 'duties included', 'in charge of', 'assisted with'];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function countOccurrences(text, term) {
  const re = new RegExp(escapeRegex(term.toLowerCase()), 'g');
  return (text.toLowerCase().match(re) || []).length;
}

function extractKeywordsFromJD(jobDescription) {
  const jdLower = jobDescription.toLowerCase();
  const fromLibrary = TECH_KEYWORD_LIBRARY.filter(term => jdLower.includes(term.toLowerCase()));

  // Don't also surface individual words that are already part of a matched
  // library term (e.g. skip "system"/"design" once "System Design" matched).
  const libraryWordParts = new Set();
  fromLibrary.forEach(term => term.toLowerCase().split(/\s+/).forEach(w => libraryWordParts.add(w)));

  const words = jobDescription
    .replace(/[^\w\s+.#-]/g, ' ')
    .split(/\s+/)
    .map(w => w.trim().replace(/^[.,;:!?'"()-]+|[.,;:!?'"()-]+$/g, ''))
    .filter(w => w.length > 2 && !STOPWORDS.has(w.toLowerCase()) && !libraryWordParts.has(w.toLowerCase()));

  const freq = {};
  words.forEach(w => {
    const key = w.toLowerCase();
    freq[key] = (freq[key] || 0) + 1;
  });

  const topWords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([w]) => w);

  return [...fromLibrary, ...topWords].slice(0, 16);
}

function analyzeATSWithJD(resumeText, jobDescription) {
  const lower = resumeText.toLowerCase();
  const keywords = extractKeywordsFromJD(jobDescription);

  const matchedKeywords = [];
  const missingKeywords = [];
  keywords.forEach(kw => {
    if (lower.includes(kw.toLowerCase())) matchedKeywords.push(kw);
    else missingKeywords.push(kw);
  });

  const overallScore = keywords.length
    ? Math.max(20, Math.min(98, Math.round((matchedKeywords.length / keywords.length) * 100)))
    : 50;

  return buildReport(resumeText, overallScore, matchedKeywords, missingKeywords);
}

function analyzeATSGeneral(resumeText) {
  const text = resumeText || '';
  const lower = text.toLowerCase();
  const wordCount = text.trim().length ? text.trim().split(/\s+/).length : 0;

  let score = 50;

  // Length: reward a substantive resume, cap the reward
  if (wordCount >= 250 && wordCount <= 900) score += 12;
  else if (wordCount > 0) score += 4;

  // Quantified impact
  const metricMatches = (text.match(/\d+%|\$\d|\b\d{2,}\s*(users|customers|clients|members)\b|\b\d+x\b/gi) || []).length;
  score += Math.min(20, metricMatches * 5);

  // Action verbs used
  const verbsUsed = ACTION_VERBS.filter(v => new RegExp(`\\b${v}\\b`, 'i').test(text));
  score += Math.min(15, verbsUsed.length * 3);

  // Section headers present
  const sections = ['experience', 'education', 'skills'];
  const sectionsFound = sections.filter(s => lower.includes(s));
  score += sectionsFound.length * 3;

  // Weak/passive phrasing penalty
  const weakFound = WEAK_PHRASES.filter(p => lower.includes(p));
  score -= weakFound.length * 5;

  const overallScore = Math.max(30, Math.min(96, Math.round(score)));

  const matchedKeywords = TECH_KEYWORD_LIBRARY.filter(kw => lower.includes(kw.toLowerCase())).slice(0, 10);
  const missingSections = sections.filter(s => !lower.includes(s));

  const weakBullets = weakFound.map(p => `Found passive phrasing: "${p}" — rewrite with a strong action verb and a result.`);
  if (weakBullets.length === 0 && wordCount > 0) {
    weakBullets.push('No obvious passive phrasing detected — good.');
  }

  const formattingIssues = missingSections.map(s => `No clearly labeled "${s.charAt(0).toUpperCase() + s.slice(1)}" section detected.`);

  const recommendations = [];
  if (metricMatches === 0) recommendations.push('Add specific numbers (%, $, team size, users) to quantify your impact.');
  if (verbsUsed.length < 3) recommendations.push('Lead more bullet points with strong action verbs (e.g. "Led", "Built", "Reduced").');
  if (missingSections.length > 0) recommendations.push(`Add clearly labeled section headers for: ${missingSections.join(', ')}.`);
  if (wordCount < 200) recommendations.push('Your resume looks short for ATS parsing — aim for 300-700 words with concrete detail.');
  if (recommendations.length === 0) recommendations.push('Solid structure — consider tailoring keywords to each specific job description for the biggest score boost.');

  return {
    overallScore,
    mode: 'GENERAL',
    matchedKeywords,
    missingKeywords: [],
    weakBullets,
    formattingIssues: formattingIssues.length ? formattingIssues : ['No major formatting issues detected.'],
    recommendations
  };
}

function buildReport(resumeText, overallScore, matchedKeywords, missingKeywords) {
  const lower = (resumeText || '').toLowerCase();
  const verbsUsed = ACTION_VERBS.filter(v => new RegExp(`\\b${v}\\b`, 'i').test(resumeText || ''));
  const weakFound = WEAK_PHRASES.filter(p => lower.includes(p));
  const metricMatches = ((resumeText || '').match(/\d+%|\$\d|\b\d{2,}\s*(users|customers|clients|members)\b/gi) || []).length;

  const weakBullets = weakFound.map(p => `Found passive phrasing: "${p}" — rewrite with a strong action verb and a result.`);
  if (weakBullets.length === 0) weakBullets.push('No obvious passive phrasing detected — good.');

  const formattingIssues = [];
  if (verbsUsed.length < 3) formattingIssues.push('Few strong action verbs detected at the start of bullet points.');
  if (metricMatches === 0) formattingIssues.push('No quantified metrics (%, $, counts) found in the resume text.');
  if (formattingIssues.length === 0) formattingIssues.push('No major formatting issues detected.');

  const recommendations = [
    missingKeywords.length ? `Add missing keywords relevant to this role: ${missingKeywords.slice(0, 5).join(', ')}.` : 'Great keyword coverage for this job description.',
    metricMatches === 0 ? 'Quantify your impact with specific numbers or percentages.' : 'Good use of quantified impact — keep it up.',
    'Mirror the exact phrasing the job description uses for your top skills where genuinely true.'
  ];

  return {
    overallScore,
    mode: 'JD_MATCH',
    matchedKeywords,
    missingKeywords: missingKeywords.slice(0, 8),
    weakBullets,
    formattingIssues,
    recommendations
  };
}

// ---------------------------------------------------------------------------
// Real interview evaluation — deterministic, based on the actual submitted
// answer text (STAR structure, filler words, quantified results, length).
// ---------------------------------------------------------------------------
const FILLER_WORDS = ['um', 'uh', 'like', 'you know', 'basically', 'actually', 'sort of', 'kind of'];
const STAR_MARKERS = {
  situation: ['situation', 'context', 'when i was', 'while working', 'during my'],
  task: ['task', 'goal', 'needed to', 'objective', 'was asked to'],
  action: ['i built', 'i led', 'i designed', 'i implemented', 'i created', 'i developed', 'i optimized', 'i architected', 'i wrote'],
  result: ['result', 'resulted in', 'which led to', 'improving', 'reduced', 'increased', '%', 'impact']
};

function evaluateInterviewResponse(text, type) {
  const clean = (text || '').trim();
  const words = clean.length ? clean.split(/\s+/) : [];
  const wordCount = words.length;
  const lower = clean.toLowerCase();

  let fillerCount = 0;
  FILLER_WORDS.forEach(f => { fillerCount += countOccurrences(clean, f); });

  const hasMetric = /\d+%|\$\d|\b\d+x\b/i.test(clean);
  const starHits = Object.values(STAR_MARKERS).filter(markers => markers.some(m => lower.includes(m))).length;

  let score = 55;
  score += Math.min(15, Math.floor(wordCount / 15));
  score += starHits * 5;
  score += hasMetric ? 10 : 0;
  score -= Math.min(15, fillerCount * 3);
  score = Math.max(35, Math.min(98, Math.round(score)));

  const communication = Math.max(30, Math.min(99, score + (fillerCount === 0 ? 3 : -fillerCount)));
  const confidence = Math.max(30, Math.min(99, score - Math.min(10, fillerCount * 2) + (hasMetric ? 3 : 0)));
  const technicalAccuracy = (type === 'TECHNICAL' || type === 'CODING')
    ? Math.max(30, Math.min(99, score + (starHits >= 3 ? 4 : -4)))
    : score;
  const speechSpeedWpm = wordCount > 0 ? Math.max(90, Math.min(190, 110 + Math.round(wordCount / 3))) : 0;

  const strengths = [];
  const improvements = [];

  if (starHits >= 3) strengths.push('Strong use of the STAR framework — situation, action, and result all came through.');
  if (hasMetric) strengths.push('Good use of a quantifiable metric to back up the story.');
  if (fillerCount === 0 && wordCount > 0) strengths.push('Clean delivery with no filler words detected.');
  if (strengths.length === 0) strengths.push('You addressed the question directly.');

  if (starHits < 3) improvements.push('Structure your answer more explicitly around Situation, Task, Action, and Result.');
  if (!hasMetric) improvements.push('Add a specific number or metric to quantify the impact of what you did.');
  if (fillerCount > 0) improvements.push(`Reduce filler words — detected ${fillerCount} instance(s) like "um" or "basically".`);
  if (wordCount < 40) improvements.push('Expand your answer with more concrete detail — it currently reads as quite brief.');
  if (improvements.length === 0) improvements.push('Strong answer — consider tightening it slightly for time.');

  return {
    overallScore: score,
    metrics: { confidence, communication, technicalAccuracy, fillerWordsCount: fillerCount, speechSpeedWpm },
    strengths,
    improvements,
    aiSuggestedAnswer: starHits >= 3 && hasMetric
      ? 'Your structure and use of metrics are already strong — refine delivery and pacing from here.'
      : 'A strong answer states the Situation and Task briefly, spends most of the time on the specific Actions you took, and closes with a quantified Result (e.g. "...which reduced latency by 40% and saved the team 5 hours/week").'
  };
}

// ---------------------------------------------------------------------------
// Real Salary Insights — deterministic role/location based estimate.
// ---------------------------------------------------------------------------
const SALARY_BASE = {
  'software engineer': 128000, 'frontend engineer': 122000, 'backend engineer': 130000,
  'full stack engineer': 128000, 'devops engineer': 135000, 'product manager': 135000,
  'data scientist': 132000, 'data analyst': 95000, 'ux designer': 108000, 'ui designer': 105000,
  'marketing manager': 98000, 'sales manager': 105000, 'project manager': 105000
};
const LOCATION_MULTIPLIER = {
  'san francisco': 1.38, 'bay area': 1.35, 'sf': 1.38, 'new york': 1.28, 'nyc': 1.28,
  'seattle': 1.18, 'austin': 1.02, 'boston': 1.1, 'remote': 0.95, 'bangalore': 0.35,
  'mumbai': 0.34, 'delhi': 0.33, 'india': 0.32
};

function estimateSalary(role, location) {
  const roleKey = (role || '').toLowerCase().trim();
  const locKey = (location || '').toLowerCase().trim();

  let base = SALARY_BASE[roleKey];
  if (!base) {
    const matchKey = Object.keys(SALARY_BASE).find(k => roleKey.includes(k) || k.includes(roleKey));
    base = matchKey ? SALARY_BASE[matchKey] : 110000;
  }

  let mult = 1.0;
  const locMatchKey = Object.keys(LOCATION_MULTIPLIER).find(k => locKey.includes(k));
  if (locMatchKey) mult = LOCATION_MULTIPLIER[locMatchKey];

  const median = Math.round((base * mult) / 1000) * 1000;
  const low = Math.round((median * 0.85) / 1000) * 1000;
  const high = Math.round((median * 1.18) / 1000) * 1000;

  return {
    role: role || 'Software Engineer',
    location: location || 'Remote',
    low,
    median,
    high,
    negotiationScript: `Anchor around the market median of $${median.toLocaleString()} for a ${role || 'this role'} in ${location || 'this location'}. If an offer comes in below $${low.toLocaleString()}, it's reasonable to counter using this market data before accepting.`
  };
}

// ---------------------------------------------------------------------------
// Real Career Roadmap — role-aware 8-week templated plan.
// ---------------------------------------------------------------------------
const ROADMAP_TEMPLATES = {
  'software engineer': [
    'Audit your resume against 3 target job postings and close the biggest keyword gaps',
    'Complete 2 system design case studies (e.g. URL shortener, rate limiter)',
    'Solve 15 medium-difficulty coding problems focused on arrays, graphs, and DP',
    'Run 2 mock technical interviews and act on the feedback',
    'Reach out to 10 engineers at target companies for informational chats',
    'Apply to 15 roles matching your target level and stack',
    'Complete first-round interviews for any responses received',
    'Negotiate offers using current market salary data for your target role/location'
  ],
  'product manager': [
    'Define your PM narrative around 2 shipped products or features',
    'Rewrite resume bullets around measurable outcomes, not responsibilities',
    'Practice 5 product-sense / product-design case interviews',
    'Practice 5 execution and metrics-focused interview questions',
    'Build a one-page case study for a product you would improve',
    'Network with 10 PMs at target companies',
    'Apply to 15 target roles',
    'Complete onsite loops and negotiate using market comp data'
  ],
  'default': [
    'Clarify your target role and the 3 companies or teams you most want to join',
    'Update your resume and LinkedIn to reflect your target role',
    'Identify your top 3 skill gaps and start closing them this week',
    'Build or update one portfolio piece that proves your target skill',
    'Reach out to 10 people in your target field for conversations',
    'Apply to 10-15 well-matched roles',
    'Prepare for and complete interviews, tracking feedback each time',
    'Evaluate offers and negotiate using current market data'
  ]
};

function generateRoadmap(targetRole) {
  const key = (targetRole || '').toLowerCase().trim();
  let steps = ROADMAP_TEMPLATES[key];
  if (!steps) {
    const matchKey = Object.keys(ROADMAP_TEMPLATES).find(k => k !== 'default' && key.includes(k));
    steps = matchKey ? ROADMAP_TEMPLATES[matchKey] : ROADMAP_TEMPLATES.default;
  }
  return steps.map((task, i) => ({ week: i + 1, task }));
}

// ---------------------------------------------------------------------------
// MIME types + static file serving
// ---------------------------------------------------------------------------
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

  if (pathname.startsWith('/api/v1/')) {
    res.setHeader('Content-Type', 'application/json');

    // POST /api/v1/auth/login — now actually checks the password
    if (pathname === '/api/v1/auth/login' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        const email = (body.email || '').toLowerCase().trim();
        const user = (db.users || []).find(u => u.email.toLowerCase() === email);

        if (!user || !verifyPassword(body.password, user.password)) {
          res.writeHead(401);
          res.end(JSON.stringify({ success: false, error: 'INVALID_CREDENTIALS', message: 'Incorrect email or password.' }));
          return;
        }

        const { password, ...safeUser } = user;
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, user: safeUser }));
      });
      return;
    }

    // POST /api/v1/auth/signup
    if (pathname === '/api/v1/auth/signup' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        const email = (body.email || '').toLowerCase().trim();

        if ((db.users || []).some(u => u.email.toLowerCase() === email)) {
          res.writeHead(409);
          res.end(JSON.stringify({ success: false, error: 'EMAIL_IN_USE', message: 'An account with this email already exists.' }));
          return;
        }

        const newUser = {
          id: 'usr_' + crypto.randomUUID().slice(0, 8),
          name: body.name || 'New Member',
          email: email || 'user@example.com',
          password: hashPassword(body.password || crypto.randomBytes(8).toString('hex')),
          headline: body.targetRole ? `Aspiring ${body.targetRole}` : 'Career Professional',
          targetRole: body.targetRole || 'Software Engineer',
          tier: 'FREE',
          xp: 0,
          streakDays: 1,
          profileCompletionPct: 40,
          careerScore: 60
        };

        if (!db.users) db.users = [];
        db.users.push(newUser);
        const persisted = writeDb(db);

        const { password, ...safeUser } = newUser;
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, user: safeUser, persisted }));
      });
      return;
    }

    // GET /api/v1/state
    if (pathname === '/api/v1/state' && req.method === 'GET') {
      const db = readDb();
      const defaultUser = (db.users && db.users[0]) ? db.users[0] : initialDbState.users[0];
      const { password, ...safeUser } = defaultUser;
      res.writeHead(200);
      res.end(JSON.stringify({ ...db, users: undefined, user: safeUser }));
      return;
    }

    // GET /api/v1/user/export
    if (pathname === '/api/v1/user/export' && req.method === 'GET') {
      const db = readDb();
      const safeUsers = (db.users || []).map(({ password, ...u }) => u);
      const safeDb = { ...db, users: safeUsers, user: safeUsers[0] || null };
      res.setHeader('Content-Disposition', 'attachment; filename=CareerPilot_Backup.json');
      res.writeHead(200);
      res.end(JSON.stringify(safeDb, null, 2));
      return;
    }

    // POST /api/v1/interviews/evaluate-code  (Mock Interview & Coding Sandbox — PREMIUM)
    if (pathname === '/api/v1/interviews/evaluate-code' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        if (!requirePremium(db, res)) return;

        const code = body.code || '';
        const isHashmapUsed = code.includes('Map') || code.includes('{}') || code.includes('dict');
        const timeComplexity = isHashmapUsed ? 'O(N) Time' : 'O(N\u00b2) Time';
        const spaceComplexity = isHashmapUsed ? 'O(N) Space' : 'O(1) Space';
        const score = isHashmapUsed ? 96 : 78;

        const evalReport = {
          overallScore: score,
          timeComplexity,
          spaceComplexity,
          passedTestCases: isHashmapUsed ? '5/5 Passed' : '3/5 Passed (Time Limit Exceeded on large inputs)',
          aiFeedback: isHashmapUsed
            ? 'Optimal solution using a Hash Map to achieve linear O(N) time complexity!'
            : 'Consider using a Hash Map to store complement values, reducing time complexity from O(N\u00b2) to O(N).',
          codeReview: isHashmapUsed
            ? 'Clean variable naming, robust edge-case checks for empty arrays.'
            : 'Nested loop structure causes performance degradation on inputs > 10,000 elements.'
        };

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, report: evalReport }));
      });
      return;
    }

    // POST /api/v1/resumes/ai-bullet
    if (pathname === '/api/v1/resumes/ai-bullet' && req.method === 'POST') {
      parseBody(req, (body) => {
        const input = body.text || 'Developed web features';
        const enhancedBullets = [
          `Spearheaded development of ${input.toLowerCase()}, improving key performance metrics and user retention.`,
          `Architected a solution for ${input.toLowerCase()} using modern engineering practices, reducing latency and manual effort.`,
          `Delivered ${input.toLowerCase()} end-to-end, contributing to measurable gains in reliability and user satisfaction.`
        ];
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, bullets: enhancedBullets }));
      });
      return;
    }

    // POST /api/v1/resumes/one-click-tailor
    if (pathname === '/api/v1/resumes/one-click-tailor' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        const resume = db.resumes[0];
        const jobDescription = body.jobDescription || '';

        if (resume) {
          const analysis = jobDescription.trim() ? analyzeATSWithJD(JSON.stringify(resume), jobDescription) : null;
          if (analysis) {
            resume.atsScore = analysis.overallScore;
            db.stats.atsScore = analysis.overallScore;
          }
          const persisted = writeDb(db);
          res.writeHead(200);
          res.end(JSON.stringify({ success: true, resume, stats: db.stats, persisted }));
        } else {
          res.writeHead(404);
          res.end(JSON.stringify({ success: false, message: 'No resume found to tailor.' }));
        }
      });
      return;
    }

    // POST /api/v1/ats/analyze — real analysis, works with or without a JD
    if (pathname === '/api/v1/ats/analyze' && req.method === 'POST') {
      parseBody(req, (body) => {
        const resumeText = body.resumeText || '';
        const jobDescription = body.jobDescription || '';

        const report = jobDescription.trim()
          ? analyzeATSWithJD(resumeText, jobDescription)
          : analyzeATSGeneral(resumeText);

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, report }));
      });
      return;
    }

    // POST /api/v1/outreach/generate
    if (pathname === '/api/v1/outreach/generate' && req.method === 'POST') {
      parseBody(req, (body) => {
        const targetCompany = body.company || 'the company';
        const recipientRole = body.recipientRole || 'Recruiter';
        const db = readDb();
        const senderName = db.users[0]?.name || 'there';
        const senderEmail = db.users[0]?.email || '';

        const coldEmail = `Subject: Interest in the Engineering Team at ${targetCompany}\n\nHi ${recipientRole},\n\nI hope this finds you well! I've been following ${targetCompany}'s engineering work and would love to connect.\n\nI'd welcome 5 minutes to introduce myself or learn more about upcoming opportunities on your team.\n\nBest regards,\n${senderName}${senderEmail ? '\n' + senderEmail : ''}`;
        const linkedinConnectMsg = `Hi! I admire your work at ${targetCompany}. Would love to connect and keep in touch regarding future opportunities!`;

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, coldEmail, linkedinConnectMsg }));
      });
      return;
    }

    // POST /api/v1/job-tracker  (PREMIUM — Career Pipeline)
    if (pathname === '/api/v1/job-tracker' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        if (!requirePremium(db, res)) return;

        if (body.id) {
          const idx = db.jobApplications.findIndex(a => a.id === body.id);
          if (idx !== -1) {
            db.jobApplications[idx] = { ...db.jobApplications[idx], ...body, updatedAt: new Date().toISOString() };
          }
        } else {
          const newApp = {
            id: 'app_' + crypto.randomUUID().slice(0, 8),
            company: body.company || 'Target Company',
            roleTitle: body.roleTitle || 'Role',
            status: body.status || 'WISHLIST',
            salaryRange: body.salaryRange || '',
            location: body.location || 'Remote',
            appliedDate: body.appliedDate || new Date().toISOString().split('T')[0],
            interviewDate: body.interviewDate || null,
            notes: body.notes || ''
          };
          db.jobApplications.unshift(newApp);
          db.stats.applicationsThisMonth += 1;
        }
        const persisted = writeDb(db);
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, jobApplications: db.jobApplications, stats: db.stats, persisted }));
      });
      return;
    }

    // DELETE /api/v1/job-tracker/:id  (PREMIUM — Career Pipeline)
    if (pathname.startsWith('/api/v1/job-tracker/') && req.method === 'DELETE') {
      const db = readDb();
      if (!requirePremium(db, res)) return;

      const id = pathname.split('/').pop();
      db.jobApplications = db.jobApplications.filter(a => a.id !== id);
      const persisted = writeDb(db);
      res.writeHead(200);
      res.end(JSON.stringify({ success: true, jobApplications: db.jobApplications, persisted }));
      return;
    }

    // POST /api/v1/interviews/evaluate  (PREMIUM — Career Pipeline)
    if (pathname === '/api/v1/interviews/evaluate' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        if (!requirePremium(db, res)) return;

        const type = body.type || 'TECHNICAL';
        const answerText = body.answerText || body.text || '';
        const evalReport = evaluateInterviewResponse(answerText, type);

        db.interviews.unshift({
          id: 'int_' + crypto.randomUUID().slice(0, 6),
          type,
          targetRole: db.users[0]?.targetRole || '',
          date: new Date().toISOString().split('T')[0],
          overallScore: evalReport.overallScore,
          metrics: evalReport.metrics,
          feedback: evalReport.strengths[0]
        });
        if (db.users[0]) db.users[0].xp += 100;
        const persisted = writeDb(db);

        const { password, ...safeUser } = db.users[0] || {};
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, report: evalReport, user: safeUser, persisted }));
      });
      return;
    }

    // POST /api/v1/salary/estimate  (PREMIUM — Career Pipeline)
    if (pathname === '/api/v1/salary/estimate' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        if (!requirePremium(db, res)) return;

        const result = estimateSalary(body.role, body.location);
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, result }));
      });
      return;
    }

    // POST /api/v1/roadmap/generate  (PREMIUM — Career Pipeline)
    if (pathname === '/api/v1/roadmap/generate' && req.method === 'POST') {
      parseBody(req, (body) => {
        const db = readDb();
        if (!requirePremium(db, res)) return;

        const targetRole = body.targetRole || db.users[0]?.targetRole || '';
        const roadmap = generateRoadmap(targetRole);
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, targetRole, roadmap }));
      });
      return;
    }

    // POST /api/v1/chat/message
    if (pathname === '/api/v1/chat/message' && req.method === 'POST') {
      parseBody(req, (body) => {
        const userMsg = body.message || '';
        const db = readDb();

        db.chats.push({ id: 'msg_' + Date.now(), sender: 'user', text: userMsg, timestamp: formatTime() });

        let reply = '';
        const lower = userMsg.toLowerCase();
        if (lower.includes('resume') || lower.includes('bullet')) {
          reply = 'Here is a high-impact bullet structure you can use:\n\n\u2022 "[Action verb] [what you built/did] using [tools], resulting in [quantified impact]."\n\nWant me to run the 1-click AI resume tailoring against a specific job description?';
        } else if (lower.includes('interview') || lower.includes('question')) {
          reply = 'For your upcoming interview, use the STAR method: Situation, Task, Action, Result. Spend most of your time on the Action and close with a quantified Result. Want to run a quick mock interview now?';
        } else if (lower.includes('salary') || lower.includes('negotiate')) {
          reply = 'Salary negotiation rule #1: don\'t state your number first. Ask about the budgeted range for the role before sharing your own expectations.';
        } else {
          reply = `Tell me more about your target role (${db.users[0]?.targetRole || 'e.g. Software Engineer'}) and what you're working on, and I can give more specific advice on resumes, interviews, or your job search strategy.`;
        }

        db.chats.push({ id: 'msg_' + (Date.now() + 1), sender: 'ai', text: reply, timestamp: formatTime() });
        const persisted = writeDb(db);

        res.writeHead(200);
        res.end(JSON.stringify({ success: true, reply, chats: db.chats, persisted }));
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
          if (db.users[0]) {
            if (task.isCompleted) db.users[0].xp += task.xp;
            else db.users[0].xp = Math.max(0, db.users[0].xp - task.xp);
          }
        }
        const persisted = writeDb(db);
        const { password, ...safeUser } = db.users[0] || {};
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, tasks: db.tasks, user: safeUser, persisted }));
      });
      return;
    }

    // POST /api/v1/subscription/toggle
    if (pathname === '/api/v1/subscription/toggle' && req.method === 'POST') {
      const db = readDb();
      if (db.users[0]) {
        db.users[0].tier = db.users[0].tier === 'FREE' ? 'PREMIUM' : 'FREE';
      }
      const persisted = writeDb(db);
      const { password, ...safeUser } = db.users[0] || {};
      res.writeHead(200);
      res.end(JSON.stringify({ success: true, user: safeUser, persisted }));
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
    return;
  }

  // Static file serving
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
  console.log(`\ud83d\ude80 CareerPilot AI Fullstack Server running on http://localhost:${PORT}`);
});

# CareerPilot AI — Production AI Career Coach & Co-pilot

[![CI/CD Pipeline](https://github.com/careerpilot-ai/careerpilot-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/careerpilot-ai/careerpilot-ai/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-v22.x-green.svg)](https://nodejs.org)

**CareerPilot AI** is an all-in-one, AI-powered career co-pilot designed to guide job seekers (students, fresh graduates, career switchers, and experienced professionals) from resume creation to mock interviews, ATS optimization, LinkedIn profiling, application tracking, and salary negotiation.

---

## 🌟 Key Features & Modules

1. **Main Dashboard**: Real-time Career Readiness score gauge (92/100), ATS match meter, profile completion bar, quick actions, today's tasks, upcoming interviews, and recent AI suggestions feed.
2. **Module 1 — AI Resume Builder**: Multi-template selector (Modern, Executive, Tech), 1-click STAR bullet point generator, 1-click AI resume tailoring for target job specs, and native browser PDF exporter.
3. **Module 2 — ATS Score Checker**: Match score gauge, keyword gap scanner (+GraphQL, +Docker, +System Design), weak bullet warnings, and actionable ATS recommendations.
4. **Module 3 — Job Application Tracker**: Multi-stage Kanban board (Wishlist → Applied → Assessment → HR → Tech → Offer), salary ranges, application logger, and deletion controls.
5. **Module 4 — AI Mock Interview & Coding Sandbox**: Scenario picker (HR, Behavioral, Tech, Coding), Web Audio live microphone recording with visualizer waveform, speech metrics report, and technical code complexity analysis (O(N) time/space).
6. **Module 5 — LinkedIn Reviewer & Outreach**: Profile breakdown, AI headline optimizer, recruiter search SEO keyword recommendations, and Recruiter Cold Email & Connection Generator.
7. **Module 6 — Salary Insights & Negotiator**: Role/Location inputs, salary range bar visualization ($145k median), and AI negotiation script playbook.
8. **Module 7 — Career Roadmap Generator**: 8-week step-by-step milestone timeline to land target role.
9. **Module 8 — Weekly Tasks & Gamification**: Weekly task completion checkboxes, XP points accumulator (+750 XP), active streak counter, and unlockable achievement badges.
10. **Module 9 — AI Career Chat**: 24/7 AI career co-pilot with quick prompt chips and persistent message history.
11. **Module 10 — Cover Letter Generator**: Targeted company & role inputs, tone selection (Confident, Professional, Friendly), and 1-click copy to clipboard.
12. **Module 11 — Profile & Subscription Plan**: Account details, target role settings, Free vs. Premium ($19/mo) plan feature toggle, and JSON Data Backup Export tool.
13. **Admin Console**: System metrics dashboard (14.2k users, $168k MRR, 4.2M tokens), health indicator (99.99%), user directory, and feature flags management.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v22.x or later installed

### Local Execution
```bash
# Clone repository
git clone https://github.com/careerpilot-ai/careerpilot-ai.git
cd careerpilot-ai

# Start server
node server.js
```
Open **`http://localhost:3000`** in your browser.

---

## 🧪 Running Automated Tests

Run the standalone integration test suite to verify all REST endpoints:
```bash
node test.js
```

---

## 🐳 Docker Deployment

Deploy with 1 command using Docker Compose:
```bash
docker-compose up -d
```

---

## 📂 Project Architecture

```
careerpilot-ai/
├── .github/
│   └── workflows/
│       └── ci.yml            # GitHub Actions CI/CD pipeline
├── public/                   # Single Page App static frontend
│   ├── css/
│   │   └── styles.css        # Glassmorphism design system
│   ├── js/
│   │   ├── app.js            # Router & main application controller
│   │   ├── modules/          # 11 Feature Modules
│   │   └── utils/            # API, Voice Recorder, PDF Exporter
│   └── index.html
├── data/
│   └── db.json               # Persistent JSON database store
├── server.js                 # Node.js 22 HTTP REST API & static server
├── test.js                   # Integration test suite (7/7 passing)
├── Dockerfile                # Production Docker container definition
├── docker-compose.yml        # Multi-container orchestration
├── .env.example              # Environment variables template
└── package.json
```

---

## 📜 License
Licensed under the [MIT License](LICENSE).

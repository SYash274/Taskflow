================================================================================
  TASKFLOW — Project & Task Management App
  README / Setup Guide
================================================================================


WHAT IS THIS?
─────────────
TaskFlow is a full-stack web app for managing projects, tasks, and teams.
It has role-based access control (RBAC), a Kanban board, and a dashboard.

Built with:
  - Backend:  Node.js + Express.js (REST API)
  - Database: JSON file (no database server needed, works everywhere)
  - Auth:     JWT tokens + bcrypt password hashing
  - Frontend: Plain HTML, CSS, JavaScript (no framework — easy to understand)
  - Deploy:   Railway (free tier works)


FEATURES
────────
  ✅ Signup / Login with JWT authentication
  ✅ Role-Based Access Control (Global Admin / Member)
  ✅ Create and manage projects
  ✅ Add / remove team members per project (project Admin / Member roles)
  ✅ Create tasks with title, description, priority, due date, assignee
  ✅ Kanban board (To Do → In Progress → Review → Done)
  ✅ Dashboard with stats: total, in progress, done, overdue, assigned to me
  ✅ Edit and delete projects and tasks
  ✅ Overdue task highlighting


FOLDER STRUCTURE
────────────────
  taskflow/
  ├── server.js                   ← Express entry point (run this)
  ├── seed.js                     ← Creates demo users
  ├── package.json
  ├── railway.toml                ← Railway deployment config
  ├── data.json                   ← Auto-created on first run (your database)
  ├── frontend/
  │   └── index.html              ← Entire frontend (single file)
  └── backend/
      ├── db/
      │   └── database.js         ← Database layer (JSON file)
      ├── middleware/
      │   └── auth.js             ← JWT middleware
      └── routes/
          ├── auth.js             ← /api/auth/* endpoints
          ├── projects.js         ← /api/projects/* endpoints
          └── tasks.js            ← /api/tasks/* endpoints


────────────────────────────────────────────────────────────────────────────────
  HOW TO RUN LOCALLY
────────────────────────────────────────────────────────────────────────────────

STEP 1 — Install Node.js
  Download from: https://nodejs.org  (choose LTS version)
  Verify: open terminal and run:  node --version

STEP 2 — Install dependencies
  Open terminal in the taskflow folder and run:
    npm install

STEP 3 — Create demo users (optional but recommended)
    node seed.js

  This creates 3 demo accounts:
    admin@demo.com   / password123   (Admin role)
    member@demo.com  / password123   (Member role)
    bob@demo.com     / password123   (Member role)

STEP 4 — Start the server
    npm start
  or:
    node server.js

  You should see:
    TaskFlow running on http://localhost:3000

STEP 5 — Open the app
  Go to:  http://localhost:3000
  Log in with the demo credentials above.


ENVIRONMENT VARIABLES (optional)
  PORT        = 3000              (default port)
  JWT_SECRET  = your-secret       (change this in production!)
  DB_PATH     = ./data.json       (where data is stored)

  You can set these in a .env file or directly on Railway.


────────────────────────────────────────────────────────────────────────────────
  API REFERENCE
────────────────────────────────────────────────────────────────────────────────

All endpoints except signup and login require:
  Header:  Authorization: Bearer <your_jwt_token>

AUTH ENDPOINTS
  POST  /api/auth/signup           Register new user
  POST  /api/auth/login            Login, returns JWT token
  GET   /api/auth/me               Get current user info
  GET   /api/auth/users            List all users

  Signup body:
    { "name": "Alice", "email": "alice@example.com",
      "password": "secret123", "role": "member" }
  Role can be "admin" or "member".

PROJECT ENDPOINTS
  GET    /api/projects             List projects (your projects only unless admin)
  POST   /api/projects             Create a new project
  GET    /api/projects/:id         Get project + members
  PUT    /api/projects/:id         Edit project (project admin only)
  DELETE /api/projects/:id         Delete project (project admin only)

  POST   /api/projects/:id/members          Add member to project
  DELETE /api/projects/:id/members/:userId  Remove member from project

  Create project body:
    { "name": "My Project", "description": "Optional description" }

TASK ENDPOINTS
  GET    /api/tasks                List tasks
  GET    /api/tasks/dashboard      Dashboard stats + recent activity
  POST   /api/tasks                Create a task
  GET    /api/tasks/:id            Get a task
  PUT    /api/tasks/:id            Update a task
  DELETE /api/tasks/:id            Delete a task

  Task filters (query params on GET /api/tasks):
    ?project_id=1
    ?assignee_id=2
    ?status=todo   (todo, in_progress, review, done)

  Create task body:
    { "title": "Design homepage",
      "description": "Optional",
      "project_id": 1,
      "assignee_id": 2,
      "priority": "high",
      "due_date": "2025-06-01",
      "status": "todo" }

  Priority values: low, medium, high, urgent
  Status values:   todo, in_progress, review, done


HEALTH CHECK
  GET  /api/health    Returns: { "ok": true }


────────────────────────────────────────────────────────────────────────────────
  ROLE-BASED ACCESS CONTROL (RBAC)
────────────────────────────────────────────────────────────────────────────────

There are two levels of roles:

GLOBAL ROLE (set at signup)
  Admin  → Can see and manage all projects and tasks in the system
  Member → Can only see projects they are added to

PROJECT ROLE (set when added to a project)
  Admin  → Can edit/delete project, add/remove members, edit any task
  Member → Can create tasks, update status of any task, edit own tasks only

PERMISSION TABLE
  Action                      | Global Admin | Project Admin | Project Member
  ─────────────────────────────────────────────────────────────────────────────
  View all projects           |     YES      |      NO       |      NO
  Create project              |     YES      |      YES      |      YES
  Edit / Delete project       |     YES      |      YES      |      NO
  Add / Remove members        |     YES      |      YES      |      NO
  Create task in project      |     YES      |      YES      |      YES
  Edit any task               |     YES      |      YES      |      NO
  Edit own task               |     YES      |      YES      |      YES
  Update task status          |     YES      |      YES      |      YES
  Delete task                 |     YES      |      YES      |  Own tasks only


────────────────────────────────────────────────────────────────────────────────
  HOW TO DEPLOY TO RAILWAY
────────────────────────────────────────────────────────────────────────────────

Railway is a free hosting platform. Your app needs to be on GitHub first.

STEP 1 — Push to GitHub (see section below)

STEP 2 — Create Railway account
  Go to: https://railway.app
  Sign up with GitHub (recommended)

STEP 3 — Deploy
  a) Click "New Project"
  b) Click "Deploy from GitHub repo"
  c) Select your taskflow repository
  d) Railway will automatically detect Node.js and run "npm start"
  e) Wait for the build to finish (usually 1–2 minutes)

STEP 4 — Get your live URL
  a) In your Railway project, click your service
  b) Go to "Settings" tab
  c) Under "Networking", click "Generate Domain"
  d) Copy your live URL (e.g. https://taskflow-production.up.railway.app)

STEP 5 — Set environment variables (recommended)
  In Railway, go to your service → "Variables" tab → Add:
    JWT_SECRET  = some-long-random-string-here

STEP 6 — Seed demo users (optional)
  In Railway, go to your service → "Settings" → "Deploy" section
  Change the start command temporarily to:
    node seed.js
  Redeploy, wait for it to run, then change back to:
    node server.js
  And redeploy again.

  OR: just register new users through the signup form on your live URL.

IMPORTANT NOTE ABOUT DATA PERSISTENCE:
  Railway's file system resets on each redeploy. This means your data.json
  file (the database) gets wiped when you redeploy.

  For persistent data in production, you have two options:
  Option A: Add a Railway PostgreSQL plugin and rewrite database.js to use SQL
  Option B: Use Railway Volumes (persistent disk) and set:
            DB_PATH = /data/taskflow.json
            (Create a volume mounted at /data in Railway settings)


────────────────────────────────────────────────────────────────────────────────
  HOW TO PUSH TO GITHUB
────────────────────────────────────────────────────────────────────────────────

STEP 1 — Install Git
  Download from: https://git-scm.com
  Verify: git --version

STEP 2 — Create a GitHub account
  Go to: https://github.com  and sign up.

STEP 3 — Create a new repository on GitHub
  a) Click the "+" icon at top right → "New repository"
  b) Name it: taskflow
  c) Leave it PUBLIC (required for free Railway deploy)
  d) Do NOT check "Add a README" (we already have one)
  e) Click "Create repository"
  f) Copy the repository URL shown on screen
     (looks like: https://github.com/YOUR_USERNAME/taskflow.git)

STEP 4 — Initialize Git in your project folder
  Open terminal, navigate to your taskflow folder:
    cd path/to/taskflow

  Run these commands ONE BY ONE:
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/taskflow.git
    git push -u origin main

  Replace YOUR_USERNAME with your actual GitHub username.

STEP 5 — Verify
  Go to https://github.com/YOUR_USERNAME/taskflow
  You should see all your files there.

MAKING FUTURE CHANGES:
  After editing files, run:
    git add .
    git commit -m "Describe what you changed"
    git push

  Railway will automatically redeploy when it detects a push to main.


────────────────────────────────────────────────────────────────────────────────
  DEMO VIDEO SCRIPT (2–5 minutes)
────────────────────────────────────────────────────────────────────────────────

Suggested flow for your demo recording:

1. (0:00) Show the live URL, briefly explain the app
2. (0:20) Sign up as Admin → Sign up as Member (use incognito for second account)
3. (0:50) As Admin: create a project, add the Member to it
4. (1:20) Create 3–4 tasks with different priorities and due dates
5. (2:00) Show the Kanban board, change task statuses
6. (2:30) Show the Dashboard — stats update live
7. (3:00) Switch to Member account — show they can only see their project
8. (3:30) Show Member can update status but not delete the project
9. (4:00) Show the GitHub repo with all the code


────────────────────────────────────────────────────────────────────────────────
  TECH STACK SUMMARY
────────────────────────────────────────────────────────────────────────────────

  Layer         | Technology
  ──────────────────────────────────────────────
  Web Framework | Express.js (Node.js)
  Authentication| JSON Web Tokens (jsonwebtoken)
  Passwords     | bcryptjs (hashing)
  Database      | JSON file (no server needed)
  Frontend      | HTML + CSS + Vanilla JavaScript
  Deployment    | Railway
  Version Ctrl  | Git + GitHub


================================================================================
  Questions? Check the code — it's well-commented and straightforward!
================================================================================

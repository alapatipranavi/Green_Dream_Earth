PROJECT README — Frontend 

A pastel-themed Admin Panel built with Next.js, Zustand, MUI, and REST APIs.
This project includes Authentication, Users management, Products module, State Handling, Protected Routes, Pagination, and Search.

🚀 Tech Stack
Technology	Why Used
Next.js (App Router)	Page routing, API routes, server rendering
Zustand	                Lightweight & simple global state management
Material UI (MUI)	    Fast UI components & responsiveness
REST API (DummyJSON)	Public API for data
CSS / MUI Styling	    Pastel UI + clean look

🔐 Authentication Flow

User enters login credentials

Token & user stored using Zustand

Redirect to Dashboard

Navbar appears only when authenticated

Protected Routes:

/dashboard, /users, /products → Require login

If not logged in → redirect to /login

🔑 Test Credentials (for evaluator)
Username	Password	Role
kminchelle	0lelplR	Demo User
johndoe	john123	Demo User
lumi	lumi123	🌸 Demo (Your Name)
📍 Pages Overview
Page	Description
/login	Authentication page
/dashboard	After login → Welcome page + navigation
/users	List users (pagination + search)
/users/[id]	User details page
/products	Product listing (grid, search, categories, pagination)
/products/[id]	Single product page
/api/...	Custom API proxy routes to avoid network blocking

Project Structure
src/
 ├── app/
 │   ├── login/
 │   ├── dashboard/
 │   ├── users/
 │   │   └── [id]/
 │   ├── products/
 │   │   └── [id]/
 │   ├── api/ (proxy routes)
 │   └── layout.js
 ├── components/
 │   └── Navbar.js
 ├── store/
 │   └── authStore.js
 └── styles/ (if needed)

State Management (Zustand)
⭐ Why Zustand?

Simple & lightweight (no boilerplate)

No reducers/actions complexity like Redux

Direct async API calls supported in store

Perfect for small to medium frontend apps

🧠 What is stored?

token → authentication

user → logged in user

Logout → clears state & localStorage

🔗 API Usage (DummyJSON)

Used endpoints:

POST /auth/login        → login
GET /users              → list users
GET /users/{id}         → single user
GET /products           → list products
GET /products/search    → search product
GET /products/category/{cat} → category filter
GET /products/{id}      → single product


⚠️ Note:
College network blocked some API calls →
so Next.js API Routes used as proxy in src/app/api/*.

🎨 UI & Design

✔️ Pastel Theme
✔️ Minimal & clean
✔️ Rounded cards
✔️ Hover animations
✔️ Cute emojis & icons
✔️ Responsive navbar

🎀 Example UI Elements
🌸 GreenDream Admin | Home | Users | Products | Logout

🛠️ Installation & Running
git clone <https://github.com/alapatipranavi/Green_Dream_Earth>
cd project-folder
npm install
npm run dev


🔗 App runs at → http://localhost:3000


Real /auth/login in DummyJSON is blocked on some networks
→ So fallback mock login is used for demo

Some API calls proxied through Next.js API routes

UI can be enhanced with dark mode in future

📌 Completed as Per Requirements
Requirement	Status
Login + Zustand + Redirect	✔️ Done
Users List + Pagination + Search	✔️ Done
Products List + Search + Filter + Pagination	✔️ Done
Single User + Single Product	✔️ Done
Zustand State + Async Calls	✔️ Done
MUI Responsive UI	✔️ Done
README Provided	✔️ Done


Developed by
Chiru Sri Pranavi Alapati 

Thank You!

If you’d like feedback or review, feel free to connect! 

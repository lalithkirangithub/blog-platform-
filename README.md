# ✦ WriteSpace — AI-Powered Blog Platform

A modern full-stack blog platform built with the **PERN stack** (PostgreSQL, Express.js, React.js, Node.js) integrated with **Groq LLM API (Llama3)** for AI-powered writing assistance.

![Tech Stack](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?style=flat-square&logo=postgresql)
![Groq AI](https://img.shields.io/badge/Groq-Llama3-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

---

---

## ✨ Features

### 🤖 AI Features (Powered by Groq Llama3)
- **Title Generator** — Enter a topic and get 5 AI-generated blog title suggestions
- **Auto Excerpt** — AI summarizes your post content into a compelling excerpt
- **Multi-language Translation** — Translate posts into 15+ languages including Hindi, Tamil, French, Spanish, Japanese, and more

### 📝 Blog Features
- Create, edit, and delete blog posts with Markdown support
- Cover image with live preview
- Category filtering (9 categories)
- Tag system with visual chips
- Full-text search across title, content, tags, and category
- Post view count tracking

### 👥 Community Features
- Like and unlike posts
- Comment system with delete
- Public author profile pages
- User dashboard with post analytics

### 🔐 Authentication & Security
- JWT-based registration and login
- Bcrypt password hashing
- Protected routes with middleware
- Role-based access control (user / admin)

### ⚙️ Admin Dashboard
- Platform statistics (total users, posts, comments)
- Manage all users and change roles
- Delete any post or comment
- View recent activity

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js 18 | UI Framework |
| React Router v6 | Client-side navigation |
| Axios | HTTP requests to backend API |
| React Markdown | Render Markdown content |
| React Toastify | Toast notifications |
| date-fns | Date formatting |
| Inter Font | Professional typography |

### Backend
| Technology | Purpose |
|---|---|
| Node.js 18+ | Runtime environment |
| Express.js | Web framework |
| PostgreSQL | Relational database |
| Sequelize ORM | Database operations & migrations |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| slugify | Auto URL slug generation |
| dotenv | Environment variables |
| CORS | Cross-origin requests |

### AI Integration
| Technology | Purpose |
|---|---|
| Groq API | LLM inference platform |
| Llama3 (llama-3.3-70b-versatile) | Large language model |
| Native fetch | HTTP calls to Groq (no SDK needed) |

---

## 📁 Project Structure
WriteSpace/
├── backend/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection
│   ├── middleware/
│   │   └── auth.js              # JWT auth middleware
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Post.js              # Post model
│   │   ├── Comment.js           # Comment model
│   │   └── index.js             # Model associations
│   ├── routes/
│   │   ├── auth.js              # Register & login
│   │   ├── posts.js             # CRUD + likes
│   │   ├── comments.js          # Comments
│   │   ├── users.js             # User profiles
│   │   ├── search.js            # Full-text search
│   │   ├── admin.js             # Admin operations
│   │   └── ai.js                # Groq AI features
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
├── public/
│   └── index.html
└── src/
├── components/
│   ├── Navbar.js         # Sticky glassmorphism navbar
│   ├── Footer.js         # Site footer
│   ├── PostCard.js       # Blog post card
│   ├── PostForm.js       # Create/edit form
│   └── AIAssistant.js    # AI writing assistant UI
├── context/
│   └── AuthContext.js    # Global auth state
├── pages/
│   ├── Home.js           # Feed with category filter
│   ├── Login.js          # Sign in page
│   ├── Register.js       # Sign up page
│   ├── CreatePost.js     # Write new post
│   ├── EditPost.js       # Edit existing post
│   ├── PostDetail.js     # Full post view
│   ├── Dashboard.js      # User dashboard
│   ├── Profile.js        # Author profile
│   ├── SearchResults.js  # Search results
│   └── AdminDashboard.js # Admin panel
├── utils/
│   └── api.js            # Axios API calls
├── App.js
└── index.css             # Design system & CSS variables

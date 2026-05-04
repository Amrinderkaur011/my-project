# LearnFlow — E-Learning Platform

A clean, dark-themed, multi-page e-learning platform built with pure HTML, CSS, and JavaScript.

## 📁 Project Structure

```
learnflow/
├── index.html              # Home / Landing page
├── css/
│   └── style.css           # All styles (dark theme, responsive)
├── js/
│   └── main.js             # Scroll animations, nav highlighting
└── pages/
    ├── courses.html        # Course listing with category filters
    ├── dashboard.html      # Student dashboard with progress bars
    ├── login.html          # Login form with redirect
    └── video-player.html   # Video player with chapter progress tracking
```

## 🚀 Pages

| Page | Description |
|---|---|
| `index.html` | Hero section, featured courses, how it works |
| `courses.html` | Browse & filter 6 courses by category |
| `dashboard.html` | Student stats, course progress, certificates |
| `login.html` | Email/password login with mock redirect |
| `video-player.html` | Video player with chapters, seek bar, speed control & progress tracking |

## 🎨 Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — CSS variables, Grid, Flexbox, animations
- **Vanilla JS** — filter logic, video player, IntersectionObserver animations
- **Google Fonts** — Syne (headings) + DM Sans (body)

## ▶️ How to Run

Just open `index.html` in any browser — no build step needed!

## 💡 Extend This Project

- Add a real `<video>` element with actual video files
- Store progress in `localStorage` for persistence
- Add a backend (Node.js + Express or Django)
- Integrate a database (PostgreSQL or MongoDB)
- Add user auth with JWT
- Deploy to Netlify or Vercel for free

---
© 2025 LearnFlow

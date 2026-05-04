// LearnFlow — main.js

document.addEventListener('DOMContentLoaded', () => {
  // Highlight active nav link
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href').includes(currentPage)) link.classList.add('active');
  });

  // Animate elements into view
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.step, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
});

// ── Shared session helpers ──────────────────────────────────────────────────
function getSession() {
  try {
    return JSON.parse(localStorage.getItem('lf_session') || sessionStorage.getItem('lf_session') || 'null');
  } catch { return null; }
}

function requireLogin(redirectTo) {
  const s = getSession();
  if (!s || !s.loggedIn) {
    window.location.href = redirectTo || 'login.html';
    return null;
  }
  return s;
}

function doLogout() {
  localStorage.removeItem('lf_session');
  sessionStorage.removeItem('lf_session');
  window.location.href = '../pages/login.html';
}

// ── User progress helpers ───────────────────────────────────────────────────
function getProgress(email) {
  try {
    return JSON.parse(localStorage.getItem('lf_progress_' + email) || '{}');
  } catch { return {}; }
}

function saveProgress(email, data) {
  localStorage.setItem('lf_progress_' + email, JSON.stringify(data));
}

// ── Default empty progress for a new user ──────────────────────────────────
function defaultProgress() {
  return {
    enrolled: [],       // array of course IDs they enrolled in
    watched: {},        // { courseId: [chapterIndexes watched] }
    hoursLearned: 0,
    certificates: [],   // array of courseIds they earned cert for
    quizScores: {}      // { courseId: score }
  };
}

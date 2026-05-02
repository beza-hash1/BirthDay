// ============================================
// PREMIUM SHARED UTILITIES - WITH AGE CALCULATION
// Birthday: May 3, 2004
// ============================================

// Birthday Configuration
const USER_BIRTHDAY = {
  year: 2004,
  month: 4,  // May (0-indexed: 0=Jan, 4=May)
  day: 3
};

// Calculate exact age
function calculateAge() {
  const today = new Date();
  const birthDate = new Date(USER_BIRTHDAY.year, USER_BIRTHDAY.month, USER_BIRTHDAY.day);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

// Get next birthday date
function getNextBirthday() {
  const today = new Date();
  let nextBirthday = new Date(today.getFullYear(), USER_BIRTHDAY.month, USER_BIRTHDAY.day);
  if (nextBirthday < today) {
    nextBirthday = new Date(today.getFullYear() + 1, USER_BIRTHDAY.month, USER_BIRTHDAY.day);
  }
  return nextBirthday;
}

// Days until next birthday
function getDaysUntilBirthday() {
  const today = new Date();
  const nextBirthday = getNextBirthday();
  const diff = nextBirthday - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// Format date nicely
function formatDate(dateStr) {
  if (!dateStr) return 'No date';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Check if letter is unlocked
function isUnlocked(deliveryDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deliver = new Date(deliveryDate);
  deliver.setHours(0, 0, 0, 0);
  return today >= deliver;
}

// Days until delivery
function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const diff = target - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// Escape HTML
function escHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

// Shake animation
function shakeEl(el) {
  if (!el) return;
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 300);
}

// Random inspirational quote
const quotes = [
  "The best is yet to come, beautiful soul.",
  "You are becoming everything you dreamed of.",
  "Every small step counts. Keep going.",
  "Be proud of how far you've come.",
  "Your future self is cheering for you right now.",
  "Growth is beautiful. Embrace every version of you.",
  "You've survived everything life threw at you. That's strength.",
  "The future belongs to those who believe in their dreams.",
  "You are enough. You always have been.",
  "May 3rd babies are born with magic in their hearts."
];

function randomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

// LocalStorage Helpers
const FutureStore = {
  getLetters() {
    const stored = localStorage.getItem('futureme_letters');
    return stored ? JSON.parse(stored) : [];
  },
  saveLetters(letters) {
    localStorage.setItem('futureme_letters', JSON.stringify(letters));
  },
  getVault() {
    const stored = localStorage.getItem('futureme_vault');
    return stored ? JSON.parse(stored) : [];
  },
  saveVault(vault) {
    localStorage.setItem('futureme_vault', JSON.stringify(vault));
  }
};

// ============================================
// CONFETTI SYSTEM
// ============================================
let confettiCtx = null;
let confettiAnimation = null;
let confettiParticles = [];
let confettiCanvas = null;

function initConfetti() {
  confettiCanvas = document.getElementById('confetti-canvas');
  if (!confettiCanvas) return;
  confettiCtx = confettiCanvas.getContext('2d');
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();
}

function resizeConfetti() {
  if (!confettiCanvas) return;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function launchConfetti(duration = 2500) {
  if (!confettiCtx) initConfetti();
  if (!confettiCtx) return;
  
  if (confettiAnimation) cancelAnimationFrame(confettiAnimation);
  confettiParticles = [];
  resizeConfetti();
  
  const colors = ['#ffb7c5', '#ff77a9', '#ffd966', '#ff9f4a', '#d96c9e', '#9b59b6', '#f3a683', '#E8628A', '#8A6BBF', '#F5C842'];
  for (let i = 0; i < 250; i++) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      size: Math.random() * 8 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 8 + 5,
      speedX: (Math.random() - 0.5) * 4,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 12,
    });
  }
  
  let startTime = performance.now();
  function drawConfetti(now) {
    if (now - startTime > duration) {
      cancelAnimationFrame(confettiAnimation);
      confettiAnimation = null;
      if (confettiCtx) confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      return;
    }
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let p of confettiParticles) {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.spin;
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation * Math.PI / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 1.5);
      confettiCtx.restore();
    }
    confettiAnimation = requestAnimationFrame(drawConfetti);
  }
  confettiAnimation = requestAnimationFrame(drawConfetti);
}

// Play subtle sound effect
function playOpenSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.frequency.value = 880;
    gainNode.gain.value = 0.08;
    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.4);
    oscillator.stop(audioCtx.currentTime + 0.4);
  } catch(e) { console.log('Sound not supported'); }
}

// ============================================
// DARK MODE TOGGLE
// ============================================
function initDarkMode() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'theme-toggle';
  toggleBtn.innerHTML = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
  toggleBtn.setAttribute('aria-label', 'Toggle dark mode');
  document.body.appendChild(toggleBtn);
  
  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      toggleBtn.innerHTML = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      toggleBtn.innerHTML = '☀️';
    }
    launchConfetti(500);
  });
}

// ============================================
// FLOATING HEARTS
// ============================================
let heartInterval = null;

function startFloatingHearts() {
  const container = document.createElement('div');
  container.className = 'floating-hearts';
  document.body.appendChild(container);
  
  function addHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    const hearts = ['❤️', '💖', '💕', '💗', '💓', '💝', '💘', '💞'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 14) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
    heart.style.animationDelay = Math.random() * 3 + 's';
    container.appendChild(heart);
    
    setTimeout(() => heart.remove(), 8000);
  }
  
  heartInterval = setInterval(() => {
    for (let i = 0; i < 2; i++) {
      setTimeout(() => addHeart(), i * 300);
    }
  }, 2500);
}

// ============================================
// AGE DISPLAY HELPER
// ============================================
function updateAgeDisplay() {
  const age = calculateAge();
  const ageElements = document.querySelectorAll('.age-display');
  ageElements.forEach(el => {
    if (el) el.innerHTML = `🎂 Age: ${age} years old 🎂`;
  });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initConfetti();
  initDarkMode();
  startFloatingHearts();
  
  // Easter egg cake click
  const cakeEgg = document.getElementById('cake-egg');
  if (cakeEgg) {
    cakeEgg.addEventListener('click', () => {
      launchConfetti(3000);
      cakeEgg.style.transform = 'scale(1.2)';
      setTimeout(() => cakeEgg.style.transform = '', 300);
    });
  }
});

// Export for use in other files
window.FutureStore = FutureStore;
window.launchConfetti = launchConfetti;
window.playOpenSound = playOpenSound;
window.randomQuote = randomQuote;
window.formatDate = formatDate;
window.isUnlocked = isUnlocked;
window.daysUntil = daysUntil;
window.escHtml = escHtml;
window.shakeEl = shakeEl;
window.calculateAge = calculateAge;
window.getDaysUntilBirthday = getDaysUntilBirthday;
window.getNextBirthday = getNextBirthday;
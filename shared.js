// ============================================
// PREMIUM SHARED UTILITIES - COMPLETE VERSION
// Features: Quote Library, Birthday Settings, Heart Tree
// ============================================

// ============================================
// MASSIVE QUOTE LIBRARY (50+ Programmer & Life Quotes)
// ============================================
const QUOTE_LIBRARY = [
  // Programming Quotes
  "💻 Code is like humor. When you have to explain it, it's bad. – Cory House",
  "⚡ First, solve the problem. Then, write the code. – John Johnson",
  "🐛 Debugging is twice as hard as writing the code in the first place. – Brian Kernighan",
  "🚀 The only way to go fast is to go well. – Robert C. Martin",
  "🎯 Simplicity is the soul of efficiency. – Austin Freeman",
  "💡 Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
  "🌟 Make it work, make it right, make it fast. – Kent Beck",
  "🔧 Programming isn't about what you know; it's about what you can figure out.",
  "💪 The best error message is the one that never shows up.",
  "✨ Code never lies, comments sometimes do. – Ron Jeffries",
  
  // Life & Birthday Quotes
  "🎂 Another year, another beautiful chapter of your life begins.",
  "💖 May 3rd - The day magic entered the world!",
  "🌸 You are not getting older, you are getting better.",
  "✨ Age is merely the number of years the world has been enjoying you.",
  "🌟 Every birthday is a gift. Every day is a new beginning.",
  "💫 Your future self is watching you right now. Make them proud!",
  "🎈 Don't just count your years, make your years count!",
  "💕 The best is yet to come. Keep believing in your magic.",
  "🌙 You are enough. You always have been. You always will be.",
  "⭐ The universe conspires to help those who believe in themselves.",
  
  // Inspirational
  "🔥 The only limit is your imagination. Keep coding, keep creating.",
  "🌈 Every expert was once a beginner. Your journey is valid.",
  "💎 You've survived 100% of your bad days. That's a perfect record.",
  "🌻 Growth is uncomfortable but beautiful. Keep going.",
  "🦋 You are becoming the person you once dreamed of being.",
  "💪 Strength doesn't come from what you can do. It comes from overcoming what you once thought you couldn't.",
  "🌟 Stars can't shine without darkness. Neither can you.",
  "💖 Your heart knows the way. Run in that direction.",
  "🌊 Smooth seas never made a skilled sailor.",
  "🎯 You didn't come this far to only come this far.",
  
  // Funny & Relatable
  "😅 I have 99 problems and 99 of them are off-by-one errors.",
  "🤣 It works on my machine!",
  "😭 Why do programmers always mix up Halloween and Christmas? Because Oct 31 = Dec 25!",
  "🥲 I'm not arguing, I'm just explaining why I'm right.",
  "😂 Debugging: Being the detective in a crime movie where you're also the murderer.",
  "🤪 My code is like my humor - not everyone gets it.",
  "🥹 The cake is a lie, but my love for you is real!",
  "🎉 I'm not old, I'm 18 with 12 years of experience!",
  
  // Romantic Birthday
  "💝 You were born in spring - bringing flowers, hope, and joy to everyone!",
  "💗 Every May 3rd flower blooms brighter because it's your birthday.",
  "💕 Like fine wine, you get better with every passing year.",
  "💖 The world became more beautiful on the day you were born.",
  "💓 Your smile lights up every room. Never forget that.",
  "💞 You are someone's reason to smile today. Probably your future self.",
  "❤️ Age is just a number. Your heart knows no bounds.",
  
  // Extra Inspiration
  "🌠 The only way to do great work is to love what you do. – Steve Jobs",
  "🏆 Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "📚 Your limitation—it's only your imagination.",
  "🎨 Create the life you want to live. Paint it with bold colors.",
  "🌈 Dream it. Wish it. Do it. Code it.",
  "⚡ The future belongs to those who believe in the beauty of their dreams.",
  "💎 What you seek is seeking you. – Rumi",
  "🌙 And still, I rise. – Maya Angelou",
  "💻 The code of life is written in the language of love and persistence.",
  "🎂 Another trip around the sun - you're shining brighter than ever!"
];

// Get random quote
function getRandomQuote() {
  return QUOTE_LIBRARY[Math.floor(Math.random() * QUOTE_LIBRARY.length)];
}

// Get quote of the day (based on date)
function getQuoteOfTheDay() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  return QUOTE_LIBRARY[dayOfYear % QUOTE_LIBRARY.length];
}

// ============================================
// BIRTHDAY SETTINGS (User can change)
// ============================================
let USER_BIRTHDAY = {
  year: 2004,
  month: 4,  // May (0-indexed: 0=Jan, 4=May)
  day: 3
};

// Load saved birthday from localStorage
function loadBirthdaySettings() {
  const saved = localStorage.getItem('user_birthday');
  if (saved) {
    try {
      USER_BIRTHDAY = JSON.parse(saved);
    } catch(e) { console.error(e); }
  }
  return USER_BIRTHDAY;
}

// Save birthday to localStorage
function saveBirthdaySettings(birthday) {
  USER_BIRTHDAY = birthday;
  localStorage.setItem('user_birthday', JSON.stringify(birthday));
}

// Update birthday
function updateBirthday(year, month, day) {
  USER_BIRTHDAY = { year, month, day };
  localStorage.setItem('user_birthday', JSON.stringify(USER_BIRTHDAY));
  return USER_BIRTHDAY;
}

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

// Check if today is birthday
function isBirthdayToday() {
  const today = new Date();
  return today.getMonth() === USER_BIRTHDAY.month && today.getDate() === USER_BIRTHDAY.day;
}

// Format birthday as string
function formatBirthday() {
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${monthNames[USER_BIRTHDAY.month]} ${USER_BIRTHDAY.day}, ${USER_BIRTHDAY.year}`;
}

// ============================================
// FORMATTING HELPERS
// ============================================
function formatDate(dateStr) {
  if (!dateStr) return 'No date';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function isUnlocked(deliveryDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deliver = new Date(deliveryDate);
  deliver.setHours(0, 0, 0, 0);
  return today >= deliver;
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const diff = target - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function escHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

function shakeEl(el) {
  if (!el) return;
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 300);
}

// ============================================
// LOCALSTORAGE HELPERS
// ============================================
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
  
  setInterval(() => {
    for (let i = 0; i < 2; i++) {
      setTimeout(() => addHeart(), i * 300);
    }
  }, 2500);
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  loadBirthdaySettings();
  initConfetti();
  initDarkMode();
  startFloatingHearts();
  
  const cakeEgg = document.getElementById('cake-egg');
  if (cakeEgg) {
    cakeEgg.addEventListener('click', () => {
      launchConfetti(3000);
      cakeEgg.style.transform = 'scale(1.2)';
      setTimeout(() => cakeEgg.style.transform = '', 300);
    });
  }
});

// Exports
window.FutureStore = FutureStore;
window.launchConfetti = launchConfetti;
window.getRandomQuote = getRandomQuote;
window.getQuoteOfTheDay = getQuoteOfTheDay;
window.QUOTE_LIBRARY = QUOTE_LIBRARY;
window.formatDate = formatDate;
window.isUnlocked = isUnlocked;
window.daysUntil = daysUntil;
window.escHtml = escHtml;
window.shakeEl = shakeEl;
window.calculateAge = calculateAge;
window.getDaysUntilBirthday = getDaysUntilBirthday;
window.getNextBirthday = getNextBirthday;
window.isBirthdayToday = isBirthdayToday;
window.formatBirthday = formatBirthday;
window.loadBirthdaySettings = loadBirthdaySettings;
window.saveBirthdaySettings = saveBirthdaySettings;
window.updateBirthday = updateBirthday;
window.USER_BIRTHDAY = USER_BIRTHDAY;
window.playOpenSound = playOpenSound;
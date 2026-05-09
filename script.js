const lines = [
  'Your smile deserves softer days.',
  'You overthink too much, mysterious girl.',
  'Your captain is emotionally attached now 😭',
  'You make ordinary nights feel warm.',
  'Not a proposal. Just honest feelings.'
];

const typingText = document.getElementById('typingText');
const openHeartBtn = document.getElementById('openHeartBtn');
const pageWrap = document.getElementById('pageWrap');
const loaderScreen = document.getElementById('loaderScreen');
const introPopup = document.getElementById('introPopup');
const introOpenButton = document.getElementById('introOpenButton');
const secretHeart = document.getElementById('secretHeart');
const cursorGlow = document.getElementById('cursorGlow');
let currentLine = 0;
let currentChar = 0;
let isDeleting = false;
let secretClicks = 0;
let secretTimeout;

function typeLine() {
  const currentText = lines[currentLine];
  if (!isDeleting) {
    typingText.textContent = currentText.slice(0, currentChar + 1);
    currentChar++;
    if (currentChar === currentText.length) {
      isDeleting = true;
      setTimeout(typeLine, 2200);
      return;
    }
  } else {
    typingText.textContent = currentText.slice(0, currentChar - 1);
    currentChar--;
    if (currentChar === 0) {
      isDeleting = false;
      currentLine = (currentLine + 1) % lines.length;
    }
  }
  const speed = isDeleting ? 50 : 90;
  setTimeout(typeLine, speed);
}

function smoothScrollToNext() {
  const nextSection = document.getElementById('noticed');
  nextSection.scrollIntoView({ behavior: 'smooth' });
}

openHeartBtn.addEventListener('click', smoothScrollToNext);

function createHeartParticles() {
  const container = document.querySelector('.heart-particles');
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 90}%`;
    heart.style.animationDuration = `${10 + Math.random() * 12}s`;
    heart.style.opacity = `${0.15 + Math.random() * 0.25}`;
    heart.textContent = '💕';
    container.appendChild(heart);
  }
}

function showSecretMessage() {
  if (secretTimeout) {
    clearTimeout(secretTimeout);
  }
  secretClicks += 1;
  if (secretClicks >= 5) {
    alert('You’re becoming special to me more than you realize 😭');
    secretClicks = 0;
  }
  secretTimeout = setTimeout(() => { secretClicks = 0; }, 2200);
}

secretHeart.addEventListener('click', showSecretMessage);

function initCursorGlow() {
  document.addEventListener('mousemove', event => {
    cursorGlow.style.opacity = '1';
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

function closeIntroPopup() {
  introPopup.classList.add('closing');
  pageWrap.classList.add('blurred');
  setTimeout(() => {
    introPopup.classList.add('hidden');
    introPopup.setAttribute('aria-hidden', 'true');
    pageWrap.classList.remove('blurred');
  }, 450);
}

introOpenButton.addEventListener('click', closeIntroPopup);

function init() {
  typeLine();
  createHeartParticles();
  initCursorGlow();
  setTimeout(() => {
    loaderScreen.style.opacity = '0';
    loaderScreen.style.pointerEvents = 'none';
    pageWrap.classList.add('visible');
  }, 1400);
}

window.addEventListener('load', init);

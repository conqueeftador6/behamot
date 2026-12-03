const compliments = [
  "You make the world brighter just by being in it.",
  "Your smile is someone's favorite reason to smile.",
  "You are stronger than you think and braver than you feel.",
  "The way you care about others is a rare gift.",
  "You've survived 100% of your hardest days. That's remarkable.",
  "Your potential is bigger than your doubts.",
  "Someone out there is grateful you exist.",
  "You bring something to this world no one else can.",
  "Your kindness costs nothing but means everything.",
  "You are exactly where you need to be right now."
];

const motivations = [
  "Start where you are. Use what you have. Do what you can.",
  "Small steps every day beat big plans never started.",
  "Discipline is choosing what you want most over what you want now.",
  "You don't have to be great to start, but you have to start to be great.",
  "Every expert was once a beginner who refused to quit.",
  "Progress, not perfection. Keep moving.",
  "The best time to plant a tree was 20 years ago. The second best time is now.",
  "Your future is created by what you do today, not tomorrow.",
  "Failure is just practice for your comeback.",
  "Dream big. Start small. Act now."
];

const messageEl = document.getElementById('message');
const counterEl = document.getElementById('counter');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const tweetBtn = document.getElementById('tweetBtn');

let count = 0;
let lastMessage = '';

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function burstConfetti() {
  const emojis = ['✨', '💛', '🌟', '🎉', '💫', '🌈'];
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('span');
    s.textContent = randomFrom(emojis);
    s.style.cssText = `position:fixed;left:${50 + (Math.random() * 60 - 30)}%;top:45%;` +
      `font-size:${1 + Math.random() * 1.4}rem;pointer-events:none;z-index:50;` +
      `transition:all 1s ease-out;opacity:1;`;
    document.body.appendChild(s);
    requestAnimationFrame(() => {
      s.style.transform = `translate(${Math.random() * 200 - 100}px, ${-120 - Math.random() * 160}px) rotate(${Math.random() * 360}deg)`;
      s.style.opacity = '0';
    });
    setTimeout(() => s.remove(), 1100);
  }
}

function generate() {
  let msg;
  do {
    const type = Math.random() < 0.5 ? 'compliment' : 'motivation';
    msg = randomFrom(type === 'compliment' ? compliments : motivations);
  } while (msg === lastMessage);
  lastMessage = msg;

  messageEl.style.opacity = 0;
  setTimeout(() => {
    messageEl.textContent = msg;
    messageEl.style.opacity = 1;
  }, 150);

  burstConfetti();
  count++;
  counterEl.textContent = count === 1
    ? "You\u2019ve received 1 spark today \u{1F525}"
    : `You\u2019ve received ${count} sparks today \u{1F525}`;
}

generateBtn.addEventListener('click', generate);

copyBtn.addEventListener('click', () => {
  const text = lastMessage || messageEl.textContent;
  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = '✓ Copied!';
    setTimeout(() => (copyBtn.textContent = '📋 Copy'), 1500);
  });
});

tweetBtn.addEventListener('click', () => {
  const text = encodeURIComponent((lastMessage || messageEl.textContent) + ' \u2728 via Behamot');
  window.open('https://twitter.com/intent/tweet?text=' + text, '_blank');
});

/* Donation modal */
const coffeeBtn = document.getElementById('coffeeBtn');
const donateModal = document.getElementById('donateModal');
const closeModal = document.getElementById('closeModal');

coffeeBtn.addEventListener('click', () => donateModal.classList.add('open'));
closeModal.addEventListener('click', () => donateModal.classList.remove('open'));
donateModal.addEventListener('click', (e) => {
  if (e.target === donateModal) donateModal.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') donateModal.classList.remove('open');
});

document.querySelectorAll('.copy-address').forEach((btn) => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.dataset.address).then(() => {
      const original = btn.textContent;
      btn.textContent = 'Copied \u2713';
      setTimeout(() => (btn.textContent = original), 1500);
    });
  });
});

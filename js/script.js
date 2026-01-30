const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

const noReplies = [
  "Really? Try again.",
  "The other button is nicer.",
  "Wrong button!",
  "I don't believe you.",
  "Yes, you do.",
  "Nice try.",
  "Click Yes. You know you want to.",
  "The Yes button is right there.",
  "Nope. Click Yes.",
  "Still the wrong one.",
  "Yes is the way.",
  "I'm not giving up.",
  "Yes button. Do it.",
  "One more time. Yes.",
  "Okay fine, you win. Now click Yes.",
];

let noIndex = 0;
const baseSize = 1.25;

yesBtn.addEventListener('click', () => {
  window.location.href = 'success.html';
});

noBtn.addEventListener('click', () => {
  const noClicks = noIndex + 1;
  const scale = 1 + noClicks * 0.15;
  yesBtn.style.transform = `scale(${scale})`;
  yesBtn.style.fontSize = `${baseSize + noClicks * 0.2}rem`;
  noBtn.style.marginLeft = noClicks * 8 + 'px';
  noBtn.textContent = noReplies[noIndex % noReplies.length];
  noIndex++;
});

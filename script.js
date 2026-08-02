/* =====================================================================
   تعلم JavaScript الحديثة من الصفر — Deck logic
   ===================================================================== */

// --- Reveal initialization ---
Reveal.initialize({
  hash: true,
  rtl: true,
  slideNumber: 'c/t',
  transition: 'slide',
  transitionSpeed: 'default',
  backgroundTransition: 'fade',
  controls: true,
  progress: true,
  center: true,
  hideInactiveCursor: true,
  history: true,
  width: 1280,
  height: 720,
  margin: 0.06,
  minScale: 0.2,
  maxScale: 1.6,
  plugins: [RevealHighlight, RevealNotes, RevealZoom],
  keyboard: {
    // press "q" from a quiz slide to reveal answers on next slide
    81: () => Reveal.next()
  }
});

// --- Interactive quiz: click an option, see if correct ---
document.addEventListener('click', (e) => {
  const opt = e.target.closest('.opt');
  if (!opt) return;
  const group = opt.closest('.quiz-opts');
  if (!group) return;

  // reset siblings
  group.querySelectorAll('.opt').forEach(o => {
    o.classList.remove('wrong');
  });

  const isCorrect = opt.dataset.correct === 'true';
  if (isCorrect) {
    // reveal the correct one, clear wrongs
    group.querySelectorAll('.opt').forEach(o => o.classList.remove('correct'));
    opt.classList.add('correct');
  } else {
    opt.classList.add('wrong');
    // also flash the correct answer
    const right = group.querySelector('.opt[data-correct="true"]');
    if (right) right.classList.add('correct');
  }
});

// --- Reveal answers on the answers slides progressively (optional) ---
Reveal.on('slidechanged', (event) => {
  const s = event.currentSlide;
  if (s && s.classList.contains('answers-slide')) {
    s.querySelectorAll('.ans-item').forEach((el, i) => {
      el.style.opacity = 0;
      el.style.transform = 'translateY(10px)';
      setTimeout(() => {
        el.style.transition = 'all .4s ease';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, 120 * i);
    });
  }
});

// --- Copy-to-clipboard on code blocks (double click) ---
document.addEventListener('dblclick', (e) => {
  const code = e.target.closest('pre');
  if (!code) return;
  const text = code.innerText;
  navigator.clipboard?.writeText(text).then(() => {
    const label = code.previousElementSibling;
    if (label && label.classList.contains('code-label')) {
      const orig = label.innerHTML;
      label.innerHTML = '<span class="dot"></span> تم النسخ ✓';
      setTimeout(() => label.innerHTML = orig, 1200);
    }
  });
});

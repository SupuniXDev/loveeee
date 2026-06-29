/* ============================================================
   PART 5 + 6 — LETTER UNFOLDS + HANDWRITING ANIMATION
   ============================================================ */
(function () {
  const paper = document.getElementById('paperMain');
  const body = document.getElementById('handwritingBody');
  const skipBtn = document.getElementById('skipHandwriting');
  const scrollCue = document.getElementById('letterScrollCue');
  if (!paper || !body) return;

  let started = false;
  let finished = false;
  let timers = [];

  function buildLines() {
    body.innerHTML = '';
    CONFIG.letterLines.forEach((line, i) => {
      const p = document.createElement('p');
      p.className = 'hw-line' + (i >= CONFIG.letterLines.length - 2 ? ' hw-signature' : '');
      p.textContent = line;
      p.dataset.index = i;
      body.appendChild(p);
    });
  }

  buildLines();
  const lineEls = Array.from(body.querySelectorAll('.hw-line'));

  function msPerLine(text) {
    // Roughly proportional to length, clamped to a believable handwriting pace.
    const base = 500;
    const perChar = 28;
    return Math.min(2600, Math.max(700, base + text.length * perChar));
  }

  function showAllInstant() {
    timers.forEach(clearTimeout);
    timers = [];
    lineEls.forEach(el => {
      el.classList.remove('is-writing');
      el.classList.add('is-written');
      el.style.setProperty('--write-duration', '0.01s');
    });
    finished = true;
    skipBtn.classList.add('is-hidden');
    revealScrollCue();
  }

  function revealScrollCue() {
    setTimeout(() => scrollCue.classList.add('is-visible'), 500);
  }

  function playHandwriting() {
    let delay = 300;
    lineEls.forEach((el) => {
      const text = el.textContent;
      const duration = msPerLine(text);
      const t = setTimeout(() => {
        el.style.setProperty('--write-duration', duration + 'ms');
        el.classList.add('is-writing');
      }, delay);
      timers.push(t);
      delay += duration + 220;
    });

    const finalTimer = setTimeout(() => {
      finished = true;
      skipBtn.classList.add('is-hidden');
      revealScrollCue();
    }, delay);
    timers.push(finalTimer);
  }

  function startSequence() {
    if (started) return;
    started = true;
    paper.classList.add('is-unfolded');
    setTimeout(playHandwriting, 900);
  }

  skipBtn.addEventListener('click', showAllInstant);

  // Trigger when scrolled into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startSequence();
      }
    });
  }, { threshold: 0.35 });

  observer.observe(document.getElementById('scene-letter'));
})();

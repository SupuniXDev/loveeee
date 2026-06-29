/* ============================================================
   PART 1 — MAILBOX
   ============================================================ */
(function () {
  const mailbox = document.getElementById('mailbox');
  const hint = document.getElementById('mailboxHint');
  const scrollCue = document.querySelector('#scene-mailbox .scroll-cue');

  function spawnFireflies(container, count) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const fly = document.createElement('div');
      fly.className = 'firefly';
      const left = Math.random() * 100;
      const bottom = Math.random() * 60;
      const delay = Math.random() * 5;
      const duration = 6 + Math.random() * 6;
      const glowDuration = 1.5 + Math.random() * 2;
      fly.style.left = left + '%';
      fly.style.bottom = bottom + '%';
      fly.style.animationDelay = `${delay}s, ${delay * 0.7}s`;
      fly.style.animationDuration = `${duration}s, ${glowDuration}s`;
      container.appendChild(fly);
    }
  }

  document.querySelectorAll('.fireflies--ambient').forEach(el => spawnFireflies(el, 14));

  function openMailbox() {
    if (mailbox.classList.contains('is-open')) return;
    mailbox.classList.add('is-open');
    hint.classList.add('is-hidden');
    if (window.__startMusicOnFirstInteraction) window.__startMusicOnFirstInteraction();

    setTimeout(() => {
      scrollCue && scrollCue.classList.add('is-visible');
    }, 900);

    setTimeout(() => {
      document.getElementById('scene-pull').scrollIntoView({ behavior: 'smooth' });
    }, 1600);
  }

  mailbox.addEventListener('click', openMailbox);
  mailbox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMailbox();
    }
  });
})();

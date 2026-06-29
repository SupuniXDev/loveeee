/* ============================================================
   PART 3 — WAX SEAL (press and hold to break)
   ============================================================ */
(function () {
  const seal = document.getElementById('waxSeal');
  const shardsContainer = document.getElementById('sealShards');
  if (!seal) return;

  let holdTimer = null;
  let broken = false;
  const HOLD_MS = 900;

  function startHold() {
    if (broken) return;
    seal.classList.add('is-pressed', 'is-cracking');
    holdTimer = setTimeout(breakSeal, HOLD_MS);
  }

  function cancelHold() {
    if (broken) return;
    seal.classList.remove('is-pressed');
    clearTimeout(holdTimer);
    // Only reset cracks if not yet broken — small forgiveness: keep partial progress feel minimal
    seal.classList.remove('is-cracking');
  }

  function spawnShards() {
    const colors = true;
    for (let i = 0; i < 14; i++) {
      const shard = document.createElement('div');
      shard.className = 'shard is-flying';
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 90;
      shard.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      shard.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      shard.style.setProperty('--tr', `${Math.random() * 360}deg`);
      shard.style.left = '50%';
      shard.style.top = '50%';
      shard.style.animationDelay = `${Math.random() * 0.1}s`;
      shardsContainer.appendChild(shard);
    }
  }

  function breakSeal() {
    if (broken) return;
    broken = true;
    seal.classList.add('is-broken');
    spawnShards();

    if (window.__startMusicOnFirstInteraction) window.__startMusicOnFirstInteraction();

    setTimeout(() => {
      document.getElementById('scene-envelope').scrollIntoView({ behavior: 'smooth' });
    }, 900);
  }

  seal.addEventListener('mousedown', startHold);
  seal.addEventListener('mouseup', cancelHold);
  seal.addEventListener('mouseleave', cancelHold);

  seal.addEventListener('touchstart', (e) => { e.preventDefault(); startHold(); }, { passive: false });
  seal.addEventListener('touchend', cancelHold);

  seal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      breakSeal();
    }
  });
})();

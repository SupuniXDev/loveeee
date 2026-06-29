/* ============================================================
   PART 2 — PULL LETTER FROM MAILBOX (drag interaction)
   ============================================================ */
(function () {
  const envelope = document.getElementById('envelopeFloating');
  const instruction = document.getElementById('pullInstruction');
  if (!envelope) return;

  let startY = 0;
  let currentY = 0;
  let dragging = false;
  let released = false;
  const THRESHOLD = 90; // px of upward drag needed to "pull free"

  function getY(e) {
    return e.touches ? e.touches[0].clientY : e.clientY;
  }

  function onStart(e) {
    if (released) return;
    dragging = true;
    startY = getY(e);
    envelope.classList.add('is-dragging');
  }

  function onMove(e) {
    if (!dragging || released) return;
    currentY = getY(e) - startY;
    if (currentY > 0) currentY = 0; // only allow pulling upward
    const clamped = Math.max(currentY, -160);
    envelope.style.transform = `translateY(${clamped}px) rotate(${clamped * 0.05}deg)`;

    if (Math.abs(clamped) > 20) {
      instruction.classList.add('is-hidden');
    }

    if (Math.abs(clamped) >= THRESHOLD) {
      release();
    }
  }

  function onEnd() {
    if (released) return;
    dragging = false;
    envelope.classList.remove('is-dragging');
    if (Math.abs(currentY) < THRESHOLD) {
      // snap back
      envelope.style.transform = '';
      instruction.classList.remove('is-hidden');
    }
  }

  function release() {
    released = true;
    dragging = false;
    envelope.classList.remove('is-dragging');
    envelope.style.transition = 'transform 0.7s cubic-bezier(.22,.61,.36,1)';
    envelope.style.transform = 'translateY(-220px) scale(1.06)';
    document.querySelector('.envelope-shadow').style.opacity = '0';

    setTimeout(() => {
      document.getElementById('scene-seal').scrollIntoView({ behavior: 'smooth' });
    }, 600);
  }

  envelope.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);

  envelope.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onEnd);

  // Fallback: clicking/tapping also works, for accessibility
  envelope.addEventListener('click', () => {
    if (!released) release();
  });
})();

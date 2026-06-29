/* ============================================================
   PART 4 — ENVELOPE OPENS IN 3D
   ============================================================ */
(function () {
  const envelope = document.getElementById('envelope3d');
  const instruction = document.getElementById('envelopeInstruction');
  if (!envelope) return;

  let opened = false;

  function openEnvelope() {
    if (opened) return;
    opened = true;
    envelope.classList.add('is-open');
    instruction.classList.add('is-hidden');

    setTimeout(() => {
      document.getElementById('scene-letter').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.setAttribute('tabindex', '0');
  envelope.setAttribute('role', 'button');
  envelope.setAttribute('aria-label', 'Open the envelope');
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });
})();

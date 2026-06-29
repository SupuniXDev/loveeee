/* ============================================================
   PART 8 — FINALE: hearts, fireflies, confetti, final surprise
   (countdown intentionally omitted per request)
   ============================================================ */
(function () {
  const heartsField = document.getElementById('heartsField');
  const fireflyField = document.getElementById('firefliesFinale');
  const button = document.getElementById('finaleButton');
  const finalMessage = document.getElementById('finalMessage');
  const confettiWrap = document.getElementById('confettiWrap');
  const canvas = document.getElementById('confettiCanvas');
  if (!button) return;

  // ---- Ambient fireflies for finale (denser, slower) ----
  function spawnFireflies(container, count) {
    for (let i = 0; i < count; i++) {
      const fly = document.createElement('div');
      fly.className = 'firefly';
      fly.style.left = Math.random() * 100 + '%';
      fly.style.bottom = Math.random() * 70 + '%';
      const delay = Math.random() * 6;
      const glowDelay = Math.random() * 4;
      fly.style.animationDelay = `${delay}s, ${glowDelay}s`;
      fly.style.animationDuration = `${8 + Math.random() * 8}s, ${2 + Math.random() * 2}s`;
      container.appendChild(fly);
    }
  }
  spawnFireflies(fireflyField, 20);

  // ---- Floating hearts ambient (gentle, ongoing) ----
  const heartChars = ['♥', '♡'];
  function spawnHeart() {
    const h = document.createElement('span');
    h.className = 'heart-particle';
    h.textContent = heartChars[Math.random() > 0.6 ? 1 : 0];
    h.style.left = Math.random() * 100 + '%';
    h.style.setProperty('--size', `${14 + Math.random() * 18}px`);
    h.style.setProperty('--duration', `${6 + Math.random() * 5}s`);
    h.style.setProperty('--drift', `${(Math.random() - 0.5) * 80}px`);
    heartsField.appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }
  let heartInterval = null;

  function startAmbientHearts() {
    if (heartInterval) return;
    spawnHeart();
    heartInterval = setInterval(spawnHeart, 900);
  }

  // Start ambient hearts once finale scene is visible
  const sceneObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) startAmbientHearts();
    });
  }, { threshold: 0.3 });
  sceneObserver.observe(document.getElementById('scene-finale'));

  // ---- Confetti burst (canvas-based, lightweight) ----
  function runConfetti() {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    confettiWrap.style.display = 'block';

    const colors = ['#C9A961', '#8B3A3A', '#F4ECDD', '#DCC189', '#FFFBF2'];
    const pieces = [];
    const count = 140;

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 100,
        y: canvas.height * 0.4,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 14 - 4,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.32 + Math.random() * 0.12,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
      });
    }

    let frame = 0;
    const maxFrames = 220;

    function draw() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = frame > maxFrames - 40 ? Math.max(0, (maxFrames - frame) / 40) : 1;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (frame < maxFrames) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiWrap.style.display = 'none';
      }
    }
    draw();
  }

  // ---- Final button: triggers confetti + reveal message ----
  let triggered = false;
  button.addEventListener('click', () => {
    if (triggered) return;
    triggered = true;
    button.classList.add('is-hidden');
    runConfetti();

    // Heart burst on click, on top of ambient
    for (let i = 0; i < 18; i++) {
      setTimeout(spawnHeart, i * 60);
    }

    setTimeout(() => {
      finalMessage.classList.add('is-visible');
    }, 600);
  });

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
})();

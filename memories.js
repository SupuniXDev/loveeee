/* ============================================================
   PART 7 — PHOTOS / TIMELINE / MEMORIES
   ============================================================ */
(function () {
  const timeline = document.getElementById('timeline');
  const daysCounter = document.getElementById('daysCounter');
  if (!timeline) return;

  // ---- Days together counter ----
  function updateDaysCounter() {
    const start = new Date(CONFIG.startDate + 'T00:00:00');
    const now = new Date();
    const diffMs = now - start;
    const days = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    daysCounter.innerHTML = `<strong>${days}</strong> days together, and counting`;
  }
  updateDaysCounter();

  // ---- Build timeline entries from CONFIG.memories ----
  CONFIG.memories.forEach((mem, i) => {
    const entry = document.createElement('div');
    entry.className = 'timeline-entry';

    const tilt = (i % 2 === 0 ? -1 : 1) * (2 + Math.random() * 2);

    entry.innerHTML = `
      <span class="timeline-entry__dot" aria-hidden="true"></span>
      <div class="polaroid" style="--tilt:${tilt}deg">
        <div class="polaroid__photo${mem.photo ? '' : ' is-placeholder'}"
             style="${mem.photo ? `background-image:url('${mem.photo}')` : ''}"></div>
        <p class="polaroid__caption">${mem.caption || ''}</p>
      </div>
      <div class="timeline-entry__text">
        <p class="timeline-entry__date">${mem.date}</p>
        <h3 class="timeline-entry__title">${mem.title}</h3>
        <p class="timeline-entry__desc">${mem.desc}</p>
      </div>
    `;
    timeline.appendChild(entry);
  });

  // ---- Scroll reveal ----
  const entries = timeline.querySelectorAll('.timeline-entry');
  const observer = new IntersectionObserver((items) => {
    items.forEach(item => {
      if (item.isIntersecting) {
        item.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.25 });

  entries.forEach(el => observer.observe(el));
})();

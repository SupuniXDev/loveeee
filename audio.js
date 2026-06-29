/* ============================================================
   MUSIC SYSTEM
   ============================================================ */
(function () {
  const audio = document.getElementById('bgMusic');
  const toggle = document.getElementById('musicToggle');
  let userPaused = false;

  function play() {
    audio.volume = 0.55;
    audio.play().then(() => {
      toggle.setAttribute('aria-pressed', 'true');
    }).catch(() => {
      // Autoplay blocked — wait for first interaction
      toggle.setAttribute('aria-pressed', 'false');
    });
  }

  function pause() {
    audio.pause();
    toggle.setAttribute('aria-pressed', 'false');
  }

  toggle.addEventListener('click', () => {
    if (audio.paused) {
      userPaused = false;
      play();
    } else {
      userPaused = true;
      pause();
    }
  });

  // Try to start music on first meaningful interaction (mailbox tap),
  // since browsers block unprompted autoplay with sound.
  window.__startMusicOnFirstInteraction = function () {
    if (!userPaused && audio.paused) {
      play();
    }
  };
})();

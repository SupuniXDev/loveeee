/* ============================================================
   MAIN — global init
   ============================================================ */
(function () {
  // Subtle scroll cue appears on the very first scene after a short delay,
  // hinting that the page is scrollable even before the mailbox is tapped.
  const firstCue = document.querySelector('#scene-mailbox .scroll-cue');
  if (firstCue) {
    setTimeout(() => firstCue.classList.add('is-visible'), 2200);
  }

  // Warn (console only) if the audio file is missing, so it's easy to debug.
  const audio = document.getElementById('bgMusic');
  audio.addEventListener('error', () => {
    console.warn(
      '[Love Letter] Music file not found at assets/audio/every-breath-you-take.mp3.\n' +
      'Add your own audio file at that path (any common format), or update the <source> tag in index.html.'
    );
  });
})();

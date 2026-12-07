'use strict';

const settings = {
  overhead: { label: 'Overhead', aspect: '16:9' },
  player: { label: 'Performer’s view', aspect: '16:9' },
  side: { label: 'Vertical side', aspect: '9:16' },
};
const buttons = [...document.querySelectorAll('[data-camera]')];
const player = document.querySelector('#zoo-video');
const caption = document.querySelector('#camera-label');

let activeCamera = 'overhead';
let loading = false;
let position = 0;
let resume = false;

for (const button of buttons) {
  button.addEventListener('click', () => {
    const camera = button.dataset.camera;
    if (camera === activeCamera) return;
    if (!loading) {
      position = player.ended ? 0 : player.currentTime;
      resume = !player.paused && !player.ended;
    }

    loading = true;
    activeCamera = camera;
    const { label, aspect } = settings[camera];
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    caption.textContent = `${label} · ${aspect}`;
    player.setAttribute('aria-label', `Zoo, ${label.toLowerCase()}`);

    player.pause();
    player.poster = `zoo-${camera}.jpg`;
    player.onloadedmetadata = () => {
      if (camera !== activeCamera) return;
      loading = false;
      player.currentTime = Math.min(position, Math.max(0, player.duration - 0.05));
      if (resume) player.play().catch(() => {});
    };
    player.src = `zoo-${camera}.mp4`;
  });
}

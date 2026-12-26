const video = document.getElementById('weddingVideo');
const hint = document.getElementById('videoHint');

video.addEventListener('play', () => {
  hint.textContent = 'Disfruta este recuerdo';
});
video.addEventListener('ended', () => {
  hint.textContent = 'Un recuerdo que permanecerá con nosotros';
});

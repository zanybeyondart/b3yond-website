const dialog = document.querySelector('dialog');
const links = [...document.querySelectorAll('.print')];
let current = 0;

function showPhoto(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  const image = dialog.querySelector('img');
  image.src = link.href;
  image.alt = link.querySelector('img').alt;
  dialog.querySelector('p').textContent = image.alt;
}
if (typeof dialog.showModal === 'function') {
  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      dialog.showModal();
    });
  });
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.querySelector('.prev').onclick = () => showPhoto(current - 1);
  dialog.querySelector('.next').onclick = () => showPhoto(current + 1);
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  };
  let start;
  dialog.ontouchstart = event => { start = event.touches[0].clientX; };
  dialog.ontouchend = event => {
    const delta = event.changedTouches[0].clientX - start;
    if (Math.abs(delta) > 55) showPhoto(current + (delta < 0 ? 1 : -1));
  };
}
const videoSection = document.querySelector('#video');
const tabs = document.querySelectorAll('nav a');
function updateTabs() {
  const videoActive = videoSection.getBoundingClientRect().top < innerHeight * 0.45;
  tabs[0].classList.toggle('active', !videoActive);
  tabs[1].classList.toggle('active', videoActive);
}
window.addEventListener('scroll', updateTabs, {passive:true});
updateTabs();

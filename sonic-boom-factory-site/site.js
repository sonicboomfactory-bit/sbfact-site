// Visionneuse des captures : la page reste complète sans ce script.
const v = document.querySelector('.visionneuse');
if (v && v.showModal) {
  const grands = [...document.querySelectorAll('[data-grand]')], im = v.querySelector('img');
  let i = 0;
  const voir = n => { i = (n + grands.length) % grands.length; im.src = grands[i].dataset.grand; im.alt = grands[i].querySelector('img').alt; };
  grands.forEach((b, n) => b.addEventListener('click', () => { voir(n); v.showModal(); }));
  v.querySelector('.v-f').addEventListener('click', () => v.close());
  v.querySelector('.v-p').addEventListener('click', () => voir(i - 1));
  v.querySelector('.v-s').addEventListener('click', () => voir(i + 1));
  v.addEventListener('click', e => { if (e.target === v) v.close(); });
  v.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') voir(i - 1); if (e.key === 'ArrowRight') voir(i + 1); });
}

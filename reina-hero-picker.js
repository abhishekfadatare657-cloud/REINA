(() => {
  const picker = document.getElementById('reinaHeroPicker');
  const button = document.getElementById('chooseReinaHero');
  const image = document.getElementById('reinaHeroImage');
  if (!picker || !button || !image) return;
  const key = 'reina_custom_hero_banner_v1';
  try {
    const saved = localStorage.getItem(key);
    if (saved) image.src = saved;
  } catch (_) {}
  button.addEventListener('click', () => picker.click());
  picker.addEventListener('change', () => {
    const file = picker.files && picker.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result || '');
      image.src = data;
      try { localStorage.setItem(key, data); }
      catch (_) { alert('This image is too large for browser storage. Choose a smaller image.'); }
    };
    reader.readAsDataURL(file);
  });
})();
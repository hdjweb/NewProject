// 🔘 Seleziona gli elementi dal DOM
const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('sideMenu');

// ✅ Apri/chiudi il menù con il pulsante ☰
toggle.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});

// ✅ Chiudi il menù cliccando su un link interno
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.add('hidden');
  });
});

// ✅ Chiudi il menù cliccando fuori dal menù e dal pulsante
document.addEventListener('click', (e) => {
  const isClickInsideMenu = menu.contains(e.target);
  const isClickOnToggle = toggle.contains(e.target);
  if (!isClickInsideMenu && !isClickOnToggle) {
    menu.classList.add('hidden');
  }
});

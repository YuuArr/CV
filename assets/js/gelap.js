// Ketik bergantian peran yang dicari; diam bila pengguna memilih gerak minimal.
(() => {
  const el = document.querySelector('.type');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const roles = el.dataset.roles.split('|');
  let r = 0, i = roles[0].length, del = true;
  const tick = () => {
    const word = roles[r];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    let wait = del ? 35 : 70;
    if (!del && i === word.length) { del = true; wait = 1800; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2200);
})();

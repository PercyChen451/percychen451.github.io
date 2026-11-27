// Lightbox: any image with class "zoom" opens full screen
(function () {
  var lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');

  function close() { lb.classList.remove('open'); }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('zoom')) {
      lbImg.src = t.currentSrc || t.src;
      lbImg.alt = t.alt || '';
      lb.classList.add('open');
    }
  });
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // Back to top
  var btn = document.createElement('button');
  btn.id = 'toTop';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.textContent = '↑';
  document.body.appendChild(btn);
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () {
    btn.style.display = (window.scrollY > 400) ? 'block' : 'none';
  }, { passive: true });
})();

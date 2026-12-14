// Mobile menu toggle
(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('.menu-btn');
  if (!header || !btn) return;
  btn.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  header.querySelectorAll('.main-nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      header.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();

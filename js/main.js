document.addEventListener('DOMContentLoaded', function () {
  var header = document.getElementById('mainHeader');
  if (!header) return;

  function toggleHeader() {
    if (window.scrollY > 100) {
      header.classList.add('is-visible');
    } else {
      header.classList.remove('is-visible');
    }
  }

  toggleHeader();
  window.addEventListener('scroll', toggleHeader, { passive: true });
});

(function () {
  "use strict";
  var track = document.getElementById('track');
  var tabs = document.querySelectorAll('.tab-btn');
  var dots = document.querySelectorAll('.dot');
  var total = 3;
  var current = 0;
  var startX = 0, deltaX = 0, dragging = false;

  function render() {
    track.style.transform = 'translateX(' + (-current * (100 / total)) + '%)';
    tabs.forEach(function (t, i) {
      t.classList.toggle('active', i === current);
      t.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
    dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
  }

  function goTo(i) {
    current = Math.max(0, Math.min(total - 1, i));
    render();
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () { goTo(parseInt(btn.dataset.i, 10)); });
  });
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () { goTo(parseInt(dot.dataset.i, 10)); });
  });

  // Touch swipe
  track.addEventListener('touchstart', function (e) {
    dragging = true;
    startX = e.touches[0].clientX;
    track.style.transition = 'none';
  }, { passive: true });

  track.addEventListener('touchmove', function (e) {
    if (!dragging) return;
    deltaX = e.touches[0].clientX - startX;
    var basePct = -current * (100 / total);
    var dragPct = (deltaX / window.innerWidth) * (100 / total);
    track.style.transform = 'translateX(' + (basePct + dragPct) + '%)';
  }, { passive: true });

  track.addEventListener('touchend', function () {
    dragging = false;
    track.style.transition = '';
    if (Math.abs(deltaX) > 60) {
      if (deltaX < 0 && current < total - 1) current++;
      else if (deltaX > 0 && current > 0) current--;
    }
    deltaX = 0;
    render();
  });

  // Keyboard accessibility
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft') goTo(current - 1);
  });

  render();
})();

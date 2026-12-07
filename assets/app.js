/* LIMARC · tiny site script */
(function () {
  'use strict';

  // 年份
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // 滚动进入动画
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { io.observe(el); });
  }

  // 导航滚动状态
  var nav = document.querySelector('.nav');
  var onScroll = function () {
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 彩蛋：连续输入 limarc，屏幕底部跑过一只吃豆人
  var code = 'limarc';
  var buf = '';
  var running = false;

  function runPac() {
    if (running) return;
    running = true;

    var el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = [
      'position:fixed',
      'left:-80px',
      'bottom:18%',
      'width:46px',
      'height:46px',
      'z-index:999',
      'pointer-events:none',
      'border-radius:50%',
      'background:conic-gradient(from 109deg,#ffe600 0 322deg,transparent 0)',
      'filter:drop-shadow(0 0 14px rgba(255,230,0,.7))',
      'transition:left 1.9s cubic-bezier(.3,.7,.4,1)'
    ].join(';');

    document.body.appendChild(el);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.left = 'calc(100% + 40px)';
      });
    });

    setTimeout(function () {
      el.remove();
      running = false;
    }, 2200);
  }

  window.addEventListener('keydown', function (e) {
    if (e.key && e.key.length === 1) {
      buf = (buf + e.key.toLowerCase()).slice(-code.length);
      if (buf === code) {
        buf = '';
        runPac();
      }
    }
  });
})();

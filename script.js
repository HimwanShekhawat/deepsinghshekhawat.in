/* ============================================
   DEEP SINGH SHEKHAWAT — JAL PRAHARI
   Language Switcher + Mobile Menu Script
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ---- LANGUAGE SWITCHER ----
  // Remember chosen language across pages
  const savedLang = localStorage.getItem('dss-lang') || 'en';
  setLanguage(savedLang, false);

  function setLanguage(lang, save) {
    if (lang === 'hi') {
      document.body.classList.add('hindi');
    } else {
      document.body.classList.remove('hindi');
    }

    // Update all toggle buttons (desktop + mobile)
    document.querySelectorAll('[data-lang-en]').forEach(function (btn) {
      btn.classList.toggle('active', lang === 'en');
    });
    document.querySelectorAll('[data-lang-hi]').forEach(function (btn) {
      btn.classList.toggle('active', lang === 'hi');
    });

    if (save !== false) {
      localStorage.setItem('dss-lang', lang);
    }
  }

  // Desktop toggle
  var btnEn = document.getElementById('btn-en');
  var btnHi = document.getElementById('btn-hi');
  if (btnEn) btnEn.addEventListener('click', function () { setLanguage('en', true); });
  if (btnHi) btnHi.addEventListener('click', function () { setLanguage('hi', true); });

  // Mobile toggle
  var mBtnEn = document.getElementById('m-btn-en');
  var mBtnHi = document.getElementById('m-btn-hi');
  if (mBtnEn) mBtnEn.addEventListener('click', function () { setLanguage('en', true); });
  if (mBtnHi) mBtnHi.addEventListener('click', function () { setLanguage('hi', true); });

  // ---- MOBILE HAMBURGER MENU ----
  var hamburger = document.querySelector('.hamburger');
  var mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('open');
      if (isOpen) {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden'; // prevent scroll when menu open
      } else {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

});

// ====== RUNTIME ======
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// ====== POPULATE URLs ======
// App Store links
document.querySelectorAll('a[href*="apps.apple.com"]').forEach(el => {
  el.href = urls.appStore;
});
document.querySelectorAll('a[href*="play.google.com"]').forEach(el => {
  el.href = urls.googlePlay;
});

// Logo images
document.querySelectorAll('img[alt="eMoyka"]').forEach(el => {
  if (el.src.includes('logo.webp')) {
    el.src = urls.logo;
  }
});

// QR Code image
document.querySelectorAll('img[alt="QR Code"]').forEach(el => {
  el.src = urls.qrCode;
});

// Privacy Policy link
document.querySelectorAll('a[href*="privacy-policy"]').forEach(el => {
  el.href = urls.privacyPolicy;
});

// Support email
document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
  el.href = urls.supportEmail;
});

// Social media links
document.querySelectorAll('a[href*="facebook.com"]').forEach(el => {
  el.href = urls.facebook;
});
document.querySelectorAll('a[href*="instagram.com"]').forEach(el => {
  el.href = urls.instagram;
});
document.querySelectorAll('a[href*="tiktok.com"]').forEach(el => {
  el.href = urls.tiktok;
});

// Favicon
const favicon = document.querySelector('link[rel="icon"]');
if (favicon) {
  favicon.href = urls.logo;
}


// ====== SMOOTH IMAGE LOADING ======
// Handle images that may have already loaded
document.querySelectorAll('img').forEach(img => {
  if (img.complete && img.naturalHeight !== 0) {
    img.classList.add('loaded');
    if (img.closest('.qr-code')) {
      img.closest('.qr-code')?.classList.remove('loading');
    }
  }
});

const bubbles = document.getElementById('bubbles');
if (bubbles) {
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.className = 'bubble';
    s.style.left = ((i * 11) % 100) + '%';
    s.style.animationDelay = ((i % 6) * 0.7) + 's';
    s.style.animationDuration = (7 + (i % 5)) + 's';
    bubbles.appendChild(s);
  }
  console.assert(bubbles.children.length > 0, '[SelfTest] bubbles not rendered');
}

const langDropdown = document.getElementById('lang-dropdown');
const langDropdownBtn = document.getElementById('lang-dropdown-btn');
const langDropdownMenu = document.getElementById('lang-dropdown-menu');
const langCurrent = document.getElementById('lang-current');

const setLang = (lang) => {
  localStorage.setItem('emoyka-lang', lang);
  const t = translations[lang] || translations.en;
  document.documentElement.lang = lang;

  // Update current language display
  langCurrent.textContent = langLabels[lang] || 'EN';

  // Update active state in dropdown
  langDropdownMenu.querySelectorAll('.lang-dropdown-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-lang') === lang) {
      item.classList.add('active');
    }
  });

  // Close dropdown
  langDropdownBtn.classList.remove('open');
  langDropdownMenu.classList.remove('open');
  langDropdownBtn.setAttribute('aria-expanded', 'false');

  // Smooth transition: fade out, update, fade in
  const i18nElements = document.querySelectorAll('[data-i18n]');
  i18nElements.forEach(el => {
    el.classList.add('i18n-fade-out');
  });

  setTimeout(() => {
    i18nElements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && t[key] != null) el.textContent = t[key];
      el.classList.remove('i18n-fade-out');
      el.classList.add('i18n-fade-in');
    });

    // Remove fade-in class after animation completes
    setTimeout(() => {
      i18nElements.forEach(el => el.classList.remove('i18n-fade-in'));
    }, 300);
  }, 150);
};

// Toggle dropdown
langDropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = langDropdownMenu.classList.contains('open');
  if (isOpen) {
    langDropdownBtn.classList.remove('open');
    langDropdownMenu.classList.remove('open');
    langDropdownBtn.setAttribute('aria-expanded', 'false');
  } else {
    langDropdownBtn.classList.add('open');
    langDropdownMenu.classList.add('open');
    langDropdownBtn.setAttribute('aria-expanded', 'true');
  }
});

// Handle language selection
langDropdownMenu.querySelectorAll('.lang-dropdown-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    const lang = item.getAttribute('data-lang');
    if (lang) setLang(lang);
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!langDropdown.contains(e.target)) {
    langDropdownBtn.classList.remove('open');
    langDropdownMenu.classList.remove('open');
    langDropdownBtn.setAttribute('aria-expanded', 'false');
  }
});

// Initialize with saved language
const saved = localStorage.getItem('emoyka-lang');
const initialLang = saved === 'ru' || saved === 'az' || saved === 'en' ? saved : 'en';
setLang(initialLang);

// ====== SELF TESTS ======
(function runSelfTests() {
  try {
    const keys = o => Object.keys(o).sort().join('|');
    console.assert(keys(translations.ru) === keys(translations.az) && keys(translations.az) === keys(translations.en), '[SelfTest] RU/AZ/EN translation keys mismatch');
    console.assert(localStorage.getItem('emoyka-lang') != null, '[SelfTest] language persisted');
    console.assert(document.querySelectorAll('#how .card').length === 4, '[SelfTest] should have 4 steps');
    console.assert(document.getElementById('lang-dropdown'), '[SelfTest] top-right lang dropdown missing');
    // Coming soon badge present in hero
    console.assert(document.querySelector('.app-stores'), '[SelfTest] app stores section missing');
  } catch (e) {
    console.warn('[SelfTest] failed', e)
  }
})();

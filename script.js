/* ==========================================================================
   ПАРЕНИЕ · JavaScript
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1) Фиксация навигации при скролле
  // --------------------------------------------------------------------------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --------------------------------------------------------------------------
  // 2) Плавный скролл по якорям
  // --------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3) Появление элементов при скролле (IntersectionObserver)
  // --------------------------------------------------------------------------
  const revealSelectors = [
    '.pain__card',
    '.dir',
    '.how__step',
    '.trainer',
    '.gallery__item',
    '.review',
    '.faq__item',
    '.pain__head',
    '.directions__head',
    '.how__head',
    '.trainers__head',
    '.gallery__head',
    '.reviews__head',
    '.faq__head',
    '.final-cta__inner',
    '.lead__text',
    '.lead__form'
  ];

  const revealEls = document.querySelectorAll(revealSelectors.join(','));
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(i * 50, 400)}ms`;
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // --------------------------------------------------------------------------
  // 4) Мобильное меню (бургер)
  // --------------------------------------------------------------------------
  const burger = document.getElementById('burger');
  const menu = document.querySelector('.nav__menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      menu.classList.toggle('open');
      burger.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        menu.classList.remove('open');
        burger.classList.remove('open');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5) Маска для телефона
  // --------------------------------------------------------------------------
  const phoneInput = document.querySelector('input[type="tel"]');
  if (phoneInput) {
    const formatPhone = (value) => {
      let digits = value.replace(/\D/g, '');
      if (digits.startsWith('8')) digits = '7' + digits.slice(1);
      if (!digits.startsWith('7')) digits = '7' + digits;
      digits = digits.slice(0, 11);

      let out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) out += ')';
      if (digits.length >= 4) out += ' ' + digits.slice(4, 7);
      if (digits.length >= 7) out += '-' + digits.slice(7, 9);
      if (digits.length >= 9) out += '-' + digits.slice(9, 11);
      return out;
    };

    phoneInput.addEventListener('input', (e) => {
      e.target.value = formatPhone(e.target.value);
    });
    phoneInput.addEventListener('focus', (e) => {
      if (!e.target.value) e.target.value = '+7 ';
    });
    phoneInput.addEventListener('blur', (e) => {
      if (e.target.value === '+7 ' || e.target.value === '+7') e.target.value = '';
    });
  }

  // --------------------------------------------------------------------------
  // 6) Отправка формы (демо — подключите сюда свой endpoint)
  // --------------------------------------------------------------------------
  const form = document.getElementById('leadForm');
  const success = document.getElementById('leadSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();

      if (!name || name.length < 2) {
        form.name.focus();
        shake(form.name);
        return;
      }
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 11) {
        form.phone.focus();
        shake(form.phone);
        return;
      }

      const data = {
        name,
        phone,
        direction: form.direction.value,
        source: 'landing',
        timestamp: new Date().toISOString()
      };

      // TODO: Замените на реальную отправку в вашу CRM / Telegram / email
      // Пример Telegram-бота:
      // fetch(`https://api.telegram.org/bot<TOKEN>/sendMessage`, {
      //   method: 'POST',
      //   headers: {'Content-Type': 'application/json'},
      //   body: JSON.stringify({
      //     chat_id: '<CHAT_ID>',
      //     text: `Новая заявка:\nИмя: ${data.name}\nТелефон: ${data.phone}\nНаправление: ${data.direction}`
      //   })
      // });
      console.log('Lead submitted:', data);

      success.classList.add('show');
      form.reset();

      // Аналитика
      if (window.ym) window.ym(0, 'reachGoal', 'LEAD_CALLBACK_REQUEST');
      if (window.gtag) window.gtag('event', 'generate_lead');
    });
  }

  function shake(el) {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'shake 0.4s';
    el.style.borderColor = '#5c6c5e';
    setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 600);
  }

  // Дополнительные стили для анимаций, создаваемых из JS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-8px); }
      75% { transform: translateX(8px); }
    }
    .nav__menu.open {
      display: flex !important;
      position: fixed;
      top: 72px;
      left: 0;
      right: 0;
      flex-direction: column;
      background: var(--cream);
      padding: 24px;
      gap: 20px;
      border-top: 1px solid var(--line);
      box-shadow: var(--shadow-md);
    }
    .nav__menu.open a {
      padding: 8px 0;
      font-size: 16px;
    }
    .nav__burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .nav__burger.open span:nth-child(2) { opacity: 0; }
    .nav__burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  `;
  document.head.appendChild(style);

  // --------------------------------------------------------------------------
  // 7) Анимация появления бейджа в hero
  // --------------------------------------------------------------------------
  const badge = document.querySelector('.hero__badge');
  if (badge) {
    badge.style.opacity = '0';
    badge.style.transform = 'scale(0.5) rotate(0deg)';
    setTimeout(() => {
      badge.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.2, 1.3, 0.5, 1)';
      badge.style.opacity = '1';
      badge.style.transform = '';
    }, 600);
  }

  // --------------------------------------------------------------------------
  // 8а) Стек-эффект для pain__card на мобиле
  // --------------------------------------------------------------------------
  const setupStickyStack = () => {
    const isMobile = () => window.innerWidth <= 480;

    const applyStack = (items) => {
      if (!isMobile()) {
        items.forEach(c => { c.style.transform = ''; });
        return;
      }
      items.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const navH = 80;
        const stuck = navH - rect.top;
        if (stuck > 0 && i < items.length - 1) {
          const progress = Math.min(stuck / rect.height, 1);
          const scale = 1 - progress * 0.06;
          card.style.transform = `scale(${scale})`;
        } else {
          card.style.transform = '';
        }
      });
    };

    const painCards = Array.from(document.querySelectorAll('.pain__card'));
    const howSteps = Array.from(document.querySelectorAll('.how__step'));
    const galleryItems = Array.from(document.querySelectorAll('.gallery__item'));

    const onStickyScroll = () => {
      applyStack(painCards);
      applyStack(howSteps);
      applyStack(galleryItems);
    };

    window.addEventListener('scroll', onStickyScroll, { passive: true });
    window.addEventListener('resize', onStickyScroll, { passive: true });
    onStickyScroll();
  };
  setupStickyStack();

  // --------------------------------------------------------------------------
  // 8) Подсветка активной ссылки в меню при скролле
  // --------------------------------------------------------------------------
  const sections = ['directions', 'why', 'trainers', 'gallery', 'reviews', 'faq']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const navLinks = {};
  document.querySelectorAll('.nav__menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) navLinks[href.slice(1)] = a;
  });

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        const link = navLinks[id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.values(navLinks).forEach(l => l.style.color = '');
          link.style.color = 'var(--sage)';
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(s => sectionObserver.observe(s));
  }

})();

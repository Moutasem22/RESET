/* =========================================================
   RESET — Main JS
   Navigation, scroll animations, cursor glow, contact form
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Year in footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Page loader ---------- */
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => { if (loader) loader.classList.add('hidden'); }, 300);
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // Back to top button
    if (window.scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
  });

  // close mobile nav when a link is clicked
  document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mainNav.classList.remove('active');
    });
  });

  /* ---------- Active nav link highlight on scroll ---------- */
  const sections = document.querySelectorAll('main section, main#home');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  document.querySelectorAll('section[id], main#home').forEach(sec => sectionObserver.observe(sec));

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  // Safety fallback: reveal anything already in (or near) the viewport immediately,
  // and guarantee nothing stays hidden forever even if IntersectionObserver
  // never fires (e.g. automated/headless captures, very fast scrolling).
  const revealIfClose = () => {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.classList.add('in-view');
      }
    });
  };
  revealIfClose();
  window.addEventListener('scroll', revealIfClose, { passive: true });
  window.addEventListener('resize', revealIfClose);
  setTimeout(() => revealEls.forEach(el => el.classList.add('in-view')), 3000);

  /* ---------- Cursor glow (desktop only) ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  if (window.matchMedia('(min-width: 992px)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  }

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('.btn-submit');
      const btnText = submitBtn.querySelector('.btn-text');
      const originalText = btnText.textContent;

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = 'Please fill in your name, email and message.';
        statusEl.className = 'form-status error';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        statusEl.textContent = 'Please enter a valid email address.';
        statusEl.className = 'form-status error';
        return;
      }

      submitBtn.disabled = true;
      btnText.textContent = 'Sending...';
      statusEl.textContent = '';
      statusEl.className = 'form-status';

      try {
        const response = await fetch('tables/contact_messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone,
            subject: subject || 'New message from website',
            message,
            status: 'new'
          })
        });

        if (!response.ok) throw new Error('Request failed');

        statusEl.textContent = 'Thank you! Your message has been sent. We will get back to you soon.';
        statusEl.className = 'form-status success';
        form.reset();
      } catch (err) {
        statusEl.textContent = 'Something went wrong. Please email us directly at Info@reset-eg.com';
        statusEl.className = 'form-status error';
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = originalText;
      }
    });
  }

});

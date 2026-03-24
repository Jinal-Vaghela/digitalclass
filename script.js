// ======================================
// DIGITAL MARKETING WEBINAR — SCRIPT.JS
// ======================================

// ---------- SCROLL REVEAL ANIMATION ----------
function revealOnScroll() {
  const elements = document.querySelectorAll(
    '.step-card, .benefit-card, .learn-item, .testimonial-card, .faq-item, .who-card, .mentor-credentials li, .video-placeholder'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  elements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ---------- FAQ ACCORDION ----------
function toggleFaq(btn) {
  const item = btn.parentElement;
  const answer = item.querySelector('.faq-answer');
  const isOpen = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-answer').forEach((a) => a.classList.remove('open'));
  document.querySelectorAll('.faq-question').forEach((q) => q.classList.remove('active'));

  // Open clicked
  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('active');
    // Smooth scroll into view
    setTimeout(() => {
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
}

// ---------- STICKY CTA VISIBILITY ----------
function handleStickyVisibility() {
  const stickyCta = document.getElementById('sticky-cta');
  const hero = document.querySelector('.hero-section');
  if (!stickyCta || !hero) return;

  const heroBottom = hero.getBoundingClientRect().bottom;
  if (heroBottom < 0) {
    stickyCta.style.display = 'block';
  } else {
    stickyCta.style.display = 'none';
  }
}

// ---------- REGISTRATION FORM SUBMIT ----------
function handleSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById('reg-submit-btn');
  const originalText = btn.innerHTML;

  // Loading state
  btn.innerHTML = '⏳ Registering...';
  btn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;

    // Show success modal
    document.getElementById('success-modal').style.display = 'flex';

    // Reset form
    document.getElementById('registration-form-el').reset();
  }, 1500);
}

// ---------- CLOSE MODAL ----------
function closeModal() {
  document.getElementById('success-modal').style.display = 'none';
}

// Close modal on overlay click
document.addEventListener('click', function (e) {
  const modal = document.getElementById('success-modal');
  if (e.target === modal) closeModal();
});

// ---------- VIDEO PLAY BUTTON ----------
function toggleVideo() {
  const playBtn = document.getElementById('play-btn-hero');
  const img = document.querySelector('.hero-img');

  if (playBtn && img) {
    playBtn.style.display = 'none';
    img.style.filter = 'brightness(0.4)';

    // Show a fake "playing" state
    const playingText = document.createElement('div');
    playingText.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: #00d4aa;
      font-family: 'Outfit', sans-serif;
      font-size: 1.2rem;
      font-weight: 700;
      text-align: center;
      animation: pulse 1.5s infinite;
    `;
    playingText.innerHTML = '📺 LIVE WEBINAR PREVIEW<br/><small style="font-size:0.8rem;color:#94a3b8;font-weight:400">Register to watch the full session</small>';
    document.querySelector('.video-wrapper').appendChild(playingText);
  }
}

// ---------- SMOOTH NUMBER COUNT ANIMATION ----------
function animateNumbers() {
  const stats = [
    { selector: '.stat-webinars', target: 500, suffix: '+' },
    { selector: '.stat-students', target: 50000, suffix: '+' },
    { selector: '.stat-participants', target: 350000, suffix: '+' },
  ];

  stats.forEach(({ selector, target, suffix }) => {
    const el = document.querySelector(selector);
    if (!el) return;

    let current = 0;
    const increment = Math.ceil(target / 80);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString() + suffix;
    }, 20);
  });
}

// ---------- BUTTON RIPPLE EFFECT ----------
function addRippleEffect() {
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s linear;
        pointer-events: none;
      `;

      // Inject ripple animation CSS if not already added
      if (!document.getElementById('ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }`;
        document.head.appendChild(style);
      }

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ---------- HEADER BACKGROUND ON SCROLL ----------
function handleAnnouncementScroll() {
  const bar = document.querySelector('.announcement-bar');
  if (!bar) return;
  if (window.scrollY > 200) {
    bar.style.background = 'linear-gradient(135deg, rgba(13,27,46,0.95), rgba(7,18,38,0.95))';
  } else {
    bar.style.background = '';
  }
}

// ---------- SCROLL PROGRESS BAR ----------
function createScrollProgress() {
  const progress = document.createElement('div');
  progress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #00d4aa, #6366f1);
    z-index: 9999;
    width: 0%;
    transition: width 0.1s ease;
  `;
  document.body.prepend(progress);

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progress.style.width = scrolled + '%';
  });
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
  addRippleEffect();
  createScrollProgress();
  handleStickyVisibility();

  window.addEventListener('scroll', () => {
    handleStickyVisibility();
    handleAnnouncementScroll();
  });

  // Keyboard: close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});

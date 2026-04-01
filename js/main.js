// ===== Hero Slider =====
const heroSlider = {
  currentSlide: 0,
  slides: null,
  dots: null,
  slider: null,
  interval: null,

  init() {
    this.slider = document.querySelector('.hero-slider');
    this.slides = document.querySelectorAll('.hero-slide');
    this.dots = document.querySelectorAll('.hero-dot');
    if (!this.slides.length) return;

    this.dots.forEach((dot, i) => {
      dot.addEventListener('click', () => this.goTo(i));
    });

    document.querySelector('.hero-arrow.prev')?.addEventListener('click', () => this.prev());
    document.querySelector('.hero-arrow.next')?.addEventListener('click', () => this.next());

    this.autoPlay();
  },

  goTo(index) {
    this.currentSlide = index;
    this.slider.style.transform = `translateX(-${index * 100}%)`;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === index));
  },

  next() {
    this.goTo((this.currentSlide + 1) % this.slides.length);
  },

  prev() {
    this.goTo((this.currentSlide - 1 + this.slides.length) % this.slides.length);
  },

  autoPlay() {
    this.interval = setInterval(() => this.next(), 5000);
    this.slider?.closest('.hero')?.addEventListener('mouseenter', () => clearInterval(this.interval));
    this.slider?.closest('.hero')?.addEventListener('mouseleave', () => {
      this.interval = setInterval(() => this.next(), 5000);
    });
  }
};

// ===== Search Modal =====
function initSearch() {
  const searchBtn = document.querySelector('.search-btn');
  const searchModal = document.querySelector('.search-modal');
  if (!searchBtn || !searchModal) return;

  searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    searchModal.querySelector('input')?.focus();
  });

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) searchModal.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') searchModal.classList.remove('active');
  });
}

// ===== Cart Drawer =====
function initCart() {
  const cartBtn = document.querySelector('.cart-btn');
  const cartDrawer = document.querySelector('.cart-drawer');
  const cartOverlay = document.querySelector('.cart-overlay');
  const closeCart = document.querySelector('.close-cart');

  function openCart() {
    cartDrawer?.classList.add('active');
    cartOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    cartDrawer?.classList.remove('active');
    cartOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  cartBtn?.addEventListener('click', openCart);
  closeCart?.addEventListener('click', closeCartDrawer);
  cartOverlay?.addEventListener('click', closeCartDrawer);
}

// ===== Mobile Nav =====
function initMobileNav() {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeNav = document.querySelector('.close-mobile-nav');
  const cartOverlay = document.querySelector('.cart-overlay');

  function openNav() {
    mobileNav?.classList.add('active');
    cartOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeNavFn() {
    mobileNav?.classList.remove('active');
    cartOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggle?.addEventListener('click', openNav);
  closeNav?.addEventListener('click', closeNavFn);
  cartOverlay?.addEventListener('click', closeNavFn);

  // Submenu toggles
  document.querySelectorAll('.mobile-nav-links > li > a').forEach(link => {
    const submenu = link.nextElementSibling;
    if (submenu?.classList.contains('mobile-submenu')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        submenu.classList.toggle('active');
        link.querySelector('.toggle-icon')?.classList.toggle('rotated');
      });
    }
  });
}

// ===== Back to Top =====
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== Scroll Reveal Animations =====
function initScrollReveal() {
  // Add reveal class to sections and elements
  const revealSelectors = [
    '.features-bar .features-grid',
    '.collection-grid .section-title',
    '.collection-grid .section-subtitle',
    '.collection-grid .categories',
    '.featured-products .section-title',
    '.featured-products .section-subtitle',
    '.featured-products .products-grid',
    '.featured-products .view-all-btn',
    '.promo-content',
    '.reviews-header',
    '.reviews-grid',
    '.newsletter h2',
    '.newsletter p',
    '.newsletter-form',
  ];

  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('reveal');
    });
  });

  // Add reveal to individual cards for stagger effect
  document.querySelectorAll('.product-card, .category-card, .review-card, .feature-item').forEach(el => {
    el.classList.add('reveal');
  });

  // Intersection Observer for scroll reveals
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// ===== Parallax on Hero =====
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < hero.offsetHeight) {
      hero.style.transform = `translateY(${scrolled * 0.3}px)`;
      hero.style.opacity = 1 - (scrolled / hero.offsetHeight) * 0.5;
    }
  });
}

// ===== Header Scroll Effect =====
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      header.style.borderBottomColor = 'rgba(205, 255, 0, 0.15)';
    } else {
      header.style.borderBottomColor = '';
    }
    lastScroll = currentScroll;
  });
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  heroSlider.init();
  initSearch();
  initCart();
  initMobileNav();
  initBackToTop();
  initScrollReveal();
  initHeroParallax();
  initHeaderScroll();
});

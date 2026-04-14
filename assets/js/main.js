/**
* Template Name: FolioOne
* Template URL: https://bootstrapmade.com/folioone-bootstrap-portfolio-website-template/
* Updated: Aug 23 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');

  function fillSkillBars(item) {
    let progress = item.querySelectorAll('.progress .progress-bar');
    progress.forEach(el => {
      const targetValue = Number(el.getAttribute('aria-valuenow')) || 0;
      el.style.width = targetValue + '%';
      el.dataset.skillValue = targetValue;
      el.addEventListener('mouseenter', () => {
        el.style.width = (Number(el.dataset.skillValue) || 0) + '%';
      });
      el.addEventListener('mouseleave', () => {
        if (!item.classList.contains('skills-animated')) {
          el.style.width = '0';
        }
      });
    });
    item.classList.add('skills-animated');
  }

  if (typeof Waypoint !== 'undefined' && skillsAnimation.length) {
    skillsAnimation.forEach((item) => {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function(direction) {
          fillSkillBars(item);
        }
      });
    });
  } else if ('IntersectionObserver' in window && skillsAnimation.length) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          fillSkillBars(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    skillsAnimation.forEach(item => {
      observer.observe(item);
    });
  } else {
    window.addEventListener('load', function() {
      skillsAnimation.forEach(item => fillSkillBars(item));
    });
  }

  /**
   * Initiate Pure Counter (if present)
   */
  function initPureCounter() {
    if (typeof PureCounter !== 'undefined' && document.querySelector('.purecounter')) {
      new PureCounter();
    }
  }

  /**
   * Init Swiper sliders
   */
  function initSwiper() {
    if (typeof Swiper === 'undefined') return;

    document.querySelectorAll('.init-swiper').forEach(function(swiperElement) {
      const configElement = swiperElement.querySelector('.swiper-config');
      if (!configElement) return;

      let config;
      try {
        config = JSON.parse(configElement.innerHTML.trim());
      } catch (error) {
        console.warn('Swiper config parse failed', error);
        return;
      }

      new Swiper(swiperElement, config);
    });
  }

  /**
   * Init isotope layout and filters
   */
  function initIsotope() {
    if (typeof Isotope === 'undefined') return;

    document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
      const container = isotopeItem.querySelector('.isotope-container');
      if (!container) return;

      const layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
      const filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
      const sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

      function createIsotope() {
        const initIsotope = new Isotope(container, {
          itemSelector: '.isotope-item',
          layoutMode: layout,
          filter: filter,
          sortBy: sort
        });

        isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
          filters.addEventListener('click', function() {
            const active = isotopeItem.querySelector('.isotope-filters .filter-active');
            if (active) active.classList.remove('filter-active');
            this.classList.add('filter-active');

            initIsotope.arrange({ filter: this.getAttribute('data-filter') });
            if (typeof AOS !== 'undefined') {
              AOS.refresh();
            }
          }, false);
        });
      }

      if (typeof imagesLoaded !== 'undefined') {
        imagesLoaded(container, createIsotope);
      } else {
        createIsotope();
      }
    });
  }

  /**
   * Initiate glightbox
   */
  function initGlightbox() {
    if (typeof GLightbox !== 'undefined' && document.querySelector('.glightbox')) {
      GLightbox({ selector: '.glightbox' });
    }
  }

  window.addEventListener('load', function() {
    initPureCounter();
    initSwiper();
    initIsotope();
    initGlightbox();
  });

})();
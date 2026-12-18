// ==========================================
// Navigation & Header functionality
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
  var navToggle = document.querySelector('.nav-toggle');
  var dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  var overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  var navEl = document.querySelector('.nav');
  if (navEl && navEl.parentNode) {
    navEl.parentNode.insertBefore(overlay, navEl);
  } else {
    document.body.appendChild(overlay);
  }

  function closeAll() {
    document.body.classList.remove('nav-open');
    var navToggleEl = document.querySelector('.nav-toggle');
    if (navToggleEl) {
      navToggleEl.setAttribute('aria-expanded', 'false');
      var icon = navToggleEl.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    }
    overlay.classList.remove('visible');
    dropdownToggles.forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      var parent = btn.closest('.has-dropdown');
      if (parent) parent.classList.remove('open');
    });
  }

  if (navToggle) {
    navToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      document.body.classList.toggle('nav-open', !expanded);
      // swap icon between hamburger and close
      var icon = this.querySelector('i');
      if (icon) {
        if (!expanded) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
      // show overlay when opening
      if (!expanded) {
        overlay.classList.add('visible');
      } else {
        overlay.classList.remove('visible');
      }
    });
  }

  dropdownToggles.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var parent = btn.closest('.has-dropdown');
      if (!parent) return;

      // Close other open dropdowns (accordion behavior on mobile)
      document.querySelectorAll('.has-dropdown.open').forEach(function (p) {
        if (p !== parent) {
          p.classList.remove('open');
          var toggle = p.querySelector('.dropdown-toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });

      var isOpen = parent.classList.contains('open');
      parent.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));

      // If nav is not open on mobile, open it first then expand dropdown
      if (window.innerWidth <= 1024 && !document.body.classList.contains('nav-open')) {
        var navToggleEl = document.querySelector('.nav-toggle');
        if (navToggleEl) {
          navToggleEl.click();
        }
      }
    });
  });

  // Close when clicking the overlay
  overlay.addEventListener('click', function () {
    closeAll();
  });

  // Close when clicking the in-panel close button
  var navCloseBtn = document.querySelector('.nav-close');
  if (navCloseBtn) {
    navCloseBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closeAll();
    });
  }

  // Close on ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAll();
    }
  });

  // Fixed header on scroll
  var header = document.querySelector('.header');
  var scrollThreshold = 200;

  // Services page category switch (Kids / Adults)
  var serviceSwitchButtons = document.querySelectorAll('.services-switch-btn[data-service-target]');
  var servicePanels = document.querySelectorAll('.services-experience-grid[data-services-panel]');

  if (serviceSwitchButtons.length && servicePanels.length) {
    serviceSwitchButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var target = button.getAttribute('data-service-target');

        serviceSwitchButtons.forEach(function (btn) {
          var isActive = btn === button;
          btn.classList.toggle('services-switch-btn-active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });

        servicePanels.forEach(function (panel) {
          var showPanel = panel.getAttribute('data-services-panel') === target;
          panel.classList.toggle('services-experience-grid-active', showPanel);
        });
      });
    });
  }

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('header-fixed');
    } else {
      header.classList.remove('header-fixed');
    }
  }

  // Check on page load
  handleScroll();

  // Check on scroll
  window.addEventListener('scroll', handleScroll);

  // Blog share button
  function copyShareLink(url) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url)
        .then(function () {
          alert('Blog link copied to clipboard.');
        })
        .catch(function () {
          window.prompt('Copy this blog link:', url);
        });
      return;
    }
    window.prompt('Copy this blog link:', url);
  }

  var shareButtons = document.querySelectorAll('.blog-share-btn');
  shareButtons.forEach(function (button) {
    button.addEventListener('click', async function (e) {
      e.preventDefault();

      var heading = document.querySelector('.blog-detail-content h1');
      var shareTitle = heading ? heading.textContent.trim() : document.title;
      var shareUrl = window.location.href;
      var shareText = 'Check out this blog from Forever Smiles.';

      if (navigator.share) {
        try {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            url: shareUrl,
          });
          return;
        } catch (error) {
          if (error && error.name === 'AbortError') {
            return;
          }
        }
      }

      copyShareLink(shareUrl);
    });
  });

  // Hero background image rotator (desktop + mobile)
  var heroBgImg = document.querySelector('.hero-bg-img');
  var heroBgSource = document.querySelector('[data-hero-source]');
  var heroTitle = document.querySelector('.hero-title');
  var heroDescription = document.querySelector('.hero-description');
  if (heroBgImg && heroBgSource && heroTitle && heroDescription) {
    var heroSlides = [
      {
        desktop: './assets/images/homeslider/hero-bg.webp',
        mobile: './assets/images/homeslider/hero-bg-mobile.webp',
        title: 'Forever Smiles<br />-Because Every Smile<br />Deserves Perfection!',
        description: 'Caring for your smile at every stage of life.<br />Your comfort, health, and confidence are our priority.',
      },
      {
        desktop: './assets/images/homeslider/hero-2.webp',
        mobile: './assets/images/homeslider/hero-2-mobile.webp',
        title: 'Forever Smiles <br />- The Garden <br />Dental Clinic',
        description: 'View that calms,Tech that transforms<br />- Your peaceful Dental Haven',
      },
      {
        desktop: './assets/images/homeslider/hero-6.webp',
        mobile: './assets/images/homeslider/hero-6-mobile.webp',
        title: 'Forever Smiles <br />- The Garden <br />Dental Clinic',
        description: 'View that calms,Tech that transforms<br />- Your peaceful Dental Haven',
      },

      {
        desktop: './assets/images/homeslider/hero-4.webp',
        mobile: './assets/images/homeslider/hero-4-mobile.webp',
        title: 'Forever Smiles <br />- The Garden <br />Dental Clinic',
        description: 'View that calms,Tech that transforms<br />- Your peaceful Dental Haven',
      },
      {
        desktop: './assets/images/homeslider/hero-3.webp',
        mobile: './assets/images/homeslider/hero-3-mobile.webp',
        title: 'Forever Smiles <br />- The Garden <br />Dental Clinic',
        description: 'View that calms,Tech that transforms<br />- Your peaceful Dental Haven',
      },
      // {
      //   desktop: './assets/images/homeslider/hero-5.webp',
      //   mobile: './assets/images/homeslider/hero-5-mobile.webp',
      // },

    ];

    var currentSlideIndex = 0;
    var isHeroAnimating = false;
    var fadeDuration = 450;
    var slideInterval = 4500;

    // Preload remaining slides for smooth transitions.
    heroSlides.slice(1).forEach(function (slide) {
      var desktopPreload = new Image();
      desktopPreload.src = slide.desktop;
      var mobilePreload = new Image();
      mobilePreload.src = slide.mobile;
    });

    var goToSlide = function (nextIndex) {
      if (isHeroAnimating) return;
      isHeroAnimating = true;

      var nextSlide = heroSlides[nextIndex];
      heroBgImg.classList.add('hero-bg-fade-out');

      window.setTimeout(function () {
        heroBgImg.src = nextSlide.desktop;
        heroBgSource.srcset = nextSlide.mobile;
        heroTitle.innerHTML = nextSlide.title;
        heroDescription.innerHTML = nextSlide.description;

        heroBgImg.classList.remove('hero-bg-fade-out');

        currentSlideIndex = nextIndex;
        isHeroAnimating = false;
      }, fadeDuration);
    };

    window.setInterval(function () {
      var nextIndex = (currentSlideIndex + 1) % heroSlides.length;
      goToSlide(nextIndex);
    }, slideInterval);
  }

  // Section reveal animations
  function observeSectionReveal(sectionSelector, visibleClass) {
    var section = document.querySelector(sectionSelector);
    if (!section) return;

    var reveal = function () {
      section.classList.add(visibleClass);
    };

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        });
      }, {
        threshold: 0.2,
        rootMargin: '0px 0px -40px 0px',
      });

      observer.observe(section);
    } else {
      reveal();
    }
  }

  observeSectionReveal('.technologies', 'technologies-visible');
  observeSectionReveal('.awards', 'awards-visible');
});

// ==========================================
// jQuery-dependent functionality (Carousels, Before/After, FAQ)
// ==========================================
$(function () {
  // Adult Care Carousel
  $(".adult-care-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: false,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 1 },
      640: { items: 2 },
      1024: { items: 3.5 },
    },
  });

  // Testimonials Carousel
  $(".testimonials-carousel").owlCarousel({
    loop: true,
    margin: 24,
    dots: false,
    nav: false,
    autoplay: true,
    autoplayTimeout: 5000,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 1.3 },
      640: { items: 2.1 },
      1024: { items: 3.2 },
    },
  });

  // About Technologies Carousel
  $(".about-tech-carousel").owlCarousel({
    loop: true,
    margin: 24,
    dots: false,
    nav: true,
    navContainer: ".about-tech-carousel-nav",
    navText: [
      '<i class="fas fa-chevron-left" aria-hidden="true"></i>',
      '<i class="fas fa-chevron-right" aria-hidden="true"></i>',
    ],
    autoplay: true,
    autoplayTimeout: 4500,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 1.06 },
      640: { items: 2.05 },
      1024: { items: 3.05 },
    },
  });

  // Before/After Image Comparison
  const compareRoot = document.querySelector("[data-before-after]");
  if (compareRoot) {
    const compareRange = compareRoot.querySelector(".before-after-range");
    const beforeLayer = compareRoot.querySelector(".before-after-before");
    const divider = compareRoot.querySelector(".before-after-divider");
    const handle = compareRoot.querySelector(".before-after-handle");
    let isDragging = false;

    const updateCompare = (value) => {
      beforeLayer.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
      divider.style.left = `${value}%`;
    };

    const clamp = (value, min, max) =>
      Math.min(Math.max(value, min), max);

    const setFromClientX = (clientX) => {
      const rect = compareRoot.getBoundingClientRect();
      const percent = clamp(
        ((clientX - rect.left) / rect.width) * 100,
        0,
        100,
      );
      compareRange.value = percent;
      updateCompare(percent);
    };

    const getClientX = (event) => {
      if (event.touches && event.touches[0])
        return event.touches[0].clientX;
      if (event.changedTouches && event.changedTouches[0])
        return event.changedTouches[0].clientX;
      return event.clientX;
    };

    const startDrag = (event) => {
      isDragging = true;
      compareRoot.classList.add("is-dragging");
      setFromClientX(getClientX(event));
      event.preventDefault();
    };

    const onDrag = (event) => {
      if (!isDragging) return;
      setFromClientX(getClientX(event));
      event.preventDefault();
    };

    const stopDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      compareRoot.classList.remove("is-dragging");
    };

    if (handle) {
      handle.addEventListener("mousedown", startDrag);
      handle.addEventListener("touchstart", startDrag, {
        passive: false,
      });
    }

    window.addEventListener("mousemove", onDrag);
    window.addEventListener("touchmove", onDrag, { passive: false });
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchend", stopDrag);
    window.addEventListener("touchcancel", stopDrag);

    updateCompare(compareRange.value);

    compareRange.addEventListener("input", (event) => {
      updateCompare(event.target.value);
    });
  }

  // Smile Compare Thumbnails Navigation
  const thumbs = Array.from(document.querySelectorAll(".compare-thumb"));
  const prevBtn = document.querySelector(".compare-arrow-prev");
  const nextBtn = document.querySelector(".compare-arrow-next");
  const compareAfterImage = document.querySelector(
    ".before-after-after",
  );
  const compareBeforeImage = document.querySelector(
    ".before-after-before .before-after-image",
  );
  const thumbsContainer = document.querySelector(".smile-compare-thumbs");

  if (thumbs.length) {
    let activeIndex = thumbs.findIndex((thumb) =>
      thumb.classList.contains("compare-thumb-active"),
    );
    if (activeIndex < 0) activeIndex = 0;

    const setActiveThumb = (index) => {
      thumbs.forEach((thumb, currentIndex) => {
        thumb.classList.toggle(
          "compare-thumb-active",
          currentIndex === index,
        );
      });

      const activeThumb = thumbs[index];
      const beforeSrc = activeThumb.dataset.beforeSrc;
      const afterSrc = activeThumb.dataset.afterSrc;
      const patientLabel =
        activeThumb.dataset.patientLabel || `Patient ${index + 1}`;

      if (compareBeforeImage && beforeSrc) {
        compareBeforeImage.src = beforeSrc;
        compareBeforeImage.alt = `${patientLabel} before treatment`;
      }

      if (compareAfterImage && afterSrc) {
        compareAfterImage.src = afterSrc;
        compareAfterImage.alt = `${patientLabel} after treatment`;
      }

      const caseTitleEl = document.getElementById("smileCaseTitle");
      const caseDescEl = document.getElementById("smileCaseDesc");
      if (caseTitleEl && activeThumb.dataset.caseTitle) {
        caseTitleEl.textContent = activeThumb.dataset.caseTitle;
      }
      if (caseDescEl && activeThumb.dataset.caseDesc) {
        caseDescEl.textContent = activeThumb.dataset.caseDesc;
      }

      activeIndex = index;
    };

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener("click", () => setActiveThumb(index));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const nextIndex =
          (activeIndex - 1 + thumbs.length) % thumbs.length;
        setActiveThumb(nextIndex);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIndex = (activeIndex + 1) % thumbs.length;
        setActiveThumb(nextIndex);
      });
    }

    setActiveThumb(activeIndex);
  }

  // Horizontal drag scroll for Smile Compare thumbnails
  if (thumbsContainer) {
    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    const getClientX = (event) => {
      if (event.touches && event.touches[0]) return event.touches[0].clientX;
      if (event.changedTouches && event.changedTouches[0])
        return event.changedTouches[0].clientX;
      return event.clientX;
    };

    const startDrag = (event) => {
      isDown = true;
      thumbsContainer.classList.add("is-dragging");
      startX = getClientX(event);
      startScrollLeft = thumbsContainer.scrollLeft;
    };

    const onDrag = (event) => {
      if (!isDown) return;
      event.preventDefault();
      const currentX = getClientX(event);
      const walk = currentX - startX;
      thumbsContainer.scrollLeft = startScrollLeft - walk;
    };

    const stopDrag = () => {
      if (!isDown) return;
      isDown = false;
      thumbsContainer.classList.remove("is-dragging");
    };

    thumbsContainer.addEventListener("mousedown", startDrag);
    thumbsContainer.addEventListener("touchstart", startDrag, {
      passive: true,
    });

    window.addEventListener("mousemove", onDrag);
    window.addEventListener("touchmove", onDrag, { passive: false });
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("mouseleave", stopDrag);
    window.addEventListener("touchend", stopDrag);
    window.addEventListener("touchcancel", stopDrag);
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("faq-item-active");

      // Close all items
      faqItems.forEach((faq) => {
        faq.classList.remove("faq-item-active");
        faq
          .querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
        faq.querySelector(".faq-icon i").className = "fas fa-plus";
      });

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add("faq-item-active");
        question.setAttribute("aria-expanded", "true");
        item.querySelector(".faq-icon i").className = "fas fa-minus";
      }
    });
  });

  // Shared sendmail.php form handler (Contact + Blog Details)
  const mailForms = document.querySelectorAll(".js-sendmail-form");
  mailForms.forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : "Submit";

      try {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Submitting...";
        }

        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json",
          },
        });

        const data = await response.json();

        if (response.ok && data.success) {
          const redirectUrl = form.dataset.successRedirect || "thankyou";
          window.location.href = redirectUrl;
        } else {
          alert(data.message || "Something went wrong. Please try again.");
        }
      } catch (error) {
        alert("Unable to send right now. Please try again in a moment.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });
});

/* =========================================
   Siddharth Studio - Main Interactive JS
   ========================================= */

   document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
  });
  
  /* -----------------------------------------
     1. Sticky Header Hide/Show & Frosted Glass
     ----------------------------------------- */
  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;
  
    let lastScrollY = window.scrollY;
  
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
  
      // Add frosted white glass background once scrolled past 30px
      if (currentScrollY > 30) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
  
      // Hide on scroll down, show on scroll up (after 120px)
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
  
      lastScrollY = currentScrollY;
    }, { passive: true });
  }
  
  /* -----------------------------------------
     2. Mobile Drawer & Accordion Controls
     ----------------------------------------- */
  function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobilePanel = document.getElementById('mobile-panel');
    const btnOpen = document.getElementById('btn-hamburger');
    const btnClose = document.getElementById('btn-close');
    const accordionBtns = document.querySelectorAll('.accordion-btn');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  
    if (!mobileMenu || !btnOpen) return;
  
    function openMenu() {
      mobileMenu.classList.remove('pointer-events-none');
      mobileOverlay.classList.remove('opacity-0');
      mobileOverlay.classList.add('opacity-100');
      mobilePanel.classList.remove('-translate-x-full');
      mobilePanel.classList.add('translate-x-0');
      document.body.style.overflow = 'hidden';
    }
  
    function closeMenu() {
      mobileOverlay.classList.remove('opacity-100');
      mobileOverlay.classList.add('opacity-0');
      mobilePanel.classList.remove('translate-x-0');
      mobilePanel.classList.add('-translate-x-full');
      document.body.style.overflow = '';
  
      setTimeout(() => {
        mobileMenu.classList.add('pointer-events-none');
      }, 300);
    }
  
    btnOpen.addEventListener('click', openMenu);
    btnClose?.addEventListener('click', closeMenu);
    mobileOverlay?.addEventListener('click', closeMenu);
  
    // Close drawer when any mobile link is clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  
    // Close drawer on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('pointer-events-none')) {
        closeMenu();
      }
    });
  
    // Accordion toggling inside mobile drawer
    accordionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const panel = btn.nextElementSibling;
        const isOpen = !panel.classList.contains('hidden');
  
        // Close other open panels for clean UX
        accordionBtns.forEach(otherBtn => {
          if (otherBtn !== btn) {
            otherBtn.classList.remove('active');
            otherBtn.nextElementSibling?.classList.add('hidden');
          }
        });
  
        btn.classList.toggle('active', !isOpen);
        panel.classList.toggle('hidden', isOpen);
      });
    });
  }



  document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initHeroSlider();
});

/* -----------------------------------------
   3. Hero Staggered Masonry Fade Swiper
   ----------------------------------------- */
   function initHeroSlider() {
    const heroEl = document.getElementById('pinterestSlider');
    if (!heroEl || typeof Swiper === 'undefined') return;
  
    new Swiper('#pinterestSlider', {
      loop: true,
      slidesPerView: 1,
      speed: 1400,
      allowTouchMove: false,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      autoplay: {
        delay: 4000,
        disableOnInteraction: false
      }
    });
  }



  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initHeroSlider();
    initServicesGallery();
  });
  
  /* -----------------------------------------
     4. Services Tabs & Dual-Row Scroll Parallax
     ----------------------------------------- */
  const GALLERY_DATA = {
    "spec-newborn-baby-shoot": {
      row1: [
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-1.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-2.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-3.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-4.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-5.jpg",
      ],
      row2: [
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-6.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-7.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-8.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-9.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/newbornbaby/newbornbaby-10.jpg",
      ]
    },
    "spec-maternity": {
      row1: [
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-1.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-2.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-3.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-4.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-5.jpg"
      ],
      row2: [
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-6.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-7.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-3.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-4.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/maternity/maternity-5.jpg"
      ]
    },
    "spec-toddler-shoot": {
      row1: [
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-1.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-2.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-3.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-5.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-7.jpg"
      ],
      row2: [
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-6.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-7.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-8.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-9.jpg",
        "https://pub-9bc26d98015d4909b0437a2547beb049.r2.dev/siddharth-studio/toodler%20shoot/toodlershoot-10.jpg"
      ]
    }
  };
  
  function initServicesGallery() {
    const gallery = document.getElementById('gallery');
    const tabBtns = document.querySelectorAll('.tab-btn');
    if (!gallery || !tabBtns.length) return;
  
    function renderGallery(tabKey) {
      const dataset = GALLERY_DATA[tabKey];
      if (!dataset) return;
  
      gallery.innerHTML = `
        <div class="row-viewport overflow-hidden scrollbar-hide">
          <div id="row1" class="flex flex-nowrap gap-1.5 transition-transform duration-150 ease-out mr-[-250px]">
            ${dataset.row1.map(img => `
              <div class="shrink-0 aspect-[172/160] md:aspect-[392/369] w-[172px] h-[160px] md:h-auto md:w-[24%]">
                <img src="${img}" alt="Siddharth Studio Gallery" loading="lazy" class="w-full h-full object-cover rounded-lg" />
              </div>
            `).join('')}
          </div>
        </div>
  
        <div class="row-viewport overflow-hidden scrollbar-hide">
          <div id="row2" class="flex flex-nowrap gap-1.5 transition-transform duration-150 ease-out ml-[-250px]">
            ${dataset.row2.map(img => `
              <div class="shrink-0 aspect-[172/160] md:aspect-[392/369] w-[172px] h-[160px] md:h-auto md:w-[24%]">
                <img src="${img}" alt="Siddharth Studio Gallery" loading="lazy" class="w-full h-full object-cover rounded-lg" />
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  
    // Initial render
    renderGallery('spec-newborn-baby-shoot');
  
    // Tab switch listeners
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('tab-active'));
        btn.classList.add('tab-active');
        renderGallery(btn.dataset.tab);
      });
    });
  
    // Opposite-direction horizontal parallax on vertical scroll
    window.addEventListener('scroll', () => {
      const row1 = document.getElementById('row1');
      const row2 = document.getElementById('row2');
      if (!row1 || !row2) return;
  
      const rect = gallery.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        let progress = (window.innerHeight - rect.top) / (rect.height + window.innerHeight);
        progress = Math.min(Math.max(progress, 0), 1);
        const move = progress * 50;
  
        row1.style.transform = `translateX(-${move}px)`;
        row2.style.transform = `translateX(${move}px)`;
      }
    }, { passive: true });
  }



  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initHeroSlider();
    initServicesGallery();
    initWelcomeReels();
  });
  
  /* -----------------------------------------
     5. Upgraded Welcome Reels Carousel
     ----------------------------------------- */
  function initWelcomeReels() {
    const reelsEl = document.getElementById('welcomevideos');
    if (!reelsEl || typeof Swiper === 'undefined') return;
  
    new Swiper('#welcomevideos', {
      slidesPerView: 1.35,
      centeredSlides: true,
      spaceBetween: 14,
      loop: false,
      grabCursor: true,
      navigation: {
        nextEl: '.next-arrow',
        prevEl: '.prev-arrow'
      },
      breakpoints: {
        640: {
          slidesPerView: 2.2,
          centeredSlides: false,
          spaceBetween: 16
        },
        768: {
          slidesPerView: 3,
          centeredSlides: false,
          spaceBetween: 18
        },
        1024: {
          slidesPerView: 4,
          centeredSlides: false,
          spaceBetween: 20
        },
        1280: {
          slidesPerView: 5,
          centeredSlides: false,
          spaceBetween: 20
        }
      }
    });
  
    // Single-active-audio mute/unmute toggle
    const muteBtns = reelsEl.querySelectorAll('.reel-mute-btn');
    const allVideos = reelsEl.querySelectorAll('video');
  
    muteBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.reel-card');
        const video = card?.querySelector('video');
        if (!video) return;
  
        const willUnmute = video.muted;
  
        // Mute all other videos first so sound never overlaps
        allVideos.forEach(v => { v.muted = true; });
        muteBtns.forEach(b => {
          b.querySelector('.icon-muted')?.classList.remove('hidden');
          b.querySelector('.icon-unmuted')?.classList.add('hidden');
        });
  
        if (willUnmute) {
          video.muted = false;
          btn.querySelector('.icon-muted')?.classList.add('hidden');
          btn.querySelector('.icon-unmuted')?.classList.remove('hidden');
        }
      });
    });
  
    // Pause videos automatically when scrolled out of view for smooth performance
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          allVideos.forEach(video => {
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        });
      }, { threshold: 0.15 });
  
      observer.observe(reelsEl);
    }
  }


  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initHeroSlider();
    initServicesGallery();
    initWelcomeReels();
    initExperienceStudio();
  });
  
  /* -----------------------------------------
     6. Experience Our Studio Pill Switcher
     ----------------------------------------- */
  function initExperienceStudio() {
    const expEl = document.querySelector('.experience-swiper');
    const pills = document.querySelectorAll('#experience-pills .pill');
    if (!expEl || !pills.length || typeof Swiper === 'undefined') return;
  
    function setActivePill(index) {
      pills.forEach((pill, idx) => {
        pill.classList.toggle('active', idx === index);
      });
    }
  
    const expSwiper = new Swiper('.experience-swiper', {
      slidesPerView: 1,
      speed: 700,
      loop: false,
      on: {
        slideChange(swiper) {
          setActivePill(swiper.activeIndex);
        }
      }
    });
  
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        const slideIdx = Number(pill.dataset.slide) || 0;
        expSwiper.slideTo(slideIdx);
        setActivePill(slideIdx);
      });
    });
  }



  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initHeroSlider();
    initServicesGallery();
    initWelcomeReels();
    initExperienceStudio();
    initTestimonialsSlider();
  });
  
  /* -----------------------------------------
     7. Client Love Testimonials Carousel
     ----------------------------------------- */
     function initTestimonialsSlider() {
        const sliderEl = document.querySelector('.my-carousel__swiper');
        if (!sliderEl || typeof Swiper === 'undefined') return;
      
        const wrapper = sliderEl.querySelector('.swiper-wrapper');
        const slides = wrapper?.querySelectorAll('.swiper-slide');
      
        // Duplicate slides for seamless looping
        if (wrapper && slides && slides.length < 8) {
          slides.forEach(slide => {
            wrapper.appendChild(slide.cloneNode(true));
          });
        }
      
        const swiper = new Swiper('.my-carousel__swiper', {
          loop: true,
          centeredSlides: true,
          slidesPerView: 1.25,
          spaceBetween: 16,
          speed: 900,
          grabCursor: true,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
          breakpoints: {
            640: {
              slidesPerView: 2.2,
              spaceBetween: 20
            },
            1024: {
              slidesPerView: 3.4,
              spaceBetween: 24
            },
            1440: {
              slidesPerView: 4.2,
              spaceBetween: 28
            }
          },
          on: {
            slideChangeTransitionStart: function () {
              // Add animation classes for rainbow effect
              const activeSlide = sliderEl.querySelector('.swiper-slide-active');
              const prevSlide = sliderEl.querySelector('.swiper-slide-prev');
              const nextSlide = sliderEl.querySelector('.swiper-slide-next');
              const farPrevSlide = sliderEl.querySelector('.swiper-slide-prev-prev');
              const farNextSlide = sliderEl.querySelector('.swiper-slide-next-next');
      
              // Remove animation classes from all slides
              slides.forEach(slide => {
                slide.classList.remove(
                  'animate-active',
                  'animate-prev',
                  'animate-next',
                  'animate-far-prev',
                  'animate-far-next'
                );
              });
      
              // Add animation classes
              activeSlide?.classList.add('animate-active');
              prevSlide?.classList.add('animate-prev');
              nextSlide?.classList.add('animate-next');
              farPrevSlide?.classList.add('animate-far-prev');
              farNextSlide?.classList.add('animate-far-next');
            }
          }
        });
      }


      document.addEventListener('DOMContentLoaded', () => {
        initHeaderScroll();
        initMobileMenu();
        initHeroSlider();
        initServicesGallery();
        initWelcomeReels();
        initExperienceStudio();
        initTestimonialsSlider();
        initSessionGuideSlider();
        initContactForm();
        initFaqAccordion();
      });
      
      /* -----------------------------------------
         8. Session Guide Portrait Fade Slider
         ----------------------------------------- */
      function initSessionGuideSlider() {
        const guideEl = document.getElementById('sessionimageslider');
        if (!guideEl || typeof Swiper === 'undefined') return;
      
        new Swiper('#sessionimageslider', {
          loop: true,
          slidesPerView: 1,
          speed: 1600,
          allowTouchMove: false,
          effect: 'fade',
          fadeEffect: {
            crossFade: true
          },
          autoplay: {
            delay: 3800,
            disableOnInteraction: false
          }
        });
      }
      
      /* -----------------------------------------
         9. Lead Form Location Chips & WhatsApp Submit
         ----------------------------------------- */
      function initContactForm() {
        const form = document.getElementById('contactusForm');
        const chips = document.querySelectorAll('#locations .loc-chip');
        const feedback = document.getElementById('formFeedback');
        const phoneInput = document.getElementById('cphone');
      
        // Allow digits only in contact number
        phoneInput?.addEventListener('input', () => {
          phoneInput.value = phoneInput.value.replace(/\D/g, '');
        });
      
        // Single-select location chips
        chips.forEach(chip => {
          chip.addEventListener('click', () => {
            chips.forEach(c => {
              c.classList.remove('chip-selected');
              c.querySelector('.check')?.classList.add('hidden');
            });
            chip.classList.add('chip-selected');
            chip.querySelector('.check')?.classList.remove('hidden');
          });
        });
      
        if (!form) return;
      
        form.addEventListener('submit', (e) => {
          e.preventDefault();
      
          const name = document.getElementById('cname')?.value.trim();
          const phone = phoneInput?.value.trim();
          const email = document.getElementById('cemail')?.value.trim();
          const message = document.getElementById('cmessage')?.value.trim();
          const selectedChip = document.querySelector('#locations .loc-chip.chip-selected');
          const studioLocation = selectedChip ? selectedChip.dataset.name : 'Ahmedabad';
      
          if (!name) {
            showFeedback('Please enter your full name.', true);
            return;
          }
      
          if (!phone || phone.length < 10) {
            showFeedback('Please enter a valid 10-digit contact number.', true);
            return;
          }
      
          const whatsappText = [
            `Hello Siddharth Studio! I'd like to request your Pricing & Session Guide.`,
            `• Name: ${name}`,
            `• Phone: ${phone}`,
            email ? `• Email: ${email}` : null,
            `• Preferred Studio: ${studioLocation}`,
            message ? `• Shoot Details: ${message}` : null
          ].filter(Boolean).join('\n');
      
          showFeedback('Opening WhatsApp with your session details...', false);
      
          // Replace 919876543210 with Siddharth Studio's official WhatsApp number
          const waUrl = `https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(whatsappText)}`;
          window.open(waUrl, '_blank', 'noopener');
          form.reset();
        });
      
        function showFeedback(text, isError) {
          if (!feedback) return;
          feedback.textContent = text;
          feedback.classList.remove('hidden', 'text-red-400', 'text-[#2dd4bf]');
          feedback.classList.add(isError ? 'text-red-400' : 'text-[#2dd4bf]');
        }
      }
      
      /* -----------------------------------------
         10. Two-Column FAQ Accordion
         ----------------------------------------- */
      function initFaqAccordion() {
        const faqCards = document.querySelectorAll('.white-faq-heade');
        if (!faqCards.length) return;
      
        faqCards.forEach(card => {
          card.addEventListener('click', () => {
            const isAlreadyOpen = card.classList.contains('active');
      
            // Close all cards for a clean accordion feel
            faqCards.forEach(item => item.classList.remove('active'));
      
            if (!isAlreadyOpen) {
              card.classList.add('active');
            }
          });
        });
      }


      /* -----------------------------------------
   11. Interactive Studio Location & Map Switcher
   ----------------------------------------- */
const STUDIO_BRANCHES = {
    'sg-highway': {
      address: '304, Titanium City Center, Near Sachin Tower, Prahlad Nagar, SG Highway, Ahmedabad, Gujarat 380015',
      hours: 'Monday – Saturday, 10:00 AM – 8:00 PM<br><span class="text-gray-600 text-sm lg:text-base font-normal">Sunday open for scheduled shoots</span>',
      mapsUrl: 'https://maps.google.com/?q=Prahlad+Nagar+SG+Highway+Ahmedabad',
      embedUrl: 'https://www.google.com/maps?q=Prahlad+Nagar+SG+Highway+Ahmedabad&output=embed'
    },
    'navrangpura': {
      address: '2nd Floor, Heritage Horizon, Off CG Road, Near Swastik Cross Road, Navrangpura, Ahmedabad, Gujarat 380009',
      hours: 'Monday – Saturday, 10:30 AM – 8:00 PM<br><span class="text-gray-600 text-sm lg:text-base font-normal">Sunday open by prior appointment</span>',
      mapsUrl: 'https://maps.google.com/?q=Swastik+Cross+Road+Navrangpura+Ahmedabad',
      embedUrl: 'https://www.google.com/maps?q=Swastik+Cross+Road+Navrangpura+Ahmedabad&output=embed'
    },
    'south-bopal': {
      address: '108, Gala Magnus, Safal Parisar Road, Near Sobha Dream Acres, South Bopal, Ahmedabad, Gujarat 380058',
      hours: 'Monday – Saturday, 10:00 AM – 8:00 PM<br><span class="text-gray-600 text-sm lg:text-base font-normal">Sunday open for baby &amp; maternity shoots</span>',
      mapsUrl: 'https://maps.google.com/?q=South+Bopal+Ahmedabad',
      embedUrl: 'https://www.google.com/maps?q=South+Bopal+Ahmedabad&output=embed'
    },
    'nikol': {
      address: '402, Panchamrut Business Hub, Near Nikol Gam Cross Road, Nikol, Ahmedabad, Gujarat 382350',
      hours: 'Monday – Saturday, 10:00 AM – 8:30 PM<br><span class="text-gray-600 text-sm lg:text-base font-normal">Sunday open for scheduled shoots</span>',
      mapsUrl: 'https://maps.google.com/?q=Nikol+Ahmedabad',
      embedUrl: 'https://www.google.com/maps?q=Nikol+Ahmedabad&output=embed'
    }
  };
  
  function initLocationMap() {
    const tabs = document.querySelectorAll('#branchSelector .studio-branch-tab');
    const addressEl = document.getElementById('branchAddress');
    const hoursEl = document.getElementById('branchHours');
    const dirBtn = document.getElementById('branchDirectionsBtn');
    const iframeEl = document.getElementById('branchMapIframe');
  
    if (!tabs.length || !addressEl || !iframeEl) return;
  
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.branch;
        const data = STUDIO_BRANCHES[key];
        if (!data) return;
  
        tabs.forEach(t => t.classList.remove('branch-active'));
        tab.classList.add('branch-active');
  
        addressEl.textContent = data.address;
        if (hoursEl) hoursEl.innerHTML = data.hours;
        if (dirBtn) dirBtn.href = data.mapsUrl;
        iframeEl.src = data.embedUrl;
      });
    });
  }
// script.js
// Lip Blushing in Delhi - Complete Interactive Features
// Draggable Before/After Slider, Background Animations, Mobile Menu, Form Handling

document.addEventListener('DOMContentLoaded', function() {
  
  // ---------- MOBILE MENU TOGGLE ----------
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  
  if(menuToggle && navLinks) {
    menuToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if(navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
    
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });
  }
  
  // ---------- SMOOTH SCROLL FOR ALL ANCHOR LINKS ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if(targetId !== "#" && targetId !== "") {
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
          e.preventDefault();
          const offset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    });
  });
  
  // ---------- BEFORE/AFTER COMPARISON SLIDER (DRAGGABLE DIVIDER) ----------
  const setupComparisonSlider = () => {
    const slider = document.getElementById('comparisonSlider');
    const afterImage = document.querySelector('.comparison-after');
    
    if(!slider || !afterImage) return;
    
    let isDragging = false;
    
    const updateSlider = (clientX) => {
      const container = document.querySelector('.comparison-image');
      if(!container) return;
      
      const rect = container.getBoundingClientRect();
      let x = clientX - rect.left;
      
      // Clamp between 0 and container width
      x = Math.max(0, Math.min(x, rect.width));
      
      const percentage = (x / rect.width) * 100;
      // FIXED: Added closing quote and semicolon properly
      afterImage.style.width = percentage + '%';
      slider.style.left = percentage + '%';
    };
    
    const onMouseMove = (e) => {
      if(!isDragging) return;
      updateSlider(e.clientX);
    };
    
    const onTouchMove = (e) => {
      if(!isDragging) return;
      const touch = e.touches[0];
      updateSlider(touch.clientX);
    };
    
    const onStart = () => {
      isDragging = true;
      document.body.style.userSelect = 'none';
    };
    
    const onEnd = () => {
      isDragging = false;
      document.body.style.userSelect = '';
    };
    
    // Mouse events
    slider.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onEnd);
    
    // Touch events for mobile
    slider.addEventListener('touchstart', onStart);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onEnd);
    
    // Click on container to jump to position
    const container = document.querySelector('.comparison-image');
    if(container) {
      container.addEventListener('click', (e) => {
        if(e.target === slider || slider.contains(e.target)) return;
        updateSlider(e.clientX);
      });
    }
    
    // Initialize at 50%
    const initWidth = () => {
      const containerRect = container?.getBoundingClientRect();
      if(containerRect) {
        const initialX = containerRect.left + (containerRect.width / 2);
        updateSlider(initialX);
      } else {
        afterImage.style.width = '50%';
        slider.style.left = '50%';
      }
    };
    
    setTimeout(initWidth, 100);
  };
  
  setupComparisonSlider();
  
  // Re-initialize on window resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      const afterImage = document.querySelector('.comparison-after');
      const slider = document.getElementById('comparisonSlider');
      if(afterImage && slider) {
        const container = document.querySelector('.comparison-image');
        if(container) {
          const rect = container.getBoundingClientRect();
          const currentWidth = parseFloat(afterImage.style.width);
          if(!isNaN(currentWidth)) {
            const newLeft = (currentWidth / 100) * rect.width;
            const newPercentage = (newLeft / rect.width) * 100;
            afterImage.style.width = newPercentage + '%';
            slider.style.left = newPercentage + '%';
          } else {
            afterImage.style.width = '50%';
            slider.style.left = '50%';
          }
        }
      }
    }, 100);
  });
  
  // ---------- CTA FUNCTIONS ----------
  window.bookNow = function() {
    alert("📅 Book Your Lip Blushing Consultation!\n\nCall us: +91 98765 43210\nWhatsApp: +91 98765 43210\n\nWe'll confirm your slot within 2 hours.");
  };
  
  window.openWhatsApp = function() {
    window.open("https://wa.me/919876543210?text=Hi%2C%20I'm%20interested%20in%20Lip%20Blushing%20in%20Delhi.%20Please%20share%20details%20and%20pricing.", "_blank");
  };
  
  window.makeCall = function() {
    window.location.href = "tel:+919876543210";
  };
  
  window.handleFormSubmit = function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    if(name && phone) {
      alert(`✨ Thank you ${name}! We'll contact you on ${phone} within 2 hours to book your Lip Blushing session.\n\nYou can also WhatsApp us at +91 98765 43210`);
      document.getElementById('leadForm').reset();
      console.log(`Lead submitted: ${name} - ${phone}`);
    } else {
      alert("Please fill both your name and phone number.");
    }
  };
  
  // ---------- ATTACH EVENT LISTENERS ----------
  const heroBook = document.getElementById('heroBookBtn');
  const heroWhatsapp = document.getElementById('heroWhatsappBtn');
  const heroCall = document.getElementById('heroCallBtn');
  
  if(heroBook) heroBook.addEventListener('click', window.bookNow);
  if(heroWhatsapp) heroWhatsapp.addEventListener('click', window.openWhatsApp);
  if(heroCall) heroCall.addEventListener('click', window.makeCall);
  
  const pricingBook = document.getElementById('pricingBookBtn');
  if(pricingBook) pricingBook.addEventListener('click', window.bookNow);
  
  const finalBook = document.getElementById('finalBookBtn');
  const finalWhatsapp = document.getElementById('finalWhatsappBtn');
  const finalCall = document.getElementById('finalCallBtn');
  
  if(finalBook) finalBook.addEventListener('click', window.bookNow);
  if(finalWhatsapp) finalWhatsapp.addEventListener('click', window.openWhatsApp);
  if(finalCall) finalCall.addEventListener('click', window.makeCall);
  
  const floatWhatsapp = document.getElementById('whatsappFloat');
  if(floatWhatsapp) floatWhatsapp.addEventListener('click', window.openWhatsApp);
  
  const stickyBook = document.getElementById('stickyBookBtn');
  const stickyWhatsapp = document.getElementById('stickyWhatsappBtn');
  const stickyCall = document.getElementById('stickyCallBtn');
  const stickyMainBook = document.getElementById('stickyBookMainBtn');
  
  if(stickyBook) stickyBook.addEventListener('click', window.bookNow);
  if(stickyWhatsapp) stickyWhatsapp.addEventListener('click', window.openWhatsApp);
  if(stickyCall) stickyCall.addEventListener('click', window.makeCall);
  if(stickyMainBook) stickyMainBook.addEventListener('click', window.bookNow);
  
  const leadForm = document.getElementById('leadForm');
  if(leadForm) leadForm.addEventListener('submit', window.handleFormSubmit);
  
  // ---------- LAZY LOADING & IMAGE FADE ----------
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    if(!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    if(img.complete) {
      img.style.opacity = '1';
    }
  });
  
  // ---------- SCROLL REVEAL ANIMATION ----------
  const revealElements = document.querySelectorAll('.benefit-card, .step-card, .testimonial-card, .pricing-card');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    revealObserver.observe(el);
  });
  
  // ---------- STICKY BAR PADDING (Mobile) ----------
  const adjustStickyPadding = () => {
    if(window.innerWidth <= 768) {
      const stickyBar = document.querySelector('.sticky-cta-bar');
      if(stickyBar) {
        const barHeight = stickyBar.offsetHeight;
        document.body.style.paddingBottom = barHeight + 10 + 'px';
      }
    } else {
      document.body.style.paddingBottom = '0px';
    }
  };
  
  adjustStickyPadding();
  window.addEventListener('resize', adjustStickyPadding);
  
  // ---------- LOCAL BUSINESS SCHEMA MARKUP ----------
  const scriptSchema = document.createElement('script');
  scriptSchema.type = 'application/ld+json';
  scriptSchema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Blush Aesthetics Lip Blushing Delhi",
    "image": "https://images.pexels.com/photos/3757949/pexels-photo-3757949.jpeg",
    "telephone": "+919876543210",
    "email": "hello@blushlipdelhi.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Sector 50, Golf Course Road",
      "addressLocality": "Gurugram",
      "addressRegion": "Delhi NCR",
      "postalCode": "122018",
      "addressCountry": "IN"
    },
    "priceRange": "₹₹",
    "description": "Premium Lip Blushing service in Delhi: natural pink lip tint, permanent makeup, long-lasting results with safe, hygienic protocols.",
    "url": "https://blushlipblushingdelhi.com",
    "sameAs": [
      "https://www.instagram.com/blushlipdelhi",
      "https://wa.me/919876543210"
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "10:00",
      "closes": "19:00"
    }
  });
  document.head.appendChild(scriptSchema);
  
  // ---------- CONVERSION TRACKING ----------
  const trackConversion = (action) => {
    console.log(`[CONVERSION] ${action} - Lip Blushing Inquiry`);
  };
  
  const originalBookNow = window.bookNow;
  window.bookNow = function() {
    trackConversion('Click Book Now');
    originalBookNow();
  };
  
  const originalWhatsApp = window.openWhatsApp;
  window.openWhatsApp = function() {
    trackConversion('Click WhatsApp');
    originalWhatsApp();
  };
  
  const originalCall = window.makeCall;
  window.makeCall = function() {
    trackConversion('Click Call');
    originalCall();
  };
  
  const originalFormSubmit = window.handleFormSubmit;
  window.handleFormSubmit = function(e) {
    trackConversion('Lead Form Submission');
    originalFormSubmit(e);
  };
  
  console.log('Blush Aesthetics — Lip Blushing website ready with draggable before/after slider and background animations.');
});
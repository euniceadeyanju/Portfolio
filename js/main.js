/**
 * Adeyanju Eunice Taiwo - Portfolio JavaScript
 * Handles sticky navbar, smooth scrolling, skill bar animations, contact form validation, and scroll-to-top.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }

  // Navbar Scroll Handler
  const navbar = document.querySelector('.navbar-custom');
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('active');
    } else {
      backToTopBtn?.classList.remove('active');
    }

    // ScrollSpy Active Link Update
    updateActiveNav();
  });

  // Mobile Nav Auto Close on Click
  const navLinks = document.querySelectorAll('.nav-link-custom');
  const navbarCollapse = document.querySelector('.navbar-collapse');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: true });
        bsCollapse.hide();
      }
    });
  });

  // ScrollSpy Logic
  const sections = document.querySelectorAll('section[id]');
  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-link-custom[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-link-custom[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  }

  // Animated Skill Progress Bars when in view
  const skillsSection = document.querySelector('#skills');
  const progressBars = document.querySelectorAll('.progress-bar-custom');
  let animatedSkills = false;

  function triggerSkillBars() {
    if (!skillsSection) return;
    const sectionPos = skillsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if (sectionPos < screenPos && !animatedSkills) {
      progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = `${progress}%`;
      });
      animatedSkills = true;
    }
  }

  window.addEventListener('scroll', triggerSkillBars);
  triggerSkillBars(); // initial check

  // Back to Top Click
  backToTopBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  const toastFeedback = document.getElementById('formToast');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('formName')?.value.trim();
      const email = document.getElementById('formEmail')?.value.trim();
      const subject = document.getElementById('formSubject')?.value.trim();
      const message = document.getElementById('formMessage')?.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      // Simple email validation regex
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate successful form submission
      showToast('Thank you, Adeyanju Eunice Taiwo has received your message! I will respond shortly.', 'success');
      contactForm.reset();
    });
  }

  function showToast(message, type) {
    if (!toastFeedback) return;
    toastFeedback.textContent = message;
    toastFeedback.className = `form-feedback-toast ${type}`;
    toastFeedback.style.display = 'block';

    setTimeout(() => {
      toastFeedback.style.display = 'none';
    }, 5000);
  }
});

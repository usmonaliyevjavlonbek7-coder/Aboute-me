// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initAnimations();
  initSkillsProgress();
  initProjectsFilter();
  initContactForm();
  initBackToTop();
});

// ===== NAVIGATION =====
function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Hamburger menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });
  }

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });

  // Active link on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
  const header = document.querySelector('header');
  
  window.addEventListener('scroll', () => {
    // Header scroll effect
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Reveal elements on scroll
    revealElements();
  });
}

// ===== REVEAL ELEMENTS ON SCROLL =====
function revealElements() {
  const elements = document.querySelectorAll('.about-text, .skill-item, .project-card');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('visible');
    }
  });
}

// ===== INITIAL ANIMATIONS =====
function initAnimations() {
  // Add animation delays to project cards
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Initial reveal check
  setTimeout(() => {
    revealElements();
  }, 500);
}

// ===== SKILLS PROGRESS BAR =====
function initSkillsProgress() {
  const progressBars = document.querySelectorAll('.progress');
  
  const animateProgress = () => {
    progressBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      bar.style.width = width + '%';
    });
  };

  // Animate when skills section is visible
  const skillsSection = document.querySelector('#skills');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateProgress();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (skillsSection) {
    observer.observe(skillsSection);
  }
}

// ===== PROJECTS FILTER =====
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };

      // Show loading state
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
      submitBtn.disabled = true;

      // Simulate form submission (replace with actual API call)
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Success message
        showNotification('Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman. 😊', 'success');
        form.reset();
      } catch (error) {
        // Error message
        showNotification('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.', 'error');
      } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;

  // Add styles
  notification.style.position = 'fixed';
  notification.style.top = '100px';
  notification.style.right = '20px';
  notification.style.padding = '1rem 2rem';
  notification.style.background = type === 'success' ? '#10b981' : '#ef4444';
  notification.style.color = '#fff';
  notification.style.borderRadius = '10px';
  notification.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
  notification.style.zIndex = '9999';
  notification.style.display = 'flex';
  notification.style.alignItems = 'center';
  notification.style.gap = '10px';
  notification.style.animation = 'slideInRight 0.3s ease';

  document.body.appendChild(notification);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// ===== BACK TO TOP BUTTON =====
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ===== TYPING EFFECT FOR HERO (OPTIONAL) =====
function initTypingEffect() {
  const texts = ['Dasturchi', 'Kreativ', 'Full Stack Developer'];
  let count = 0;
  let index = 0;
  let currentText = '';
  let letter = '';

  (function type() {
    if (count === texts.length) {
      count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
      typingElement.textContent = letter;
    }

    if (letter.length === currentText.length) {
      count++;
      index = 0;
      setTimeout(type, 2000);
    } else {
      setTimeout(type, 100);
    }
  })();
}

// ===== PARALLAX EFFECT =====
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
      const speed = 0.5 + (index * 0.1);
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

// ===== PRELOADER (OPTIONAL) =====
function initPreloader() {
  const preloader = document.createElement('div');
  preloader.className = 'preloader';
  preloader.innerHTML = '<div class="loader"></div>';

  // Add styles
  preloader.style.position = 'fixed';
  preloader.style.top = '0';
  preloader.style.left = '0';
  preloader.style.width = '100%';
  preloader.style.height = '100%';
  preloader.style.background = '#1e1e2f';
  preloader.style.display = 'flex';
  preloader.style.alignItems = 'center';
  preloader.style.justifyContent = 'center';
  preloader.style.zIndex = '10000';
  preloader.style.transition = 'opacity 0.5s ease';

  document.body.appendChild(preloader);

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(preloader);
      }, 500);
    }, 1000);
  });
}

// ===== ADDITIONAL STYLES FOR NOTIFICATIONS =====
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }

  .no-scroll {
    overflow: hidden;
  }

  .preloader .loader {
    width: 50px;
    height: 50px;
    border: 3px solid #fff;
    border-top-color: #ffdd59;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
document.head.appendChild(style);

// Uncomment these if you want to use them
// initTypingEffect();
// initParallax();
// initPreloader();
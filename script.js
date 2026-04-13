// ====================================
// NEXUS AI - INTERACTIVITY & FEATURES
// ====================================

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Hamburger Menu Toggle
if (hamburger) {
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('active');

    // Animate hamburger
    const spans = this.querySelectorAll('span');
    spans.forEach((span, index) => {
      if (navLinks.classList.contains('active')) {
        if (index === 0) {
          span.style.transform = 'rotate(45deg) translateY(10px)';
        } else if (index === 1) {
          span.style.opacity = '0';
        } else if (index === 2) {
          span.style.transform = 'rotate(-45deg) translateY(-10px)';
        }
      } else {
        span.style.transform = 'none';
        span.style.opacity = '1';
      }
    });
  });

  // Close menu when link is clicked
  const navLinks_array = navLinks.querySelectorAll('a');
  navLinks_array.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(span => {
        span.style.transform = 'none';
        span.style.opacity = '1';
      });
    });
  });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Add active class to current navigation link
function setActiveNavLink() {
  const currentLocation = location.pathname.split('/').pop() || 'index.html';
  const menuItems = document.querySelectorAll('.nav-links a');

  menuItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentLocation || (currentLocation === '' && href === 'index.html')) {
      item.style.color = 'var(--accent-color)';
    } else {
      item.style.color = 'var(--secondary-text)';
    }
  });
}

// Set active nav link on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setActiveNavLink);
} else {
  setActiveNavLink();
}

// Add scroll effect to navigation bar
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('nav');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Add animation to elements on scroll (if Intersection Observer is supported)
if ('IntersectionObserver' in window) {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all feature cards and blog cards
  document.querySelectorAll('.feature-card, .blog-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
  });
}

// Form validation and submission (basic)
const handleFormSubmission = (formId) => {
  const form = document.getElementById(formId);
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Simple form validation
      const inputs = this.querySelectorAll('input[required], textarea[required]');
      let isValid = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--error-color)';
        } else {
          input.style.borderColor = 'var(--border-color)';
        }
      });

      if (isValid) {
        // In a real application, you would send this to a server
        console.log('Form submitted:', new FormData(this));
      }
    });

    // Remove error styling on focus
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('focus', function () {
        this.style.borderColor = 'var(--border-color)';
      });
    });
  }
};

// Initialize forms
handleFormSubmission('contactForm');
handleFormSubmission('loginForm');

// Add ripple effect on button clicks (optional enhancement)
document.querySelectorAll('.btn-primary, .btn-primary-large, .btn-secondary-large, .form-submit').forEach(button => {
  button.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.pointerEvents = 'none';
    ripple.style.transform = 'translate(-50%, -50%)';

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    const size = Math.max(rect.width, rect.height);
    const keyframes = [
      { width: '0px', height: '0px', opacity: 1 },
      { width: size + 'px', height: size + 'px', opacity: 0 }
    ];

    ripple.animate(keyframes, {
      duration: 600,
      easing: 'ease-out'
    });

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add keyboard navigation support
document.addEventListener('keydown', function (e) {
  // Escape key closes mobile menu
  if (e.key === 'Escape' && navLinks) {
    navLinks.classList.remove('active');
    if (hamburger) {
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(span => {
        span.style.transform = 'none';
        span.style.opacity = '1';
      });
    }
  }
});

// Update Dashboard Links for LAN Access
document.addEventListener('DOMContentLoaded', () => {
  const dashboardPort = '5173';
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;

  // Only update if not localhost to ensure we keep default behavior sane, 
  // but actually we want it to work even on localhost (which is the hostname anyway)
  // The key is replacing 'localhost' string in hrefs with the actual current hostname

  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    const dashboardUrl = `${protocol}//${hostname}:${dashboardPort}`;

    // Update all links pointing to localhost:5173
    document.querySelectorAll('a[href*="localhost:5173"]').forEach(link => {
      const originalHref = link.getAttribute('href');
      link.href = originalHref.replace('localhost:5173', `${hostname}:${dashboardPort}`);
      console.log(`Updated link: ${link.href}`);
    });
  }
});

// Add print styles
const style = document.createElement('style');
style.textContent = `
  @media print {
    nav, footer { display: none; }
    body { background: white; color: black; }
    a { color: #0066cc; text-decoration: underline; }
  }
`;
document.head.appendChild(style);

console.log('Nexus AI website loaded successfully!');

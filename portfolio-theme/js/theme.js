// Scroll to Top Button Functionality
(function() {
  'use strict';

  // Create scroll to top button
  function createScrollToTopButton() {
    const button = document.createElement('button');
    button.id = 'scrollToTop';
    button.innerHTML = '↑';
    button.setAttribute('aria-label', 'Scroll to top');
    button.title = 'Scroll to top';
    document.body.appendChild(button);
    return button;
  }

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    const scrollButton = createScrollToTopButton();

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollButton.classList.add('visible');
      } else {
        scrollButton.classList.remove('visible');
      }
    });

    // Scroll to top on click
    scrollButton.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    // Add animation to elements on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.hero-banner, .skills-grid-section, .project-cards-section, .contact-section');
    sections.forEach(function(section) {
      observer.observe(section);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#contact') {
          return; // Let default behavior handle these
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Add interactive skill bar animations (if skills exist)
    const skillItems = document.querySelectorAll('.skill-item');
    if (skillItems.length > 0) {
      skillItems.forEach(function(item, index) {
        item.style.animationDelay = (index * 0.1) + 's';
      });
    }

    // Add project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(function(card) {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });

    // Console log for debugging
    console.log('Portfolio theme JavaScript loaded successfully!');
  });
})();

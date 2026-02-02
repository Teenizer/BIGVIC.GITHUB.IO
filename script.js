/* ============================================
   VICTOR BONIFACE TRIBUTE WEBSITE
   JavaScript Functionality
   ============================================ */
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
  // ============================================
  // INITIALIZE COMPONENTS
  // ============================================
  
  initMobileMenu();
  initParticles();
  initScrollEffects();
  initSmoothScroll();
  setCurrentYear();
  initParallax();
  
});
// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (!mobileMenuBtn || !mobileMenu) return;
  
  mobileMenuBtn.addEventListener('click', function() {
      this.classList.toggle('active');
      mobileMenu.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
      link.addEventListener('click', function() {
          mobileMenuBtn.classList.remove('active');
          mobileMenu.classList.remove('active');
      });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
          mobileMenuBtn.classList.remove('active');
          mobileMenu.classList.remove('active');
      }
  });
}
// ============================================
// FLOATING PARTICLES
// ============================================
function initParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;
  
  const particleCount = 25;
  
  for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Random position
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      
      // Random animation delay and duration
      particle.style.animationDelay = (Math.random() * 2) + 's';
      particle.style.animationDuration = (2 + Math.random() * 3) + 's';
      
      // Random size
      const size = 2 + Math.random() * 4;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      
      particlesContainer.appendChild(particle);
  }
  
  // Add floating animation to particles
  animateParticles();
}
function animateParticles() {
  const particles = document.querySelectorAll('.particle');
  
  particles.forEach((particle, index) => {
      // Add subtle floating movement
      const floatKeyframes = [
          { transform: 'translateY(0) translateX(0)' },
          { transform: `translateY(${-10 - Math.random() * 20}px) translateX(${(Math.random() - 0.5) * 20}px)` },
          { transform: 'translateY(0) translateX(0)' }
      ];
      
      particle.animate(floatKeyframes, {
          duration: 3000 + Math.random() * 4000,
          iterations: Infinity,
          delay: index * 100
      });
  });
}
// ============================================
// SCROLL EFFECTS
// ============================================
function initScrollEffects() {
  const navbar = document.querySelector('.navbar');
  const highlightCards = document.querySelectorAll('.highlight-card');
  const sections = document.querySelectorAll('section');
  
  // Intersection Observer for fade-in animations
  const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
          }
      });
  }, observerOptions);
  
  // Apply initial hidden state and observe
  highlightCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
      observer.observe(card);
  });
  
  // Navbar background on scroll
  window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
          navbar.style.background = 'rgba(10, 10, 10, 0.95)';
      } else {
          navbar.style.background = 'linear-gradient(to bottom, rgba(0, 0, 0, 0.8), transparent)';
      }
  });
}
// ============================================
// PARALLAX EFFECT
// ============================================
function initParallax() {
  const heroGradient = document.querySelector('.hero-gradient');
  
  if (!heroGradient) return;
  
  window.addEventListener('scroll', function() {
      const scrollY = window.scrollY;
      heroGradient.style.transform = `translateY(${scrollY * 0.3}px)`;
  });
}
// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
      link.addEventListener('click', function(e) {
          e.preventDefault();
          
          const targetId = this.getAttribute('href');
          const targetElement = document.querySelector(targetId);
          
          if (targetElement) {
              const navbarHeight = 80;
              const targetPosition = targetElement.offsetTop - navbarHeight;
              
              window.scrollTo({
                  top: targetPosition,
                  behavior: 'smooth'
              });
          }
      });
  });
}
// ============================================
// UTILITY FUNCTIONS
// ============================================
function setCurrentYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
  }
}
// ============================================
// BONUS: Typing Effect for Hero (Optional)
// ============================================
function initTypingEffect() {
  const subtitle = document.querySelector('.hero-subtitle');
  if (!subtitle) return;
  
  const originalText = subtitle.textContent;
  subtitle.textContent = '';
  
  let charIndex = 0;
  
  function typeChar() {
      if (charIndex < originalText.length) {
          subtitle.textContent += originalText.charAt(charIndex);
          charIndex++;
          setTimeout(typeChar, 50);
      }
  }
  
  // Start typing after a delay
  setTimeout(typeChar, 1000);
}
// ============================================
// BONUS: Counter Animation for Stats
// ============================================
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
          element.textContent = target;
          clearInterval(timer);
      } else {
          element.textContent = Math.floor(current);
      }
  }, 16);
}
// ============================================
// Console Message
// ============================================
console.log('%c🇳🇬 Victor Boniface Tribute 🇳🇬', 
  'color: #fbbf24; font-size: 24px; font-weight: bold;');
console.log('%cMade with ❤️ and faith', 
  'color: #34d399; font-size: 14px;');
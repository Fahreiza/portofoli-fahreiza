/* 
  =========================================
  Rey's Premium Frontend Developer Portfolio
  Custom Scripts - High Interactivity
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     1. Mobile Menu Toggle
     ----------------------------------------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  /* -----------------------------------------
     2. Sticky Header scroll styling
     ----------------------------------------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  /* -----------------------------------------
     3. Typewriter Effect
     ----------------------------------------- */
  const typewriterText = document.getElementById('typewriter');
  const words = ['Frontend Developer.', 'UI/UX Enthusiast.', 'Creative Thinker.', 'Problem Solver.'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Remove character
      typewriterText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40; // delete faster
    } else {
      // Add character
      typewriterText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120; // typing speed
    }

    // Word is typed completely
    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 1500; // Pause at the end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length; // Next word
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
  }

  if (typewriterText) {
    type();
  }


  /* -----------------------------------------
     4. Interactive Canvas Particles Background
     ----------------------------------------- */
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const colors = ['#6366f1', '#06b6d4', '#a855f7'];

    // Mouse positions
    let mouse = {
      x: null,
      y: null,
      radius: 120 // Radius of influence around mouse
    };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Resize canvas
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }
    window.addEventListener('resize', resizeCanvas);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle Object
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; // 1px to 3px
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.baseOpacity = Math.random() * 0.3 + 0.1;
        this.opacity = this.baseOpacity;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        // Simple neon glow effect on canvas
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.restore();
      }

      update() {
        // Move particle
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
        if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

        // Mouse interaction (Magnetic / Glow Pull effect)
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            // Draw lines between mouse and particle
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = this.color;
            // Line gets stronger closer to the mouse
            ctx.globalAlpha = (1 - (distance / mouse.radius)) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.stroke();

            // Pull particle gently towards mouse
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let force = (mouse.radius - distance) / mouse.radius;
            let directionX = forceDirectionX * force * 0.6;
            let directionY = forceDirectionY * force * 0.6;

            this.x += directionX;
            this.y += directionY;
            this.opacity = Math.min(1.0, this.baseOpacity + force * 0.8);
          } else {
            if (this.opacity > this.baseOpacity) {
              this.opacity -= 0.02;
            }
          }
        } else {
          if (this.opacity > this.baseOpacity) {
            this.opacity -= 0.02;
          }
        }
      }
    }

    function initParticles() {
      particlesArray = [];
      // Number of particles proportional to screen width
      const numberOfParticles = Math.min(80, Math.floor(canvas.width / 20));
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      requestAnimationFrame(animate);
    }

    initParticles();
    animate();
  }


  /* -----------------------------------------
     5. Scroll Spy - Active Nav Link Highlight
     ----------------------------------------- */
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120; // offset for nav header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }
  });


  /* -----------------------------------------
     6. Scroll Reveal Animation & Stats / Skills trigger
     ----------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const statNumbers = document.querySelectorAll('.stat-num');
  
  let statsAnimated = false;
  let skillsAnimated = false;

  // Reveal elements function
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Animate skill progress bars
  function animateSkills() {
    if (skillsAnimated) return;
    skillBars.forEach(bar => {
      const targetPercent = bar.getAttribute('data-percentage');
      bar.style.width = targetPercent;
    });
    skillsAnimated = true;
  }

  // Count up stats numbers
  function animateStats() {
    if (statsAnimated) return;
    statNumbers.forEach(num => {
      const target = parseInt(num.getAttribute('data-val'));
      const duration = 1500; // 1.5 seconds count duration
      const startTime = performance.now();

      function updateNumber(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function for numbers slowdown at the end
        const easeOutQuad = progress * (2 - progress);
        const currentValue = Math.floor(easeOutQuad * target);
        
        num.textContent = currentValue + (target === 99 ? '%' : '+');

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          num.textContent = target + (target === 99 ? '%' : '+');
        }
      }
      requestAnimationFrame(updateNumber);
    });
    statsAnimated = true;
  }

  // Section observers for statistics and skills triggering
  const statsSection = document.getElementById('about');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
      }
    }, { threshold: 0.2 });
    statsObserver.observe(statsSection);
  }

  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateSkills();
      }
    }, { threshold: 0.2 });
    skillsObserver.observe(skillsSection);
  }


  /* -----------------------------------------
     7. Interactive 3D Avatar Tilt Effect
     ----------------------------------------- */
  const avatar = document.getElementById('avatar-interactive');
  if (avatar) {
    avatar.addEventListener('mousemove', (e) => {
      const rect = avatar.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2; // pixel distance from center X
      const y = e.clientY - rect.top - rect.height / 2; // pixel distance from center Y
      
      // Calculate tilt angles (max 12 deg tilt)
      const tiltX = -(y / (rect.height / 2)) * 12;
      const tiltY = (x / (rect.width / 2)) * 12;

      avatar.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
    });

    avatar.addEventListener('mouseleave', () => {
      avatar.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }


  /* -----------------------------------------
     8. Portfolio Project Gallery Filters
     ----------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Add a smooth fadeout-fadein transition on filter
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px) scale(0.95)';
        
        setTimeout(() => {
          if (filterVal === 'all' || cardCategory === filterVal) {
            card.classList.remove('hidden');
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        }, 300);
      });
    });
  });


  /* -----------------------------------------
     9. Interactive Contact Form & Validation
     ----------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const btnReset = document.getElementById('btn-success-reset');
  const btnSubmit = document.getElementById('btn-submit');

  if (contactForm && formSuccess && btnReset) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const subjectInput = document.getElementById('form-subject');
      const messageInput = document.getElementById('form-message');
      
      let isValid = true;

      // Simple Validation Styling
      [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ef4444'; // Red error border
          input.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.2)';
        } else {
          input.style.borderColor = 'rgba(255, 255, 255, 0.07)';
          input.style.boxShadow = 'none';
        }
      });

      // Email Format Check
      if (emailInput.value.trim() && !validateEmail(emailInput.value.trim())) {
        isValid = false;
        emailInput.style.borderColor = '#ef4444';
        emailInput.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.2)';
      }

      if (isValid) {
        // Show loading state
        const originalText = btnSubmit.innerHTML;
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = 'Mengirim Pesan... <i class="fa-solid fa-spinner fa-spin"></i>';

        // Simulate network latency (1.5 seconds)
        setTimeout(() => {
          // Hide loading
          btnSubmit.disabled = false;
          btnSubmit.innerHTML = originalText;
          
          // Clear inputs
          contactForm.reset();
          
          // Trigger floating labels reset (simulate focusouts)
          [nameInput, emailInput, subjectInput, messageInput].forEach(inp => {
            inp.dispatchEvent(new Event('blur'));
          });
          
          // Show beautiful success overlay
          formSuccess.classList.add('active');
        }, 1500);
      }
    });

    // Remove red borders immediately on user type
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(ctrl => {
      ctrl.addEventListener('input', () => {
        ctrl.style.borderColor = 'rgba(255, 255, 255, 0.07)';
        ctrl.style.boxShadow = 'none';
      });
    });

    // Reset Success Overlay
    btnReset.addEventListener('click', () => {
      formSuccess.classList.remove('active');
    });
  }

  function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.toLowerCase());
  }

});

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // 1. Header Scroll Effect
    // ----------------------------------------------------------------
    const header = document.getElementById('main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on startup

    // ----------------------------------------------------------------
    // 2. Mobile Menu Toggle
    // ----------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        mobileToggle.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    const closeMobileMenu = () => {
        mobileToggle.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ----------------------------------------------------------------
    // 3. Active Nav Link on Scroll (Intersection Observer)
    // ----------------------------------------------------------------
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobLinks = document.querySelectorAll('.mobile-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the core viewport area
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Update desktop links
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });

                // Update mobile links
                mobLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    };

    const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => sectionObserver.observe(section));

    // ----------------------------------------------------------------
    // 4. Automatic Profile Switcher (Side & Front profiles)
    // ----------------------------------------------------------------
    const imgProfileSide = document.getElementById('img-profile-side');
    const imgProfileFront = document.getElementById('img-profile-front');
    const profileFrame = document.querySelector('.profile-frame');

    let currentView = 'side';
    let autoSwitchInterval;

    const toggleProfileView = () => {
        if (currentView === 'side') {
            imgProfileSide.classList.remove('active');
            imgProfileFront.classList.add('active');
            currentView = 'front';
        } else {
            imgProfileSide.classList.add('active');
            imgProfileFront.classList.remove('active');
            currentView = 'side';
        }
    };

    // Auto switch every 3.5 seconds
    const startAutoSwitch = () => {
        autoSwitchInterval = setInterval(toggleProfileView, 3500);
    };

    const stopAutoSwitch = () => {
        clearInterval(autoSwitchInterval);
    };

    startAutoSwitch();

    // Toggle on click and pause auto switch briefly
    if (profileFrame) {
        profileFrame.addEventListener('click', () => {
            stopAutoSwitch();
            toggleProfileView();
            startAutoSwitch();
        });

        // Hover switches profile immediately and pauses timer
        profileFrame.addEventListener('mouseenter', () => {
            stopAutoSwitch();
            if (currentView === 'side') {
                toggleProfileView();
            }
        });

        // Resume timer on mouse leave
        profileFrame.addEventListener('mouseleave', () => {
            startAutoSwitch();
        });
    }

    // ----------------------------------------------------------------
    // 5. Skills Progress Bar Animation when in view
    // ----------------------------------------------------------------
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    // Store target widths from the inline styles and reset them to 0%
    const targetWidths = [];
    skillBars.forEach((bar, index) => {
        targetWidths[index] = bar.style.width || '100%';
        bar.style.width = '0%';
    });

    const triggerSkillAnimation = () => {
        skillBars.forEach((bar, index) => {
            bar.style.width = targetWidths[index];
        });
    };

    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                triggerSkillAnimation();
                observer.unobserve(entry.target); // Animate once only
            }
        });
    }, { threshold: 0.15 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // ----------------------------------------------------------------
    // 6. Stats Count-Up Animation
    // ----------------------------------------------------------------
    const aboutSection = document.getElementById('about');
    const statElements = [
        { id: 'stat-years', target: 2, suffix: '+' },
        { id: 'stat-projects', target: 350, suffix: '+' },
        { id: 'stat-coffee', target: 40, suffix: 'ms' },
        { id: 'stat-github', target: 500, suffix: '+' }
    ];

    const animateStats = () => {
        statElements.forEach(stat => {
            const el = document.getElementById(stat.id);
            if (!el) return;
            
            let current = 0;
            const target = stat.target;
            const duration = 1500; // ms
            const stepTime = Math.max(Math.floor(duration / target), 10);
            
            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    el.textContent = `${target}${stat.suffix}`;
                    clearInterval(timer);
                } else {
                    el.textContent = `${current}${stat.suffix}`;
                }
            }, stepTime);
        });
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target); // Animate once only
            }
        });
    }, { threshold: 0.2 });

    if (aboutSection) {
        statsObserver.observe(aboutSection);
    }

    // ----------------------------------------------------------------
    // 7. Contact Form Simulation
    // ----------------------------------------------------------------
    const contactForm = document.getElementById('portfolio-contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = document.getElementById('form-spinner');
    const successOverlay = document.getElementById('form-success');
    const successCloseBtn = document.getElementById('success-close-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show Loading State
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            spinner.style.display = 'inline-block';
            
            // Simulate API Transmission Delay
            setTimeout(() => {
                // Reset loading button state
                submitBtn.disabled = false;
                btnText.style.display = 'inline-flex';
                spinner.style.display = 'none';
                
                // Show Success Popup
                successOverlay.classList.add('active');
                
                // Clear the form
                contactForm.reset();
            }, 1800);
        });
    }

    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', () => {
            successOverlay.classList.remove('active');
        });
    }
});

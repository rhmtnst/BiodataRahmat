document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ==========================================
    // 1. SPLASH SCREEN (HANYA DI INDEX.HTML)
    // ==========================================
    const splashScreen = document.getElementById('splashScreen');
    const splashBtn = document.getElementById('splashBtn');
    const splashProgress = document.getElementById('splashProgress');
    const splashParticles = document.getElementById('splashParticles');

    if (splashScreen && splashBtn && splashProgress) {
        let progress = 0;
        let progressInterval;

        // Create splash particles
        if (splashParticles) {
            for (let i = 0; i < 40; i++) {
                const particle = document.createElement('div');
                particle.className = 'splash-particle';
                const size = Math.random() * 4 + 2;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
                particle.style.animationDelay = `${Math.random() * 10}s`;
                particle.style.opacity = Math.random() * 0.3 + 0.1;
                splashParticles.appendChild(particle);
            }
        }

        // Auto progress
        progressInterval = setInterval(() => {
            progress += Math.random() * 2;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
            }
            splashProgress.style.width = progress + '%';
        }, 100);

        // Start button - langsung pindah ke home.html
        splashBtn.addEventListener('click', () => {
            clearInterval(progressInterval);
            splashProgress.style.width = '100%';
            
            setTimeout(() => {
                splashScreen.classList.add('hide');
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 800);
            }, 400);
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                splashBtn.click();
            }
        });
    }

    // ==========================================
    // 2. PAGE WRAPPER ANIMATION
    // ==========================================
    const wrapper = document.getElementById('pageWrapper');
    if (wrapper) {
        setTimeout(() => {
            wrapper.classList.add('visible');
        }, 100);
    }

    // ==========================================
    // 3. NAVIGATION
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) {
                hamburger.classList.remove('active');
                if (navMenu) navMenu.classList.remove('active');
            }
        });
    });

    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ==========================================
    // 4. THEME TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.querySelector('i').className = 'fas fa-sun';
        }

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggle.querySelector('i').className = 'fas fa-moon';
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggle.querySelector('i').className = 'fas fa-sun';
            }
        });
    }

    // ==========================================
    // 5. TYPING EFFECT
    // ==========================================
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const roles = [
            'Mis Al-Hidayah',
            'MTsN 1 Medan',
            'SMK Negeri 1 Patumbak',
            'UNIMED'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                typingText.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingText.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = 1500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500;
            }

            setTimeout(typeEffect, typingSpeed);
        }

        setTimeout(typeEffect, 1000);
    }

    // ==========================================
    // 6. SKILL BARS ANIMATION
    // ==========================================
    const skillBars = document.querySelectorAll('.skill-progress');
    let skillsAnimated = false;

    function animateSkills() {
        if (skillsAnimated) return;
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
        skillsAnimated = true;
    }

    // ==========================================
    // 7. COUNTER ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        statNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            let current = 0;
            const increment = target / 40;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.round(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            updateCounter();
        });
        countersAnimated = true;
    }

    // ==========================================
    // 8. EXPAND / COLLAPSE
    // ==========================================
    document.querySelectorAll('.expand-btn, .org-expand-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const content = document.getElementById(targetId);
            if (!content) return;
            
            const parent = this.closest('.timeline-expand, .org-expand');
            if (parent) {
                parent.parentElement.querySelectorAll('.expand-content.active, .org-expand-content.active')
                    .forEach(s => {
                        if (s.id !== targetId) {
                            s.classList.remove('active');
                            const siblingBtn = s.closest('.timeline-expand, .org-expand')
                                .querySelector('.expand-btn, .org-expand-btn');
                            if (siblingBtn) siblingBtn.classList.remove('active');
                        }
                    });
            }
            
            content.classList.toggle('active');
            this.classList.toggle('active');
            
            const span = this.querySelector('span');
            if (span) {
                span.textContent = content.classList.contains('active') ? 'Sembunyikan Detail' : 'Lihat Detail';
            }
        });
    });

    // ==========================================
    // 9. SCROLL OBSERVER
    // ==========================================
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                
                if (target.classList.contains('skills') || target.closest('.skills')) {
                    animateSkills();
                }
                if (target.classList.contains('about-stats') || target.closest('.about-stats')) {
                    animateCounters();
                }
                if (target.classList.contains('org-card')) {
                    target.classList.add('visible');
                }
                
                const delay = parseInt(target.getAttribute('data-delay')) || 0;
                setTimeout(() => {
                    target.style.opacity = '1';
                    target.style.transform = 'translateY(0)';
                }, delay);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-delay]').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    document.querySelectorAll('.org-card').forEach(el => {
        observer.observe(el);
    });

    // ==========================================
    // 10. CONTACT FORM
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-primary');
            const originalHTML = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Terkirim!';
                submitBtn.style.background = 'linear-gradient(135deg, #9CAB84, #C5D89D)';
                
                showNotification('✅ Pesan berhasil dikirim! Saya akan membalas dalam 24 jam.');
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 2000);
            }, 2000);
        });
    }

    // ==========================================
    // 11. NOTIFICATION
    // ==========================================
    function showNotification(message) {
        const existing = document.querySelector('.notification-toast');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.className = 'notification-toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(50px)';
            toast.style.transition = '0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // ==========================================
    // 12. PAGE DOTS NAVIGATION
    // ==========================================
    document.querySelectorAll('.page-dot').forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const pages = ['home.html', 'about.html', 'experience.html', 'organization.html', 'skills.html', 'contact.html'];
            if (pages[index]) {
                window.location.href = pages[index];
            }
        });
    });

    // ==========================================
    // 13. EFEK KREATIF - SHAPE PARALLAX
    // ==========================================
    document.addEventListener('mousemove', (e) => {
        const shapes = document.querySelectorAll('.hero-shape, .shape');
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        shapes.forEach((shape, index) => {
            const speed = 0.5 + index * 0.1;
            shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });

    // ==========================================
    // 14. EFEK SCROLL PROGRESS BAR
    // ==========================================
    if (!document.getElementById('splashScreen')) {
        const bar = document.createElement('div');
        bar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            background: var(--gradient-primary, linear-gradient(135deg, #9CAB84, #C5D89D));
            z-index: 9999;
            width: 0%;
            transition: width 0.1s linear;
            border-radius: 0 4px 4px 0;
        `;
        bar.id = 'scrollProgress';
        document.body.appendChild(bar);
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            bar.style.width = progress + '%';
        });
    }

    // ==========================================
    // 15. EFEEK GLOW PADA SKILL BAR
    // ==========================================
    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            const glow = item.querySelector('.skill-progress-glow');
            if (glow) glow.style.opacity = '0.5';
        });
        item.addEventListener('mouseleave', () => {
            const glow = item.querySelector('.skill-progress-glow');
            if (glow) glow.style.opacity = '0';
        });
    });

    console.log('🌿 Portofolio kreatif siap! Selamat berkarya! ✨');
});
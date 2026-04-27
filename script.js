/* ===================================================
   PROF.SSA FEDERICA GARDINI - INTERACTIONS
   =================================================== */

(function () {
    'use strict';

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.getElementById('navbar');

    function handleScroll() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ========== MOBILE MENU ==========
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute(
            'aria-label',
            navMenu.classList.contains('active') ? 'Chiudi menu' : 'Apri menu'
        );
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ========== ACTIVE NAV LINK ON SCROLL ==========
    const sections = document.querySelectorAll('section[id]');

    function setActiveLink() {
        const scrollY = window.pageYOffset;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (link) {
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinks.forEach((l) => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', setActiveLink, { passive: true });

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const targetPosition =
                    target.getBoundingClientRect().top + window.pageYOffset - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            }
        });
    });

    // ========== FADE-IN ON SCROLL (Intersection Observer) ==========
    const fadeTargets = document.querySelectorAll(
        '.section-header, .about-grid, .timeline-item, .exp-card, .docenza-block, .highlight-box, .impegno-card, .convegni-block, .contatti-wrapper'
    );

    fadeTargets.forEach((el) => el.classList.add('fade-in'));

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px',
            }
        );

        fadeTargets.forEach((el) => observer.observe(el));
    } else {
        // Fallback
        fadeTargets.forEach((el) => el.classList.add('visible'));
    }

    // ========== STAGGER ANIMATION FOR CARDS ==========
    // Note: only stagger the fade-in effect, not the hover/expand transitions
    const cardGroups = [
        document.querySelectorAll('.timeline-item'),
        document.querySelectorAll('.impegno-card'),
    ];

    cardGroups.forEach((group) => {
        group.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.08}s`;
        });
    });

    // ========== EXPANDABLE EXPERIENCE CARDS ==========
    const expCards = document.querySelectorAll('.exp-card');

    function toggleCard(card) {
        const isExpanded = card.classList.toggle('expanded');
        card.setAttribute('aria-expanded', String(isExpanded));
        const details = card.querySelector('.exp-details');
        if (details) details.setAttribute('aria-hidden', String(!isExpanded));
    }

    expCards.forEach((card) => {
        card.addEventListener('click', (e) => {
            // Avoid triggering when clicking on links/buttons inside the card
            if (e.target.closest('a, button')) return;
            toggleCard(card);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard(card);
            }
            if (e.key === 'Escape' && card.classList.contains('expanded')) {
                toggleCard(card);
            }
        });
    });

    // ========== DYNAMIC YEAR ==========
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ========== STAT COUNTERS ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounter(element, finalValue, suffix = '') {
        const duration = 1800;
        const startTime = performance.now();
        const numeric = parseInt(finalValue, 10);

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(numeric * eased);
            element.textContent = value + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = finalValue;
            }
        }

        requestAnimationFrame(update);
    }

    function checkCounters() {
        if (countersAnimated) return;
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const rect = hero.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            countersAnimated = true;
            statNumbers.forEach((stat) => {
                const text = stat.textContent.trim();
                const match = text.match(/^(\d+)(.*)$/);
                if (match) {
                    animateCounter(stat, text, '');
                    const original = text;
                    const num = parseInt(match[1], 10);
                    const suffix = match[2];
                    stat.textContent = '0' + suffix;

                    const startTime = performance.now();
                    const duration = 1800;

                    function tick(now) {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        stat.textContent = Math.floor(num * eased) + suffix;
                        if (progress < 1) {
                            requestAnimationFrame(tick);
                        } else {
                            stat.textContent = original;
                        }
                    }

                    requestAnimationFrame(tick);
                }
            });
        }
    }

    window.addEventListener('load', checkCounters);
    window.addEventListener('scroll', checkCounters, { passive: true });

    // ========== KEYBOARD NAVIGATION ==========
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
})();

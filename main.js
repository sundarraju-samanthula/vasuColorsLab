/**
 * Vasu Color Lab - Sapphire & Silk Elite Interaction Engine
 * Implements 3D Tilt, Sapphire Stardust, and Azure Glow Orbs
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initSapphireStardust();
    initAzureGlowOrbs();
    init3DTilt();
    initNavbarScroll();
    initScrollReveal();
    initSmoothScroll();
    initMagneticElements();
});

/**
 * Visual Scroll Progress Bar (Azure Gradient)
 */
function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        bar.style.width = scrolled + "%";
    }, { passive: true });
}

/**
 * Sapphire Stardust Particle Engine
 * Updates the Gold Dust to a pulsing Azure & Sapphire theme
 */
function initSapphireStardust() {
    const canvas = document.getElementById('gold-dust-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const particleCount = 120;

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() { this.init(); }
        init() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.1;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.speedY = Math.random() * 0.6 - 0.3;
            this.opacity = Math.random() * 0.5;
            this.fadeSpeed = 0.003 + Math.random() * 0.008;
            this.growing = true;
            // Azure/Blue color range
            this.hue = 180 + Math.random() * 40; // 180 (Cyan) to 220 (Blue)
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.x < 0) this.x = canvas.width; if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height; if (this.y > canvas.height) this.y = 0;
            if (this.growing) { this.opacity += this.fadeSpeed; if (this.opacity >= 0.7) this.growing = false; }
            else { this.opacity -= this.fadeSpeed; if (this.opacity <= 0.1) this.growing = true; }
        }
        draw() {
            ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;
            ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
            // Subtle glow
            ctx.shadowBlur = 5;
            ctx.shadowColor = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;
        }
    }
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());
    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    };
    animate();
}

/**
 * Azure Glow Orbs - Environmental Depth
 */
function initAzureGlowOrbs() {
    const orbCount = 3;
    const orbs = [];
    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement('div');
        orb.className = 'glow-orb';
        document.body.appendChild(orb);
        orbs.push({
            el: orb,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 1,
            vy: (Math.random() - 0.5) * 1
        });
    }

    const animateOrbs = () => {
        orbs.forEach(orb => {
            orb.x += orb.vx; orb.y += orb.vy;
            if (orb.x < -300 || orb.x > window.innerWidth + 300) orb.vx *= -1;
            if (orb.y < -300 || orb.y > window.innerHeight + 300) orb.vy *= -1;
            orb.el.style.transform = `translate(${orb.x}px, ${orb.y}px)`;
        });
        requestAnimationFrame(animateOrbs);
    };
    animateOrbs();
}

/**
 * 3D Tilt Engine (Sapphire Optimized)
 */
function init3DTilt() {
    const cards = document.querySelectorAll('.card, .gallery-item');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;
            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)`;
        });
    });
}

/**
 * Magnetic Interaction Engine
 */
function initMagneticElements() {
    const magneticItems = document.querySelectorAll('.cta-btn, .brand, .socials a, .nav-links a');

    magneticItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const strength = item.classList.contains('cta-btn') ? 0.35 : 0.25;
            item.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translate(0px, 0px)';
        });
    });
}

/**
 * Navbar scroll logic
 */
function initNavbarScroll() {
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }, { passive: true });
}

/**
 * Staggered Reveal
 */
function initScrollReveal() {
    const options = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const targets = entry.target.querySelectorAll('.card, .gallery-item, .testimonial, .footer-col');
                if (targets.length > 0) {
                    targets.forEach((t, i) => {
                        t.style.transitionDelay = `${i * 0.12}s`;
                        t.classList.add('active');
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, options);
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/**
 * Smooth internal links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = 85;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.pageYOffset - navHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
}

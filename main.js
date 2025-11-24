gsap.registerPlugin(ScrollTrigger);

// Cursor elements
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Check if device is mobile/tablet
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

if (!isMobile && cursorDot && cursorOutline) {
    let mouse = { x: 0, y: 0 };
    let cursorPos = { x: 0, y: 0 };
    let outlinePos = { x: 0, y: 0 };

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    document.addEventListener('mouseleave', () => {
        cursorDot.classList.add('hidden');
        cursorOutline.classList.add('hidden');
    });

    document.addEventListener('mouseenter', () => {
        cursorDot.classList.remove('hidden');
        cursorOutline.classList.remove('hidden');
    });

    function animateCursor() {
        cursorPos.x += (mouse.x - cursorPos.x) * 0.25;
        cursorPos.y += (mouse.y - cursorPos.y) * 0.25;
        
        outlinePos.x += (mouse.x - outlinePos.x) * 0.15;
        outlinePos.y += (mouse.y - outlinePos.y) * 0.15;
        
        cursorDot.style.left = `${cursorPos.x}px`;
        cursorDot.style.top = `${cursorPos.y}px`;
        
        cursorOutline.style.left = `${outlinePos.x}px`;
        cursorOutline.style.top = `${outlinePos.y}px`;
        
        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    const hoverElements = document.querySelectorAll(
        'a, button, .partner-card, .project-video-wrapper, input, textarea, ' +
        '.nav-link, .social-link, .project-link, .submit-btn, ' +
        '.project-tags span, .partner-skills span, .footer-links a'
    );

    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
            cursorOutline.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
            cursorOutline.classList.remove('hover');
        });
    });

    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        ripple.style.width = '5px';
        ripple.style.height = '5px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(108, 92, 231, 0.6)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '2147483645';
        document.body.appendChild(ripple);
        
        gsap.to(ripple, {
            width: '100px',
            height: '100px',
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => ripple.remove()
        });
    });
}

// Hero animations
gsap.from('.hero-title .line', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: 'power4.out',
    delay: 0.3
});

gsap.from('.hero-subtitle', {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.9,
    ease: 'power4.out'
});

gsap.from('.scroll-indicator', {
    opacity: 0,
    y: -20,
    duration: 1,
    delay: 1.2,
    ease: 'power4.out'
});

// Tilt effect for partner cards (disabled on mobile)
if (!isMobile) {
    document.querySelectorAll('.partner-card').forEach(card => {
        let cardX = 0;
        let cardY = 0;
        let currentX = 0;
        let currentY = 0;
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            cardX = (y - centerY) / 20;
            cardY = (centerX - x) / 20;
        });
        
        card.addEventListener('mouseleave', () => {
            cardX = 0;
            cardY = 0;
        });
        
        function animateTilt() {
            currentX += (cardX - currentX) * 0.1;
            currentY += (cardY - currentY) * 0.1;
            
            card.style.transform = `perspective(1000px) rotateX(${currentX}deg) rotateY(${currentY}deg)`;
            
            requestAnimationFrame(animateTilt);
        }
        
        animateTilt();
    });
}

// Section title animations
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power4.out'
    });
});

// Partner cards animation
gsap.from('.partner-card', {
    scrollTrigger: {
        trigger: '.partners-grid',
        start: 'top 75%',
    },
    y: 80,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
});

// Partner card elements animations
if (window.innerWidth > 768) {
    gsap.from('.partner-img', {
        scrollTrigger: {
            trigger: '.partners-grid',
            start: 'top 75%',
        },
        scale: 0,
        rotation: 360,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        delay: 0.2
    });

    gsap.from('.partner-name', {
        scrollTrigger: {
            trigger: '.partners-grid',
            start: 'top 75%',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.4
    });

    gsap.from('.partner-skills span', {
        scrollTrigger: {
            trigger: '.partners-grid',
            start: 'top 75%',
        },
        scale: 0,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'back.out(2)',
        delay: 0.6
    });
}

// Project items animation
gsap.utils.toArray('.project-item').forEach((project, index) => {
    const xValue = window.innerWidth > 768 ? (index % 2 === 0 ? -80 : 80) : 0;
    
    gsap.from(project, {
        scrollTrigger: {
            trigger: project,
            start: 'top 85%',
        },
        x: xValue,
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
});

// Contact form animation
gsap.from('.contact-form', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 75%',
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = window.innerWidth < 768 ? 70 : 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Partner card hover effect (desktop only)
if (!isMobile) {
    document.querySelectorAll('.partner-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                boxShadow: '0 30px 80px rgba(108, 92, 231, 0.5)',
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                boxShadow: '0 15px 50px rgba(108, 92, 231, 0.3)',
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// EmailJS contact form submission
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        emailjs.sendForm(
            'service_qn55l3a',
            'template_9ayb8ye',
            contactForm
        )
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            
            gsap.to(submitBtn, {
                scale: 1.05,
                duration: 0.2,
                yoyo: true,
                repeat: 1,
                onComplete: () => {
                    submitBtn.innerHTML = '<span>✓ Message Sent!</span>';
                    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    submitBtn.style.opacity = '1';
                    
                    contactForm.reset();
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                    }, 3000);
                }
            });
        })
        .catch((error) => {
            console.log('FAILED...', error);
            
            gsap.to(submitBtn, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                onComplete: () => {
                    submitBtn.innerHTML = '<span>✗ Failed. Try Again</span>';
                    submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                    submitBtn.style.opacity = '1';
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                    }, 3000);
                }
            });
        });
    });
}

// Optimize scroll performance
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            ticking = false;
        });
        ticking = true;
    }
});

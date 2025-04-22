// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLink = document.querySelectorAll('.nav-link');
const nav = document.querySelector('nav');
const themeToggle = document.querySelector('.theme-toggle');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLink.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});


// Scroll reveal animation
const revealElements = document.querySelectorAll('.section');

function checkReveal() {
    const triggerBottom = window.innerHeight * 0.8;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {
            element.classList.add('revealed');
        }
    });
}

// Initial check on page load
window.addEventListener('load', checkReveal);

// Check on scroll
window.addEventListener('scroll', checkReveal);

// Project image hover effect
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const overlay = card.querySelector('.project-overlay');

    card.addEventListener('mouseenter', () => {
        overlay.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
        overlay.style.opacity = '0';
    });
});

// Add a loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});


// Theme Toggle Functionality
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    } else if (savedTheme === 'dark') {
        document.body.classList.add('inverted-theme');
    }
}

// Initialize theme on page load
initTheme();

// Invert-based Dark Theme Toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'light') {
        document.body.classList.remove('light-theme');
        document.body.classList.add('inverted-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('inverted-theme');
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
});

// Add current year to footer copyright
const yearSpan = document.querySelector('.current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Statistics counter animation
function animateCounter(element, target) {
    const duration = 2000; // Animation duration in milliseconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(progress * target);

        if (frame === totalFrames) {
            clearInterval(counter);
            element.textContent = target;
        } else {
            element.textContent = currentCount;
        }
    }, frameDuration);
}

// Initialize statistics counters when section is in view
const statsSection = document.getElementById('statistics');
const repoCount = document.getElementById('repo-count');
const projectCount = document.getElementById('project-count');
const internshipCount = document.getElementById('internship-count');

let statsAnimated = false;

function checkStats() {
    if (statsSection && !statsAnimated) {
        const sectionTop = statsSection.getBoundingClientRect().top;
        const triggerBottom = window.innerHeight * 0.8;

        if (sectionTop < triggerBottom) {
            // Get the target values from the HTML
            const repoTarget = parseInt(repoCount.textContent);
            const projectTarget = parseInt(projectCount.textContent);
            const internshipTarget = parseInt(internshipCount.textContent);

            // Reset to zero before animation
            repoCount.textContent = '0';
            projectCount.textContent = '0';
            internshipCount.textContent = '0';

            // Start animations
            animateCounter(repoCount, repoTarget);
            animateCounter(projectCount, projectTarget);
            animateCounter(internshipCount, internshipTarget);

            statsAnimated = true;
        }
    }
}

// Check stats on page load and scroll
window.addEventListener('load', checkStats);
window.addEventListener('scroll', checkStats);

// Photography section effects
const photographySection = document.getElementById('photography');
const photographyImage = document.querySelector('.photography-image');
const photographyTitle = document.getElementById('photography-title');

function handlePhotographyEffects() {
    if (photographySection && photographyImage) {
        const sectionTop = photographySection.getBoundingClientRect().top;
        const sectionHeight = photographySection.offsetHeight;
        const windowHeight = window.innerHeight;

        // Calculate how far into the section we've scrolled (0 to 1)
        let scrollProgress = 0;

        if (sectionTop < windowHeight && sectionTop > -sectionHeight) {
            // We're viewing the section
            scrollProgress = Math.min(1, Math.max(0, 1 - (sectionTop / windowHeight)));

            // Start with a zoomed in view and zoom out as we scroll
            const scale = 1.5 - (scrollProgress * 0.5); // Scale from 1.5 to 1.0
            photographyImage.style.transform = `scale(${scale})`;

            // Increase text size as we scroll down
            if (photographyTitle) {
                // Base size is 4rem, increase up to 6rem based on scroll progress
                const fontSize = 4 + (scrollProgress * 2);
                photographyTitle.style.fontSize = `${fontSize}rem`;
            }
        }
    }
}

// Gallery functionality
const gallerySlider = document.querySelector('.gallery-slider');
const gallerySlides = document.querySelectorAll('.gallery-slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicators = document.querySelectorAll('.gallery-indicator');

let currentSlide = 0;
const slideCount = gallerySlides.length;

function updateGallery() {
    // Update slider position
    if (gallerySlider) {
        gallerySlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Update indicators
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    updateGallery();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateGallery();
}

// Initialize gallery
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Add indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            updateGallery();
        });
    });

    // Auto-advance gallery every 5 seconds
    setInterval(nextSlide, 5000);
}

// Check photography effects on scroll
window.addEventListener('load', handlePhotographyEffects);
window.addEventListener('scroll', handlePhotographyEffects);

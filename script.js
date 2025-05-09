// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinkList = document.querySelectorAll('.nav-link');
const nav = document.querySelector('nav');
const themeToggleElement = document.querySelector('.theme-toggle');
const heroTitleAnimate = document.querySelector('.hero-title-animate'); // For typewriter caret removal

// Mobile Menu Toggle
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive.toString());
    });
}

// Close mobile menu when a link is clicked
if (navLinkList.length > 0 && hamburger && navLinks) {
    navLinkList.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// Navbar scroll effect
if (nav) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            let offset = 80;
            if (nav && nav.offsetHeight > 0) {
                offset = nav.offsetHeight;
            }
            window.scrollTo({
                top: targetElement.offsetTop - offset,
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

// Project image hover effect
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    const overlay = card.querySelector('.project-overlay');
    if (overlay) {
        card.addEventListener('mouseenter', () => { overlay.style.opacity = '1'; });
        card.addEventListener('mouseleave', () => { overlay.style.opacity = '0'; });
    }
});

// Add a loading animation
window.addEventListener('load', () => { document.body.classList.add('loaded'); });

// Theme Toggle Functionality
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
}
if (themeToggleElement) {
    initTheme();
    function toggleThemeAction() {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'light') {
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    }
    themeToggleElement.addEventListener('click', toggleThemeAction);
    themeToggleElement.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleThemeAction();
        }
    });
}

// Add current year to footer copyright
const yearSpan = document.querySelector('.current-year');
if (yearSpan) { yearSpan.textContent = new Date().getFullYear(); }

// Statistics counter animation
function animateCounter(element, target) {
    const duration = 2000, frameDuration = 1000 / 60, totalFrames = Math.round(duration / frameDuration);
    let frame = 0;
    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(progress * target);
        if (frame >= totalFrames) {
            clearInterval(counter);
            element.textContent = target;
        } else {
            element.textContent = currentCount;
        }
    }, frameDuration);
}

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
            const repoTarget = repoCount ? parseInt(repoCount.textContent, 10) || 0 : 0;
            const projectTarget = projectCount ? parseInt(projectCount.textContent, 10) || 0 : 0;
            const internshipTarget = internshipCount ? parseInt(internshipCount.textContent, 10) || 0 : 0;
            if (repoCount) repoCount.textContent = '0';
            if (projectCount) projectCount.textContent = '0';
            if (internshipCount) internshipCount.textContent = '0';
            if (repoCount && repoTarget > 0) animateCounter(repoCount, repoTarget);
            if (projectCount && projectTarget > 0) animateCounter(projectCount, projectTarget);
            if (internshipCount && internshipTarget > 0) animateCounter(internshipCount, internshipTarget);
            statsAnimated = true;
        }
    }
}

// Function to dynamically set height of parallax sections
function setParallaxSectionsHeight() {
    const parallaxSections = document.querySelectorAll('.photography-parallax');
    parallaxSections.forEach(section => {
        section.style.height = window.innerHeight + 'px';
    });
}

// Photography/Parallax section effects function
function handlePhotographyEffects(sectionElem, imageElem, titleElem, config) {
    if (!sectionElem || !imageElem) return;
    const sectionRect = sectionElem.getBoundingClientRect();
    const sectionTop = sectionRect.top;
    const windowHeight = window.innerHeight;
    let scrollProgress = 0;
    if (sectionTop > windowHeight) scrollProgress = 0;
    else if (sectionTop < -sectionRect.height) scrollProgress = 1;
    else scrollProgress = Math.max(0, Math.min(1, (windowHeight - sectionTop) / windowHeight));
    let currentConfig = { ...config.desktop };
    if (window.innerWidth <= config.mobileBreakpoint) {
        currentConfig = { ...config.desktop, ...config.mobile };
    }
    const imageScale = currentConfig.initialImageScale - (scrollProgress * (currentConfig.initialImageScale - currentConfig.finalImageScale));
    imageElem.style.transform = `scale(${imageScale})`;
    if (titleElem) {
        let titleSize;
        if (currentConfig.textZoomOut) {
            titleSize = currentConfig.initialTitleSize - (scrollProgress * (currentConfig.initialTitleSize - currentConfig.finalTitleSize));
            titleElem.style.fontSize = `${Math.max(currentConfig.finalTitleSize, titleSize)}rem`;
        } else {
            titleSize = currentConfig.initialTitleSize + (scrollProgress * (currentConfig.finalTitleSize - currentConfig.initialTitleSize));
            titleSize = Math.min(currentConfig.finalTitleSize, Math.max(currentConfig.initialTitleSize, titleSize));
            titleElem.style.fontSize = `${titleSize}rem`;
        }
    }
}

// Gallery functionality (slider)
const gallerySlider = document.querySelector('.gallery-slider');
const gallerySlides = document.querySelectorAll('.gallery-slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicators = document.querySelectorAll('.gallery-indicator');
let currentSlide = 0;
const slideCount = gallerySlides.length;
let galleryInterval;

function updateGallery() {
    if (!gallerySlider || slideCount === 0) return;
    gallerySlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    indicators.forEach((indicator, index) => {
        const isActive = index === currentSlide;
        indicator.classList.toggle('active', isActive);
        indicator.setAttribute('aria-selected', isActive.toString());
    });
}
function nextSlide() { if (slideCount === 0) return; currentSlide = (currentSlide + 1) % slideCount; updateGallery(); }
function prevSlide() { if (slideCount === 0) return; currentSlide = (currentSlide - 1 + slideCount) % slideCount; updateGallery(); }
function startGalleryAutoplay() { if (slideCount > 1) galleryInterval = setInterval(nextSlide, 5000); }
function stopGalleryAutoplay() { clearInterval(galleryInterval); }

if (prevBtn && nextBtn && slideCount > 0) {
    prevBtn.addEventListener('click', () => { prevSlide(); stopGalleryAutoplay(); });
    nextBtn.addEventListener('click', () => { nextSlide(); stopGalleryAutoplay(); });
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => { currentSlide = index; updateGallery(); stopGalleryAutoplay(); });
        indicator.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); currentSlide = index; updateGallery(); stopGalleryAutoplay(); } });
    });
    startGalleryAutoplay();
    updateGallery();
}

// Define configurations for parallax effects
const parallaxConfig = {
    index: { mobileBreakpoint: 768, desktop: { textZoomOut: false, initialImageScale: 1.5, finalImageScale: 1.0, initialTitleSize: 4, finalTitleSize: 6, }, mobile: { initialImageScale: 1.2, finalImageScale: 1.0, initialTitleSize: 2.5, finalTitleSize: 3.5, } },
    gallery: { mobileBreakpoint: 768, desktop: { textZoomOut: true, initialImageScale: 1.5, finalImageScale: 1.0, initialTitleSize: 5, finalTitleSize: 3, }, mobile: { initialImageScale: 1.3, finalImageScale: 1.0, initialTitleSize: 3.5, finalTitleSize: 2.5, } }
};

// General Scroll Handler
function generalScrollHandler() {
    const indexPhotoSection = document.getElementById('photography');
    if (indexPhotoSection) {
        const indexParallaxContainer = indexPhotoSection.querySelector('.photography-parallax');
        if (indexParallaxContainer) {
            const indexImage = indexParallaxContainer.querySelector('.photography-image-container .photography-image');
            const indexTitle = indexParallaxContainer.querySelector('.photography-title-container #photography-title');
            if (indexImage && indexTitle) handlePhotographyEffects(indexParallaxContainer, indexImage, indexTitle, parallaxConfig.index);
        }
    }
    if (window.location.pathname.includes('gallery.html')) {
        const galleryParallaxSection = document.querySelector('body.page-gallery section.photography-parallax');
        if (galleryParallaxSection) {
            const galleryImage = galleryParallaxSection.querySelector('.photography-image-container .photography-image');
            const galleryTitle = galleryParallaxSection.querySelector('.photography-title-container #photography-title');
            if (galleryImage && galleryTitle) handlePhotographyEffects(galleryParallaxSection, galleryImage, galleryTitle, parallaxConfig.gallery);
        }
    }
    if (typeof checkReveal === 'function') checkReveal();
    if (typeof checkStats === 'function') checkStats();
}

let scrollTimeout;
function throttledGeneralScrollHandler() { if (scrollTimeout) window.cancelAnimationFrame(scrollTimeout); scrollTimeout = window.requestAnimationFrame(generalScrollHandler); }

// Remove blinking caret after typing animation for hero title
if (heroTitleAnimate) {
    // The duration of the 'typing' animation is 2s (2000ms).
    // The caret removal should happen after this + a small buffer if needed.
    const typingDuration = 2000;
    setTimeout(() => {
        heroTitleAnimate.style.borderRightColor = 'transparent'; // Make caret transparent
        // To stop the blinking animation specifically while keeping the border:
        heroTitleAnimate.style.animation = heroTitleAnimate.style.animation.replace(/blink-caret[^,]*,?/g, '').trim();
        // If fadeInDown is the last animation, and you only want to remove blink-caret, ensure other animations remain.
        // A more robust way if animation order is fixed:
        // heroTitleAnimate.style.animationPlayState = 'paused'; // This would pause all animations on it.
        // For just removing blink-caret, targeting border-right-color is often simplest if you want it GONE.
        // If you want the caret to be static, you remove the blink-caret animation from the list.
    }, typingDuration + 100); // Add a small buffer (100ms)
}


window.addEventListener('load', () => { setParallaxSectionsHeight(); generalScrollHandler(); });
window.addEventListener('scroll', throttledGeneralScrollHandler);
window.addEventListener('resize', () => { setParallaxSectionsHeight(); if (scrollTimeout) window.cancelAnimationFrame(scrollTimeout); scrollTimeout = window.requestAnimationFrame(generalScrollHandler); });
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
                top: targetElement.offsetTop - 80, // Adjusted for fixed nav height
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
// window.addEventListener('load', checkReveal); // Will be called by generalScrollHandler

// Check on scroll
// window.addEventListener('scroll', checkReveal); // Will be called by generalScrollHandler

// Project image hover effect
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const overlay = card.querySelector('.project-overlay');

    card.addEventListener('mouseenter', () => {
        if (overlay) overlay.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
        if (overlay) overlay.style.opacity = '0';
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
    }
    // Default is dark theme (no class needed)
}

// Initialize theme on page load
initTheme();

// Theme Toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'light') {
        document.body.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
    } else {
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

        if (frame >= totalFrames) { // Use >= to ensure target is reached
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
            // Get the target values from the HTML (ensure elements exist)
            const repoTarget = repoCount ? parseInt(repoCount.textContent) : 0;
            const projectTarget = projectCount ? parseInt(projectCount.textContent) : 0;
            const internshipTarget = internshipCount ? parseInt(internshipCount.textContent) : 0;

            // Reset to zero before animation (if elements exist)
            if (repoCount) repoCount.textContent = '0';
            if (projectCount) projectCount.textContent = '0';
            if (internshipCount) internshipCount.textContent = '0';

            // Start animations (if elements exist)
            if (repoCount) animateCounter(repoCount, repoTarget);
            if (projectCount) animateCounter(projectCount, projectTarget);
            if (internshipCount) animateCounter(internshipCount, internshipTarget);

            statsAnimated = true;
        }
    }
}

// Check stats on page load and scroll (will be called by generalScrollHandler)
// window.addEventListener('load', checkStats);
// window.addEventListener('scroll', checkStats);

// MODIFIED Photography/Parallax section effects function
function handlePhotographyEffects(sectionElem, imageElem, titleElem, textZoomOut = false) {
    if (!sectionElem || !imageElem) return;

    const sectionTop = sectionElem.getBoundingClientRect().top;
    const sectionHeight = sectionElem.offsetHeight;
    const windowHeight = window.innerHeight;
    let scrollProgress = 0;

    // Determine scrollProgress based on section's visibility
    if (sectionTop > windowHeight) {
        scrollProgress = 0; // Section is below viewport
    } else if (sectionTop < -sectionHeight) {
        scrollProgress = 1; // Section is completely scrolled past
    } else {
        // Section is in the main interaction area
        // Progress from 0 (section top at viewport bottom) to 1 (section top at viewport top)
        scrollProgress = (windowHeight - sectionTop) / windowHeight;
    }
    scrollProgress = Math.max(0, Math.min(1, scrollProgress)); // Clamp between 0 and 1

    // Image Zoom: Start zoomed in, zoom out to normal
    const initialImageScale = 1.5;
    const finalImageScale = 1.0;
    const imageScale = initialImageScale - (scrollProgress * (initialImageScale - finalImageScale));
    imageElem.style.transform = `scale(${imageScale})`;

    if (titleElem) {
        if (textZoomOut) {
            // Title Zoom Out for gallery.html: Start larger, zoom out to normal
            const initialTitleSize = 5; // rem
            const finalTitleSize = 3;   // rem (adjust as needed for gallery title)
            const titleSize = initialTitleSize - (scrollProgress * (initialTitleSize - finalTitleSize));
            titleElem.style.fontSize = `${Math.max(finalTitleSize, titleSize)}rem`;
        } else {
            // Original behavior for index.html: text zooms in (increases size)
            const initialTitleSize = 4; // rem (base size for index.html photography title)
            const finalTitleSize = 6;   // rem
            const titleSize = initialTitleSize + (scrollProgress * (finalTitleSize - initialTitleSize));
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
const slideCount = gallerySlides.length; // Will be 0 if no slides, guard against this

function updateGallery() {
    if (!gallerySlider || slideCount === 0) return;
    gallerySlider.style.transform = `translateX(-${currentSlide * 100}%)`;

    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function nextSlide() {
    if (slideCount === 0) return;
    currentSlide = (currentSlide + 1) % slideCount;
    updateGallery();
}

function prevSlide() {
    if (slideCount === 0) return;
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateGallery();
}

// Initialize gallery
if (prevBtn && nextBtn && slideCount > 0) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            updateGallery();
        });
    });
    if (slideCount > 1) { // Only auto-advance if there's more than one slide
        setInterval(nextSlide, 5000);
    }
    updateGallery(); // Initial call to set first slide and indicator
}


// NEW General Scroll Handler
function generalScrollHandler() {
    // Effects for index.html's #photography section (main parallax part)
    const indexPhotoSection = document.getElementById('photography');
    if (indexPhotoSection) {
        const indexParallaxContainer = indexPhotoSection.querySelector('.photography-parallax');
        if (indexParallaxContainer) {
            const indexImage = indexParallaxContainer.querySelector('.photography-image-container .photography-image');
            // In index.html, the title ID is photography-title
            const indexTitle = indexParallaxContainer.querySelector('.photography-title-container #photography-title');
            if (indexImage && indexTitle) {
                handlePhotographyEffects(indexParallaxContainer, indexImage, indexTitle, false); // false for textZoomOut
            }
        }
    }

    // Effects for gallery.html
    if (window.location.pathname.includes('gallery.html')) {
        // Parallax effect for .photography-parallax section in gallery.html
        const galleryParallaxSection = document.querySelector('section.photography-parallax'); // More specific selector
        if (galleryParallaxSection) {
            const galleryImage = galleryParallaxSection.querySelector('.photography-image-container .photography-image');
            // In gallery.html, the title ID within this section is also photography-title
            const galleryTitle = galleryParallaxSection.querySelector('.photography-title-container #photography-title');
            if (galleryImage && galleryTitle) {
                handlePhotographyEffects(galleryParallaxSection, galleryImage, galleryTitle, true); // true for textZoomOut
            }
        }

        // Animations for welcome-section and featured-image-section (from original handleGalleryAnimations)
        // These sections are currently display:none in gallery.html; this code will run if they become visible.
        if (!document.body.classList.contains('light-theme')) { // Only in dark mode
            const welcomeSection = document.querySelector('.welcome-section');
            const welcomeText = document.querySelector('.welcome-text');
            const featuredSection = document.querySelector('.featured-image-section');
            const featuredImage = document.querySelector('.featured-image');

            if (welcomeSection && welcomeText) {
                const welcomeSectionTop = welcomeSection.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (welcomeSectionTop < windowHeight && welcomeSectionTop > -welcomeSection.offsetHeight) {
                    const scrollProgressWelcome = Math.min(1, Math.max(0, 1 - (welcomeSectionTop / windowHeight)));
                    if (scrollProgressWelcome > 0.1) {
                        const scale = 1 - (scrollProgressWelcome * 0.3);
                        const opacity = 1 - (scrollProgressWelcome * 0.3);
                        welcomeText.style.transform = `scale(${scale})`;
                        welcomeText.style.opacity = opacity;
                    } else {
                        welcomeText.style.transform = 'scale(1)';
                        welcomeText.style.opacity = '1';
                    }
                }
            }
            if (featuredSection && featuredImage) {
                const featuredSectionTop = featuredSection.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (featuredSectionTop < windowHeight && featuredSectionTop > -featuredSection.offsetHeight) {
                    const scrollProgressFeatured = Math.min(1, Math.max(0, 1 - (featuredSectionTop / windowHeight)));
                    if (scrollProgressFeatured > 0.1) {
                        const scale = 1 - (scrollProgressFeatured * 0.2);
                        featuredImage.style.transform = `scale(${scale})`;
                    } else {
                        featuredImage.style.transform = 'scale(1)';
                    }
                }
            }
        }
    }

    // Call other scroll-dependent functions
    if (typeof checkReveal === 'function') checkReveal();
    if (typeof checkStats === 'function') checkStats();
}

// REMOVE OR COMMENT OUT THE OLD SPECIFIC EVENT LISTENERS from your original script:
// window.addEventListener('load', handlePhotographyEffects); // OLD
// window.addEventListener('scroll', handlePhotographyEffects); // OLD
// window.addEventListener('load', handleGalleryAnimations); // OLD
// window.addEventListener('scroll', handleGalleryAnimations); // OLD

// ADD THE NEW GENERAL HANDLER
window.addEventListener('load', generalScrollHandler);
window.addEventListener('scroll', generalScrollHandler);

// The original handleGalleryAnimations function is now effectively replaced
// by the gallery-specific parts within generalScrollHandler and the modified handlePhotographyEffects.
// You can remove the old handleGalleryAnimations function definition if it's no longer needed elsewhere.
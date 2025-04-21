// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLink = document.querySelectorAll('.nav-link');
const nav = document.querySelector('nav');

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

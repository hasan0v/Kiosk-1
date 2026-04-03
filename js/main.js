// ====================================
// BDU Kiosk Application - Main JavaScript
// ====================================

// Global state management
const app = {
    currentPage: 'main-page',
    previousPage: null,
};

// ====================================
// Page Navigation
// ====================================

/**
 * Show a specific page and hide others
 * @param {string} pageId - The ID of the page to show
 */
function showPage(pageId) {
    // Get all pages
    const pages = document.querySelectorAll('.page');

    // Hide all pages with fade out effect
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the target page with fade in effect
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');

        // Update current page state
        app.previousPage = app.currentPage;
        app.currentPage = pageId;

        // Scroll to top smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Log navigation for debugging
        console.log(`Navigated from ${app.previousPage} to ${app.currentPage}`);
    } else {
        console.error(`Page with ID "${pageId}" not found`);
    }
}

// ====================================
// Page-Specific Interactions
// ====================================

/**
 * Add smooth scroll behavior for anchor links
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Add hover effects and interactions to cards
 */
function setupCardInteractions() {
    // Add ripple effect to navigation buttons
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            // Create ripple element
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');

            // Calculate position
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Setup TETYM feature card animations
    setupFeatureCardAnimations();
}

/**
 * Setup advanced animations for TETYM feature cards
 */
function setupFeatureCardAnimations() {
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach((card, index) => {
        // Add particles to each card
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('span');
            particle.classList.add('particle');
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${50 + Math.random() * 50}%`;
            particle.style.animationDelay = `${Math.random() * 2}s`;
            card.appendChild(particle);
        }

        // Click event - Ripple and animation
        card.addEventListener('click', function (e) {
            // Create ripple effect on click
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const size = Math.max(rect.width, rect.height) * 2;

            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.left = (x - size / 2) + 'px';
            ripple.style.top = (y - size / 2) + 'px';

            this.appendChild(ripple);

            // Add clicked class for special animation
            this.classList.add('clicked');

            // Remove ripple and clicked class after animation
            setTimeout(() => {
                ripple.remove();
            }, 800);

            setTimeout(() => {
                this.classList.remove('clicked');
            }, 600);
        });

        // Touch event for mobile
        card.addEventListener('touchstart', function (e) {
            this.classList.add('touch-active');
        }, { passive: true });

        card.addEventListener('touchend', function () {
            this.classList.remove('touch-active');
        }, { passive: true });

        // Mouse move parallax effect for icons
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const icon = this.querySelector('.feature-icon');
            if (icon) {
                const rotateX = -y / 10;
                const rotateY = x / 10;
                icon.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1) translateZ(20px)`;
            }
        });

        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
}

/**
 * Add keyboard navigation support
 */
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Escape key returns to main page
        if (e.key === 'Escape' && app.currentPage !== 'main-page') {
            showPage('main-page');
        }

        // Backspace also returns (for easier kiosk use)
        if (e.key === 'Backspace' && app.currentPage !== 'main-page') {
            e.preventDefault();
            showPage('main-page');
        }
    });
}

// ====================================
// Animations and Visual Effects
// ====================================

/**
 * Add entrance animations to elements when they come into view
 */
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.nav-button, .feature-card, .timeline-item, .stat-card, .eco-card, .faculty-card, .science-card'
    );

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Add dynamic time display to header
 */
function updateTimeDisplay() {
    const timeElement = document.querySelector('.current-time');
    if (timeElement) {
        const updateTime = () => {
            const now = new Date();
            const options = {
                hour: '2-digit',
                minute: '2-digit',
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            };
            timeElement.textContent = now.toLocaleDateString('az-AZ', options);
        };

        updateTime();
        setInterval(updateTime, 60000); // Update every minute
    }
}

// ====================================
// Error Handling
// ====================================

/**
 * Global error handler
 */
function setupErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Application error:', e.error);
        // In production, you might want to show a user-friendly error message
    });

    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
    });
}

// ====================================
// Performance Optimization
// ====================================

/**
 * Lazy load images for better performance
 */
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

/**
 * Preload critical pages for instant navigation
 */
function preloadCriticalPages() {
    // Preload fonts and critical resources
    const criticalPages = ['tetym-page', 'history-page', 'rankings-page'];

    criticalPages.forEach(pageId => {
        const page = document.getElementById(pageId);
        if (page) {
            // Force browser to parse and render the page
            page.offsetHeight;
        }
    });
}

// ====================================
// Accessibility Features
// ====================================

/**
 * Ensure proper focus management
 */
function setupAccessibility() {
    // Add focus visible styles for keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

    // Add ARIA labels to interactive elements
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
        const text = button.textContent.trim();
        if (text) {
            button.setAttribute('aria-label', text);
        }
    });
}

// ====================================
// Statistics Counter Animation
// ====================================

/**
 * Animate numbers counting up
 */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .stat-value');

    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
        if (isNaN(target)) return;

        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString('az-AZ');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString('az-AZ');
                // Add + or suffix if original had it
                const originalText = counter.getAttribute('data-original');
                if (originalText && originalText.includes('+')) {
                    counter.textContent += '+';
                }
            }
        };

        // Store original text
        counter.setAttribute('data-original', counter.textContent);

        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        });

        observer.observe(counter);
    });
}

// ====================================
// Kiosk-Specific Features
// ====================================

/**
 * Prevent context menu and text selection for kiosk mode
 */
function setupKioskMode() {
    // Disable right-click context menu
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    // Disable text selection (optional, for pure kiosk mode)
    // Uncomment if needed:
    // document.addEventListener('selectstart', (e) => {
    //     e.preventDefault();
    //     return false;
    // });

    // Prevent double-tap zoom on mobile/tablets
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// ====================================
// Initialization
// ====================================

/**
 * Initialize the application when DOM is ready
 */
function initializeApp() {
    console.log('Initializing BDU Kiosk Application...');

    // Setup all features
    setupSmoothScroll();
    setupCardInteractions();
    setupKeyboardNavigation();
    setupScrollAnimations();
    setupErrorHandling();
    setupLazyLoading();
    setupAccessibility();
    setupKioskMode();
    animateCounters();
    preloadCriticalPages();
    updateTimeDisplay();

    // Log successful initialization
    console.log('BDU Kiosk Application initialized successfully!');
}

// ====================================
// Event Listeners
// ====================================

// Initialize when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // DOM already loaded
    initializeApp();
}

// Handle page visibility changes (for browser tab switching)
document.addEventListener('visibilitychange', () => {
    // State management for tab visibility if needed
});

// ====================================
// Utility Functions
// ====================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for performance optimization
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ====================================
// Carousel Functionality
// ====================================

let currentSlide = 0;
let carouselAutoplay = null;

/**
 * Move carousel to next or previous slide
 * @param {number} direction - 1 for next, -1 for previous
 */
function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');

    if (slides.length === 0) return;

    // Remove active class from current slide and dot
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // Calculate new slide index
    currentSlide += direction;

    // Loop around
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    // Add active class to new slide and dot
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Update counter
    updateCarouselCounter();

    // Reset autoplay timer
    resetCarouselAutoplay();
}

/**
 * Go to specific slide
 * @param {number} slideIndex - Index of slide to show
 */
function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');

    if (slideIndex < 0 || slideIndex >= slides.length) return;

    // Remove active class from current
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // Set new slide
    currentSlide = slideIndex;

    // Add active class to new
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Update counter
    updateCarouselCounter();

    // Reset autoplay timer
    resetCarouselAutoplay();
}

/**
 * Update carousel counter display
 */
function updateCarouselCounter() {
    const currentDisplay = document.querySelector('.current-slide');
    if (currentDisplay) {
        currentDisplay.textContent = currentSlide + 1;
    }
}

/**
 * Start carousel autoplay
 */
function startCarouselAutoplay() {
    // Only autoplay on eco page
    if (app.currentPage === 'eco-page') {
        carouselAutoplay = setInterval(() => {
            moveCarousel(1);
        }, 5000); // Change slide every 5 seconds
    }
}

/**
 * Stop carousel autoplay
 */
function stopCarouselAutoplay() {
    if (carouselAutoplay) {
        clearInterval(carouselAutoplay);
        carouselAutoplay = null;
    }
}

/**
 * Reset carousel autoplay timer
 */
function resetCarouselAutoplay() {
    stopCarouselAutoplay();
    startCarouselAutoplay();
}

/**
 * Initialize carousel when eco page is shown
 */
function initializeCarousel() {
    // Reset to first slide
    currentSlide = 0;

    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');

    // Make sure first slide is active
    slides.forEach((slide, index) => {
        if (index === 0) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    dots.forEach((dot, index) => {
        if (index === 0) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    updateCarouselCounter();
    startCarouselAutoplay();
}

/**
 * Add keyboard controls for carousel
 */
function setupCarouselKeyboard() {
    document.addEventListener('keydown', (e) => {
        // Only work on eco page
        if (app.currentPage !== 'eco-page') return;

        if (e.key === 'ArrowLeft') {
            moveCarousel(-1);
        } else if (e.key === 'ArrowRight') {
            moveCarousel(1);
        }
    });
}

/**
 * Add touch swipe support for carousel
 */
function setupCarouselTouch() {
    const carousel = document.querySelector('.carousel-slides');
    if (!carousel) return;

    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - next slide
                moveCarousel(1);
            } else {
                // Swiped right - previous slide
                moveCarousel(-1);
            }
        }
    }
}

// Export functions to global scope for inline onclick handlers
window.showPage = showPage;
window.moveCarousel = moveCarousel;
window.goToSlide = goToSlide;

// Override showPage to handle carousel initialization
const originalShowPage = showPage;
window.showPage = function (pageId) {
    // Stop carousel autoplay when leaving eco page
    if (app.currentPage === 'eco-page') {
        stopCarouselAutoplay();
    }

    // Call original showPage
    originalShowPage(pageId);

    // Initialize all carousels when page is loaded
    setTimeout(() => {
        if (typeof initializeAllCarousels === 'function') {
            initializeAllCarousels();
        }
    }, 100);
};

/* ====================================
   History Page Tabs
   ==================================== */

function openHistoryTab(event, tabId) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.history-tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none'; // Ensure hidden
    });

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.history-tab');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // Show the specific tab content
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.style.display = 'block';
        // Small delay to allow display:block to apply before adding active class for opacity transition
        setTimeout(() => {
            selectedTab.classList.add('active');
        }, 10);
    }

    // Add active class to the button that opened the tab
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

// Export function to global scope
window.openHistoryTab = openHistoryTab;

// ====================================
// Sticky Header - Show on scroll up
// ====================================
let lastScrollTop = 0;
let scrollThreshold = 100; // Minimum scroll before hiding header

window.addEventListener('scroll', function () {
    // Only apply sticky header behavior on non-main pages
    if (app.currentPage === 'main-page') {
        return;
    }

    const pageHeaders = document.querySelectorAll('.page-header');
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    pageHeaders.forEach(header => {
        if (currentScroll > lastScrollTop && currentScroll > scrollThreshold) {
            // Scrolling down - hide header
            header.classList.add('header-hidden');
        } else {
            // Scrolling up - show header
            header.classList.remove('header-hidden');
        }
    });

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}, { passive: true });

console.log('BDU Kiosk Application scripts loaded successfully!');
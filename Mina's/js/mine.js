// ============================================
// PORTFOLIO WEBSITE - MAIN JAVASCRIPT
// ============================================

// ============================================
// NAVIGATION COMPONENT
// ============================================

class NavigationManager {
    constructor() {
        this.navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        this.sections = document.querySelectorAll('section[id]');
        this.init();
    }

    init() {
        this.initNavigation();
        this.updateActiveNavOnScroll();
    }

    initNavigation() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.smoothScroll(targetId);
            });
        });
    }

    smoothScroll(targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    updateActiveNavOnScroll() {
        window.addEventListener('scroll', () => {
            let current = '';
            
            this.sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }
}

// ============================================
// VIDEO MANAGER COMPONENT
// ============================================

class VideoManager {
    constructor() {
        this.videoCards = document.querySelectorAll('.video-card');
        this.observer = null;
        this.animatedCards = new Set();
        this.init();
    }

    init() {
        this.setupVideoObserver();
        this.setupSeekBars();
        this.setupVideoAnimation();
    }

    setupVideoObserver() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const videoCard = entry.target;
                const video = videoCard.querySelector('video');
                
                if (video) {
                    if (entry.isIntersecting) {
                        video.play().catch(err => {
                            console.log('Video autoplay prevented:', err);
                        });
                    } else {
                        video.pause();
                    }
                }
            });
        }, options);

        this.videoCards.forEach(card => {
            this.observer.observe(card);
        });
    }

    setupVideoAnimation() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const videoCard = entry.target;
                const index = videoCard.getAttribute('data-index');
                
                if (entry.isIntersecting && !this.animatedCards.has(index)) {
                    this.animatedCards.add(index);
                    videoCard.classList.add('expand-animation');
                }
            });
        }, options);

        this.videoCards.forEach(card => {
            animationObserver.observe(card);
        });
    }

    setupSeekBars() {
        this.videoCards.forEach(card => {
            const video = card.querySelector('video');
            const seekBar = card.querySelector('.seek-bar');
            const playPauseBtn = card.querySelector('.play-pause-btn');
            const muteBtn = card.querySelector('.mute-btn');
            
            if (video && seekBar && playPauseBtn && muteBtn) {
                // Update seek bar as video plays
                video.addEventListener('timeupdate', () => {
                    const percentage = (video.currentTime / video.duration) * 100;
                    seekBar.value = percentage;
                });

                // Seek video when user drags seek bar
                seekBar.addEventListener('input', () => {
                    const time = (seekBar.value / 100) * video.duration;
                    video.currentTime = time;
                });

                // Play/Pause button functionality
                playPauseBtn.addEventListener('click', () => {
                    if (video.paused) {
                        video.play();
                        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                    } else {
                        video.pause();
                        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                    }
                });

                // Update button icon when video plays/pauses
                video.addEventListener('play', () => {
                    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                });

                video.addEventListener('pause', () => {
                    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                });

                // Mute/Unmute button functionality
                muteBtn.addEventListener('click', () => {
                    if (video.muted) {
                        video.muted = false;
                        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                    } else {
                        video.muted = true;
                        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
                    }
                });

                // Videos start muted
                video.muted = true;
            }
        });
    }
}

// ============================================
// ANIMATION CONTROLLER COMPONENT
// ============================================

class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        this.initAnimations();
        this.triggerReloadAnimations();
    }

    initAnimations() {
        // Animate portfolio items on load
        this.animatePortfolioItems();
        
        // Animate video cards on load
        this.animateVideoCards();
        
        // Trigger animations when sections enter viewport
        this.setupSectionAnimations();
    }

    triggerReloadAnimations() {
        // Trigger animations on page reload for all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            section.classList.add('in-view');
        });

        // Re-trigger portfolio animations
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach((item, index) => {
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = '';
                item.style.animationDelay = `${index * 0.1}s`;
            }, 10);
        });

        // Re-trigger video card animations
        const videoCards = document.querySelectorAll('.video-card');
        videoCards.forEach((card, index) => {
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = '';
                card.style.animationDelay = `${index * 0.1}s`;
            }, 10);
        });
    }

    animatePortfolioItems() {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    }

    animateVideoCards() {
        const videoCards = document.querySelectorAll('.video-card');
        videoCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }

    setupSectionAnimations() {
        const sections = document.querySelectorAll('section');
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    
                    // Trigger image animations when section enters viewport
                    const images = entry.target.querySelectorAll('img');
                    images.forEach((img, index) => {
                        img.style.animationDelay = `${index * 0.2}s`;
                        img.style.animation = 'none';
                        setTimeout(() => {
                            img.style.animation = '';
                        }, 10);
                    });
                }
            });
        }, {
            threshold: 0.1
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    animateOnLoad(elements, delay = 100) {
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * delay}ms`;
        });
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            func.apply(this, args);
        }
    };
}

function getElementsInViewport(selector) {
    const elements = document.querySelectorAll(selector);
    const viewportElements = [];
    
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            viewportElements.push(element);
        }
    });
    
    return viewportElements;
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    const navigationManager = new NavigationManager();
    const videoManager = new VideoManager();
    const animationController = new AnimationController();

    // Log initialization
    console.log('Portfolio website initialized');
});

// Handle window resize for responsive behavior
window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
}, 250));

// Loading Screen and Image Preloading
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.querySelector('.loading-text');
    
    if (!loadingScreen) return;
    
    // Essential images to preload (only critical ones for initial view)
    const imagesToPreload = [
        'images/COURAGE/IMG_6467.PNG',
        'images/FAMILY/IMG_1588.JPG',
        'images/WIFE/IMG_1580.JPG',
        'images/CHILDREN/ALLEN.jpg',
        'images/CHILDREN/S22C-6e25053018180.png',
        'images/NIECES & NEPHEWS/IMG_1589.JPG'
    ];
    
    let loadedImages = 0;
    const totalImages = imagesToPreload.length;
    let loadingComplete = false;
    
    // Update loading text
    const updateLoadingText = (message = null) => {
        if (!loadingText) return;
        if (message) {
            loadingText.textContent = message;
        } else {
            const percentage = Math.round((loadedImages / totalImages) * 100);
            loadingText.textContent = `Loading memories... ${percentage}%`;
        }
    };
    
    // Hide loading screen
    const hideLoadingScreen = () => {
        if (loadingComplete) return;
        loadingComplete = true;
        
        updateLoadingText('Welcome!');
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                if (loadingScreen && loadingScreen.parentNode) {
                    loadingScreen.remove();
                }
            }, 500);
        }, 300);
    };
    
    // Quick loading without image dependency
    const quickLoad = () => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            if (loadingText) {
                loadingText.textContent = `Preparing memorial... ${progress}%`;
            }
            if (progress >= 100) {
                clearInterval(interval);
                hideLoadingScreen();
            }
        }, 150);
    };
    
    // Try to preload images, but don't block the UI
    const preloadImages = () => {
        imagesToPreload.forEach((src, index) => {
            const img = new Image();
            
            const imageTimeout = setTimeout(() => {
                loadedImages++;
                updateLoadingText();
            }, 1000); // Shorter timeout
            
            img.onload = () => {
                clearTimeout(imageTimeout);
                loadedImages++;
                updateLoadingText();
            };
            
            img.onerror = () => {
                clearTimeout(imageTimeout);
                loadedImages++;
                updateLoadingText();
            };
            
            img.src = src;
        });
    };
    
    // Start both loading methods
    updateLoadingText('Loading memorial...');
    
    // Use quick load as primary method
    setTimeout(quickLoad, 200);
    
    // Try image preloading in background
    setTimeout(preloadImages, 100);
    
    // Absolute fallback: Hide loading screen after 3 seconds
    setTimeout(() => {
        if (!loadingComplete) {
            console.log('Loading screen fallback triggered');
            hideLoadingScreen();
        }
    }, 3000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = 80; // Height of the fixed navbar
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe service items
document.querySelectorAll('.service-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// Observe tribute cards
document.querySelectorAll('.tribute-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.2}s`;
    observer.observe(card);
});

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Download PDF function
function downloadPDF() {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual PDF URL when available
    link.download = 'Mr_Courage_Ametame_Memorial.pdf';
    
    // Show a message for now since PDF isn't available yet
    alert('PDF download will be available once the PDF file is uploaded to the server.');
    
    // Uncomment the following lines when PDF is ready:
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effects to service items
document.querySelectorAll('.service-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Typing effect for hero quote (optional enhancement)
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect after hero animations
setTimeout(() => {
    const quote = document.querySelector('.hero-quote');
    if (quote) {
        const originalText = quote.textContent;
        typeWriter(quote, originalText, 30);
    }
}, 3000);

// Back to Top Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top when clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
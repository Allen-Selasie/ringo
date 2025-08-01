// Gallery Script
class MemorialGallery {
    constructor() {
        this.galleryData = {};
        this.currentImages = [];
        this.currentIndex = 0;
        this.currentCategory = 'all';
        
        this.init();
    }

    async init() {
        try {
            await this.loadGalleryData();
            this.setupEventListeners();
            // Initialize with shuffled "all" images
            this.currentImages = this.getAllImages();
            this.renderGallery();
            this.updateStats();
        } catch (error) {
            console.error('Error initializing gallery:', error);
            this.showError();
        }
    }

    showLoading() {
        const galleryGrid = document.getElementById('galleryGrid');
        galleryGrid.innerHTML = `
            <div class="loading-message">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                </div>
                <h3>Loading Gallery...</h3>
                <p>Please wait while we prepare your memories</p>
            </div>
        `;
    }

    async loadGalleryData() {
        try {
            const response = await fetch('gallery-data.json');
            this.galleryData = await response.json();
        } catch (error) {
            console.error('Error loading gallery data:', error);
            this.showError();
        }
    }

    setupEventListeners() {
        // Navigation buttons
        const navBtns = document.querySelectorAll('.nav-btn');
        navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                this.filterGallery(category);
                this.updateActiveNav(e.target);
            });
        });

        // Carousel controls
        document.getElementById('closeCarousel').addEventListener('click', () => {
            this.closeCarousel();
        });

        document.getElementById('prevBtn').addEventListener('click', () => {
            this.previousImage();
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextImage();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('carouselModal').classList.contains('active')) {
                switch(e.key) {
                    case 'Escape':
                        this.closeCarousel();
                        break;
                    case 'ArrowLeft':
                        this.previousImage();
                        break;
                    case 'ArrowRight':
                        this.nextImage();
                        break;
                }
            }
        });

        // Click outside carousel to close
        document.getElementById('carouselModal').addEventListener('click', (e) => {
            if (e.target.id === 'carouselModal') {
                this.closeCarousel();
            }
        });
    }

    getAllImages() {
        const allImages = [];
        
        // Add courage images
        if (this.galleryData.courage) {
            this.galleryData.courage.forEach(item => {
                allImages.push({
                    ...item,
                    category: 'courage'
                });
            });
        }

        // Add family images
        if (this.galleryData.family) {
            this.galleryData.family.forEach(item => {
                allImages.push({
                    ...item,
                    category: 'family'
                });
            });
        }

        // Add wife images
        if (this.galleryData.wife) {
            this.galleryData.wife.forEach(item => {
                allImages.push({
                    ...item,
                    category: 'wife'
                });
            });
        }

        // Add children images (both named and random)
        if (this.galleryData.children) {
            if (this.galleryData.children.named) {
                this.galleryData.children.named.forEach(item => {
                    allImages.push({
                        ...item,
                        category: 'children'
                    });
                });
            }
            if (this.galleryData.children.random) {
                this.galleryData.children.random.forEach(item => {
                    allImages.push({
                        ...item,
                        category: 'children'
                    });
                });
            }
        }

        // Add nieces & nephews images
        if (this.galleryData['nieces & nephews']) {
            this.galleryData['nieces & nephews'].forEach(item => {
                allImages.push({
                    ...item,
                    category: 'nephews'
                });
            });
        }

        return this.shuffleArray(allImages);
    }

    // Shuffle array function to mix up pictures
    shuffleArray(array) {
        const shuffled = [...array]; // Create a copy to avoid modifying original
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    filterGallery(category) {
        this.currentCategory = category;
        
        if (category === 'all') {
            // Always get fresh shuffled images for "all" category
            this.currentImages = this.getAllImages();
        } else if (category === 'children') {
            this.currentImages = [];
            if (this.galleryData.children) {
                if (this.galleryData.children.named) {
                    this.galleryData.children.named.forEach(item => {
                        this.currentImages.push({...item, category: 'children'});
                    });
                }
                if (this.galleryData.children.random) {
                    this.galleryData.children.random.forEach(item => {
                        this.currentImages.push({...item, category: 'children'});
                    });
                }
            }
        } else if (category === 'nephews') {
            this.currentImages = [];
            if (this.galleryData['nieces & nephews']) {
                this.galleryData['nieces & nephews'].forEach(item => {
                    this.currentImages.push({...item, category: 'nephews'});
                });
            }
        } else {
            this.currentImages = [];
            if (this.galleryData[category]) {
                this.galleryData[category].forEach(item => {
                    this.currentImages.push({...item, category});
                });
            }
        }
        
        this.renderGallery();
    }

    updateActiveNav(activeBtn) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeBtn.classList.add('active');
    }

    renderGallery() {
        const galleryGrid = document.getElementById('galleryGrid');
        
        if (this.currentImages.length === 0) {
            galleryGrid.innerHTML = '<div class="loading"><i class="fas fa-spinner"></i><p>Loading images...</p></div>';
            return;
        }

        galleryGrid.innerHTML = '';
        
        this.currentImages.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.caption}" loading="lazy" onerror="this.src='images/placeholder.jpg'">
                <div class="gallery-overlay">
                    <h3>${item.caption}</h3>
                    <p>${this.getCategoryDisplayName(item.category)}</p>
                </div>
            `;
            
            galleryItem.addEventListener('click', () => {
                this.openCarousel(index);
            });
            
            galleryGrid.appendChild(galleryItem);
        });
    }

    getCategoryDisplayName(category) {
        const categoryNames = {
            'courage': 'Mr. Courage Ametame',
            'family': 'Family Moments',
            'wife': 'With Beloved Wife',
            'children': 'Children & Family',
            'nephews': 'Nieces & Nephews'
        };
        return categoryNames[category] || category;
    }

    openCarousel(index) {
        this.currentIndex = index;
        const modal = document.getElementById('carouselModal');
        const image = document.getElementById('carouselImage');
        const caption = document.getElementById('carouselCaption');
        const category = document.getElementById('carouselCategory');
        
        const currentItem = this.currentImages[index];
        
        image.src = currentItem.image;
        image.alt = currentItem.caption;
        caption.textContent = currentItem.caption;
        category.textContent = this.getCategoryDisplayName(currentItem.category);
        
        this.updateCarouselIndicators();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeCarousel() {
        const modal = document.getElementById('carouselModal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    previousImage() {
        this.currentIndex = (this.currentIndex - 1 + this.currentImages.length) % this.currentImages.length;
        this.updateCarouselContent();
    }

    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.currentImages.length;
        this.updateCarouselContent();
    }

    updateCarouselContent() {
        const image = document.getElementById('carouselImage');
        const caption = document.getElementById('carouselCaption');
        const category = document.getElementById('carouselCategory');
        
        const currentItem = this.currentImages[this.currentIndex];
        
        image.src = currentItem.image;
        image.alt = currentItem.caption;
        caption.textContent = currentItem.caption;
        category.textContent = this.getCategoryDisplayName(currentItem.category);
        
        this.updateCarouselIndicators();
    }

    updateCarouselIndicators() {
        const indicatorsContainer = document.getElementById('carouselIndicators');
        indicatorsContainer.innerHTML = '';
        
        this.currentImages.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.className = `indicator ${index === this.currentIndex ? 'active' : ''}`;
            indicator.addEventListener('click', () => {
                this.currentIndex = index;
                this.updateCarouselContent();
            });
            indicatorsContainer.appendChild(indicator);
        });
    }

    updateStats() {
        const allImages = this.getAllImages();
        const familyImages = allImages.filter(img => 
            img.category === 'family' || img.category === 'wife' || img.category === 'children'
        );
        
        document.getElementById('totalPhotos').textContent = allImages.length;
        document.getElementById('familyPhotos').textContent = familyImages.length;
        document.getElementById('memoriesPhotos').textContent = allImages.filter(img => img.category === 'courage').length;
        
        // Animate numbers
        this.animateNumbers();
    }

    animateNumbers() {
        const numbers = document.querySelectorAll('.stat-number');
        numbers.forEach(num => {
            const target = parseInt(num.textContent);
            let current = 0;
            const increment = target / 30;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                num.textContent = Math.floor(current);
            }, 50);
        });
    }

    showError() {
        const galleryGrid = document.getElementById('galleryGrid');
        galleryGrid.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Unable to load gallery</h3>
                <p>Please check your connection and try again.</p>
            </div>
        `;
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MemorialGallery();
});

// Add smooth scrolling for navigation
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

// Add loading states for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="%23333"/><text x="150" y="150" font-family="Arial" font-size="16" fill="%23999" text-anchor="middle" dy=".3em">Image not found</text></svg>';
        });
    });
});

// Gallery functionality
const images = [
    './assets/thumb-1.jpg',
    './assets/thumb-2.jpg',
    './assets/thumb-3.jpg',
    './assets/thumb-4.jpg',
    './assets/thumb-1.jpg',
    './assets/thumb-2.jpg',
    './assets/thumb-3.jpg',
    './assets/thumb-4.jpg',
];
let currentImageIndex = 0;

function changeImage(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = images.length - 1;
    if (currentImageIndex >= images.length) currentImageIndex = 0;
    updateGallery();
}

function setImage(index) {
    currentImageIndex = index;
    updateGallery();
}

function updateGallery() {
    document.getElementById('mainImage').src = images[currentImageIndex];

    const thumbnails = document.querySelectorAll('.thumbnail');
    const dots = document.querySelectorAll('.dot');

    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentImageIndex);
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentImageIndex);
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

// Expandable content for subscriptions
function toggleExpandable(type) {
    const singleExpand = document.getElementById('singleExpand');
    const doubleExpand = document.getElementById('doubleExpand');

    singleExpand.classList.remove('expanded');
    doubleExpand.classList.remove('expanded');

    if (type === 'single') {
        singleExpand.classList.add('expanded');
    } else if (type === 'double') {
        doubleExpand.classList.add('expanded');
    }
}

// Update cart link based on radio selections
function updateCartLink() {
    const fragrance = document.querySelector('input[name="fragrance"]:checked').value;
    const purchaseType = document.querySelector('input[name="purchaseType"]:checked').value;
    const cartBtn = document.getElementById('addToCart');

    // Generate 9 different cart URLs based on combinations
    const cartUrl = `https://example.com/cart/add?fragrance=${fragrance}&type=${purchaseType}`;

    // Update button onclick or href
    cartBtn.onclick = function () {
        window.location.href = cartUrl;
    };

    // Optional: Update button text based on selection
    let btnText = 'Add to Cart';
    if (purchaseType === 'single') {
        btnText = 'Subscribe Now - $89.00';
    } else if (purchaseType === 'double') {
        btnText = 'Subscribe Now - $169.99';
    } else {
        btnText = 'Buy Now - $149.00';
    }
    cartBtn.textContent = btnText;
}

// Initialize cart link
updateCartLink();

// Counter animation for stats
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + '%';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '%';
        }
    }, 16);
}

// Intersection Observer for stats animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number-large');
            statNumbers.forEach(num => {
                if (num.textContent === '0') {
                    animateCounter(num);
                }
            });
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

observer.observe(document.querySelector('.stats-section'));

// Collection menu interaction
const collectionItems = document.querySelectorAll('.collection-item');
collectionItems.forEach(item => {
    item.addEventListener('click', function () {
        collectionItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

const headers = document.querySelectorAll('.accordion-header');

headers.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const icon = header.querySelector('.accordion-icon');

        // Toggle current item
        item.classList.toggle('active');

        // Update icon
        if (item.classList.contains('active')) {
            icon.textContent = '−';
        } else {
            icon.textContent = '+';
        }
    });
});
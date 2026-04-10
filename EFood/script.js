// Menu Data
const menuData = {
    teresega: {
        title: 'Tere Sega',
        description: "Ethiopia's famous Raw meat with perfectly soft injera.",
        price: '2000 Br',
        images: [
            'assets/Image/Teresega/teresega.jpeg',
            'assets/Image/Teresega/teresega1.jpeg',
            'assets/Image/Teresega/teresega2.jpeg',
            'assets/Image/Teresega/teresega3.jpeg',
            'assets/Image/Teresega/teresega4.jpeg',
            'assets/Image/Teresega/teresega5.jpeg',
            'assets/Image/Teresega/teresega6.jpeg',
            'assets/Image/Teresega/teresega7.jpeg'
        ]
    },
    dorowet: {
        title: 'Doro Wot',
        description: "Ethiopia's famous spicy chicken stew served with perfectly soft injera.",
        price: '2000 Br',
        images: [
            'assets/Image/Doro/doro.jpeg',
            'assets/Image/Doro/doro1.jpeg',
            'assets/Image/Doro/doro2.jpeg',
            'assets/Image/Doro/doro3.jpeg',
            'assets/Image/Doro/doro4.jpeg',
            'assets/Image/Doro/doro5.jpeg',
            'assets/Image/Doro/doro6.jpeg',
            'assets/Image/Doro/doro7.jpeg'
        ]
    },
    tibs: {
        title: 'Tibs',
        description: 'Tender sautéed meat seasoned with spices, onions, and peppers.',
        price: '2000 Br',
        images: [
            'assets/Image/Tibes/tibes.jpeg',
            'assets/Image/Tibes/tibes1.jpeg',
            'assets/Image/Tibes/tibes2.jpeg',
            'assets/Image/Tibes/tibes3.jpeg',
            'assets/Image/Tibes/tibes4.jpeg',
            'assets/Image/Tibes/tibes5.jpeg',
            'assets/Image/Tibes/tibes6.jpeg',
            'assets/Image/Tibes/tibes7.jpeg'
        ]
    },
    kitfo: {
        title: 'Kitfo',
        description: 'Minced beef seasoned with mitmita and niter kibbeh.',
        price: '2000 Br',
        images: [
            'assets/Image/Kitfo/kitfo.jpeg',
            'assets/Image/Kitfo/kitfo1.jpeg',
            'assets/Image/Kitfo/kitfo2.jpeg',
            'assets/Image/Kitfo/kitfo3.jpeg',
            'assets/Image/Kitfo/kitfo4.jpeg',
            'assets/Image/Kitfo/kitfo5.jpeg',
            'assets/Image/Kitfo/kitfo6.jpeg',
            'assets/Image/Kitfo/kitfo7.jpeg'
        ]
    }
};

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.nav') && navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    }
    
    // Category Tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    const menuGrid = document.getElementById('menuGrid');
    
    if (categoryTabs.length > 0 && menuGrid) {
        // Load initial category (default to teresega)
        loadMenuCategory('teresega');
        
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs
                categoryTabs.forEach(t => t.classList.remove('active'));
                // Add active class to clicked tab
                this.classList.add('active');
                // Load the selected category
                const category = this.getAttribute('data-category');
                loadMenuCategory(category);
            });
        });
    }
    
    // Traditional Dishes Carousel
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dishesGrid = document.getElementById('dishesGrid');
    
    if (dishesGrid && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            dishesGrid.scrollBy({
                left: -300,
                behavior: 'smooth'
            });
        });
        
        nextBtn.addEventListener('click', function() {
            dishesGrid.scrollBy({
                left: 300,
                behavior: 'smooth'
            });
        });
    }
    
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Here you would typically send the data to a server
            // For now, we'll just show an alert
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
    
    // Theme Toggle (optional - basic implementation)
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            // This is a placeholder - you can implement dark mode if needed
            console.log('Theme toggle clicked');
        });
    }
});

// Function to load menu items for a specific category
function loadMenuCategory(category) {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;
    
    const categoryData = menuData[category];
    if (!categoryData) return;
    
    // Clear existing items
    menuGrid.innerHTML = '';
    
    // Create menu cards for each image
    categoryData.images.forEach((imagePath, index) => {
        const menuCard = createMenuCard(categoryData, imagePath, index);
        menuGrid.appendChild(menuCard);
    });
}

// Function to create a menu card element
function createMenuCard(categoryData, imagePath, index) {
    const card = document.createElement('div');
    card.className = 'menu-card';
    
    card.innerHTML = `
        <img src="${imagePath}" alt="${categoryData.title}" class="menu-card-image">
        <div class="menu-card-content">
            <h3 class="menu-card-title">${categoryData.title}</h3>
            <div class="menu-card-rating">
                <img src="assets/Icon/star.svg" alt="Star">
                <img src="assets/Icon/star.svg" alt="Star">
                <img src="assets/Icon/star.svg" alt="Star">
                <img src="assets/Icon/star.svg" alt="Star">
                <img src="assets/Icon/star.svg" alt="Star">
            </div>
            <p class="menu-card-description">${categoryData.description}</p>
            <div class="menu-card-footer">
                <span class="menu-card-price">${categoryData.price}</span>
                <div class="menu-card-actions">
                    <button class="menu-card-action" aria-label="Add to Favorites">
                        <img src="assets/Icon/heart.svg" alt="Favorite">
                    </button>
                    <button class="menu-card-action" aria-label="Add to Cart">
                        <img src="assets/Icon/cart-arrow-down.svg" alt="Add to Cart">
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add click handlers for action buttons
    const favoriteBtn = card.querySelector('.menu-card-action:first-child');
    const cartBtn = card.querySelector('.menu-card-action:last-child');
    
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            // You can add favorite functionality here
        });
    }
    
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            // You can add cart functionality here
            alert('Item added to cart!');
        });
    }
    
    return card;
}

// Smooth scroll for anchor links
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


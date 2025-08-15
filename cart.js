/*
 * ===== PRICE CONFIGURATION =====
 */
const PRICE_CONFIG = {
    currency: "₹",           // Currency symbol (₹, $, €, £, etc.)
    position: "before",      // "before" or "after" the price
    showLabel: false,        // Show "Price:" label before price
    priceLabel: "Price:",    // Custom price label text
    showOriginalPrice: true, // Show crossed-out original price
    showSavings: true        // Show "Save ₹X" text
};

// Function to format price display
function formatPrice(price, originalPrice = null) {
    const currency = PRICE_CONFIG.currency;
    const position = PRICE_CONFIG.position;
    const showLabel = PRICE_CONFIG.showLabel;
    const priceLabel = PRICE_CONFIG.priceLabel;

    let priceText = position === "before" ? `${currency}${price}` : `${price}${currency}`;
    let labelText = showLabel ? `${priceLabel} ` : "";

    let priceHTML = `<span class="current-price">${labelText}${priceText}</span>`;

    if (originalPrice && originalPrice > price && PRICE_CONFIG.showOriginalPrice) {
        let originalText = position === "before" ? `${currency}${originalPrice}` : `${originalPrice}${currency}`;
        priceHTML += `<span class="original-price">${originalText}</span>`;

        if (PRICE_CONFIG.showSavings) {
            let savings = originalPrice - price;
            let savingsText = position === "before" ? `${currency}${savings}` : `${savings}${currency}`;
            priceHTML += `<span class="savings-text">Save ${savingsText}</span>`;
        }
    }

    return priceHTML;
}

/*
 * ===== WHATSAPP BUSINESS CATALOG INTEGRATION =====
 *
 * SETUP INSTRUCTIONS:
 * 1. Replace 'businessNumber' with your WhatsApp Business number
 * 2. Set 'catalogEnabled' to true if you have a WhatsApp Business catalog
 * 3. Test different 'catalogUrlFormat' options to see which works for your setup
 * 4. Set 'showPopup' to false if you want direct redirect to catalog
 *
 * CATALOG URL FORMATS:
 * Format 1: https://wa.me/c/YOURNUMBER (most common, works for most businesses)
 * Format 2: https://wa.me/catalog/YOURNUMBER (alternative format)
 * Format 3: https://business.whatsapp.com/catalog/YOURNUMBER (business web interface)
 */

// ===== WHATSAPP BUSINESS CONFIGURATION =====
const WHATSAPP_CONFIG = {
    businessNumber: "919846297558", // Your WhatsApp Business number
    catalogEnabled: true, // Set to true if you have WhatsApp Business catalog
    showPopup: true, // Set to false for direct redirect to catalog

    // Catalog URL formats (choose the one that works for your setup):
    // Format 1: https://wa.me/c/YOURNUMBER (most common)
    // Format 2: https://wa.me/catalog/YOURNUMBER (alternative)
    // Format 3: https://business.whatsapp.com/catalog/YOURNUMBER (business web)
    catalogUrlFormat: 1
};

function buyNow(productName, price, productId = null) {
    const whatsappNumber = WHATSAPP_CONFIG.businessNumber;

    // Find product details from the database
    let productDetails = null;

    // Try to find product in products database
    if (typeof productsDatabase !== 'undefined' && productId) {
        productDetails = productsDatabase.find(p => p.id == productId);
    }

    // Try to find product in deals database if not found in products
    if (!productDetails && typeof dealsDatabase !== 'undefined' && productId) {
        productDetails = dealsDatabase.find(p => p.id == productId);
    }

    // Generate catalog URL based on configuration
    let catalogURL;
    switch (WHATSAPP_CONFIG.catalogUrlFormat) {
        case 1:
            catalogURL = `https://wa.me/c/${whatsappNumber}`;
            break;
        case 2:
            catalogURL = `https://wa.me/catalog/${whatsappNumber}`;
            break;
        case 3:
            catalogURL = `https://business.whatsapp.com/catalog/${whatsappNumber}`;
            break;
        default:
            catalogURL = `https://wa.me/c/${whatsappNumber}`;
    }

    // Create detailed product message
    let productMessage = `Hi! I'm interested in the following product:\n\n`;
    productMessage += `📦 *Product:* ${productName}\n`;

    if (productDetails) {
        if (productDetails.brand) {
            productMessage += `🏷️ *Brand:* ${productDetails.brand.charAt(0).toUpperCase() + productDetails.brand.slice(1)}\n`;
        }
        if (productDetails.category) {
            productMessage += `📂 *Category:* ${productDetails.category.charAt(0).toUpperCase() + productDetails.category.slice(1)}\n`;
        }
        if (productDetails.description) {
            productMessage += `📝 *Description:* ${productDetails.description}\n`;
        }
        if (productDetails.features && productDetails.features.length > 0) {
            productMessage += `✨ *Key Features:*\n`;
            productDetails.features.slice(0, 4).forEach(feature => {
                productMessage += `  • ${feature}\n`;
            });
        }
        if (productDetails.rating) {
            productMessage += `⭐ *Rating:* ${productDetails.rating}/5`;
            if (productDetails.reviews) {
                productMessage += ` (${productDetails.reviews} reviews)`;
            }
            productMessage += `\n`;
        }
    }

    productMessage += `\n💰 Please provide pricing and availability details.\n`;
    productMessage += `📋 I would also like to see your complete catalog.\n\n`;
    productMessage += `Thank you!`;

    const catalogWithMessageURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(productMessage)}`;

    // Choose behavior based on configuration
    if (WHATSAPP_CONFIG.showPopup) {
        // Show selection popup for better user experience
        showCatalogRedirectPopup(productName, price, catalogURL, catalogWithMessageURL, productDetails);
    } else {
        // Direct redirect to catalog
        showNotification(`🛒 Opening WhatsApp Business catalog...`, 'info');
        setTimeout(() => {
            window.open(catalogURL, '_blank');
        }, 500);
    }
}

function showCatalogRedirectPopup(productName, price, catalogURL, catalogWithMessageURL, productDetails = null) {
    const popup = document.createElement('div');
    popup.className = 'whatsapp-popup-overlay';

    // Create product details display
    let productDetailsHTML = '';
    if (productDetails) {
        productDetailsHTML = `
            <div class="product-details">
                ${productDetails.brand ? `<p><strong>Brand:</strong> ${productDetails.brand.charAt(0).toUpperCase() + productDetails.brand.slice(1)}</p>` : ''}
                ${productDetails.category ? `<p><strong>Category:</strong> ${productDetails.category.charAt(0).toUpperCase() + productDetails.category.slice(1)}</p>` : ''}
                ${productDetails.description ? `<p><strong>Description:</strong> ${productDetails.description}</p>` : ''}
                ${productDetails.features && productDetails.features.length > 0 ? `
                    <p><strong>Key Features:</strong></p>
                    <ul class="feature-list">
                        ${productDetails.features.slice(0, 3).map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
        `;
    }

    popup.innerHTML = `
        <div class="whatsapp-popup">
            <div class="popup-header">
                <h3><i class="fab fa-whatsapp"></i> Shop via WhatsApp Business</h3>
                <button class="popup-close" onclick="closeWhatsAppPopup()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="popup-content">
                <div class="product-info">
                    <h4>${productName}</h4>
                    <p class="contact-text">Contact for Best Price</p>
                    ${productDetailsHTML}
                </div>
                <p>Choose how you'd like to shop with us on WhatsApp Business:</p>
                <div class="popup-actions">
                    <button class="whatsapp-btn primary" id="catalog-btn-cart">
                        <i class="fas fa-store"></i>
                        View Full Catalog
                    </button>
                    <button class="whatsapp-btn secondary" id="inquiry-btn-cart">
                        <i class="fab fa-whatsapp"></i>
                        Ask About This Product
                    </button>
                    <button class="cancel-btn" id="cancel-btn-cart">
                        Cancel
                    </button>
                </div>
                <div class="catalog-info">
                    <div class="info-item">
                        <i class="fas fa-catalog"></i>
                        <span>Browse our complete product catalog</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-chat"></i>
                        <span>Chat directly with our sales team</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-truck"></i>
                        <span>Get instant quotes and delivery info</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(popup);

    // Add event listeners for buttons
    const catalogBtn = popup.querySelector('#catalog-btn-cart');
    const inquiryBtn = popup.querySelector('#inquiry-btn-cart');
    const cancelBtn = popup.querySelector('#cancel-btn-cart');

    if (catalogBtn) {
        catalogBtn.onclick = function() {
            console.log('Catalog button clicked, opening:', catalogURL);
            window.open(catalogURL, '_blank');
            closeWhatsAppPopup();
        };
    }

    if (inquiryBtn) {
        inquiryBtn.onclick = function() {
            console.log('Inquiry button clicked, opening:', catalogWithMessageURL);
            window.open(catalogWithMessageURL, '_blank');
            closeWhatsAppPopup();
        };
    }

    if (cancelBtn) {
        cancelBtn.onclick = function() {
            console.log('Cancel button clicked');
            closeWhatsAppPopup();
        };
    }

    // Add animation
    setTimeout(() => {
        popup.classList.add('active');
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeWhatsAppPopup() {
    const popup = document.querySelector('.whatsapp-popup-overlay');
    if (popup) {
        popup.classList.remove('active');
        setTimeout(() => {
            popup.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

// Keep addToCart function for backward compatibility but redirect to buyNow
function addToCart(name, price, productId = null) {
    buyNow(name, price, productId);
}

// Direct catalog redirect function (alternative to popup)
function buyNowDirect(productName, price, productId = null) {
    const whatsappNumber = "919846297558";

    // Direct redirect to WhatsApp Business catalog
    const catalogURL = `https://wa.me/c/${whatsappNumber}`;

    // Show loading notification
    showNotification(`🛒 Opening WhatsApp Business catalog for ${productName}...`, 'info');

    // Direct redirect after short delay
    setTimeout(() => {
        window.open(catalogURL, '_blank');
    }, 500);
}

// General WhatsApp contact function
function contactWhatsApp() {
    const whatsappNumber = WHATSAPP_CONFIG.businessNumber;

    if (WHATSAPP_CONFIG.catalogEnabled) {
        // Direct to catalog
        let catalogURL;
        switch (WHATSAPP_CONFIG.catalogUrlFormat) {
            case 1:
                catalogURL = `https://wa.me/c/${whatsappNumber}`;
                break;
            case 2:
                catalogURL = `https://wa.me/catalog/${whatsappNumber}`;
                break;
            case 3:
                catalogURL = `https://business.whatsapp.com/catalog/${whatsappNumber}`;
                break;
            default:
                catalogURL = `https://wa.me/c/${whatsappNumber}`;
        }
        window.open(catalogURL, '_blank');
    } else {
        // With general message
        const message = `Hi! I'm interested in your electrical and plumbing products. Please provide more information.`;
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank');
    }
}

function updateCartCount() {
    // Cart functionality removed - this function is kept for compatibility
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.style.display = 'none';
    }
}

function displayCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartItems = document.getElementById('cart-items');
    let total = 0;
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            let div = document.createElement('div');
            div.textContent = `${item.name} - ₹${item.price}`;
            cartItems.appendChild(div);
            total += item.price;
        });
    }

    document.getElementById('total').textContent = "Total: ₹" + total;
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        localStorage.removeItem('cart');
        displayCart();
        updateCartCount();
        showNotification('🗑️ Cart cleared successfully!', 'info');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Add fade-in animation to elements when page loads
function addFadeInAnimations() {
    const elements = document.querySelectorAll('.product-card, .cart');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// If we're on the cart page, load cart items
if (window.location.pathname.includes('cart.html')) {
    displayCart();
}

// Mobile menu toggle function
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.mobile-menu-toggle');

    nav.classList.toggle('mobile-nav-open');

    // Animate hamburger menu
    const spans = toggle.querySelectorAll('span');
    if (nav.classList.contains('mobile-nav-open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
}

// Close mobile menu when clicking on a link
document.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link')) {
        const nav = document.querySelector('.main-nav');
        const toggle = document.querySelector('.mobile-menu-toggle');
        const spans = toggle.querySelectorAll('span');

        nav.classList.remove('mobile-nav-open');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchSuggestions = document.getElementById('search-suggestions');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (query.length > 2) {
                // Show search suggestions (mock data)
                const suggestions = [
                    'LED Bulbs',
                    'Ceiling Fans',
                    'Switches',
                    'Wire Cables',
                    'Power Sockets'
                ].filter(item => item.toLowerCase().includes(query));

                if (suggestions.length > 0) {
                    searchSuggestions.innerHTML = suggestions
                        .map(item => `<div class="suggestion-item">${item}</div>`)
                        .join('');
                    searchSuggestions.style.display = 'block';
                } else {
                    searchSuggestions.style.display = 'none';
                }
            } else {
                searchSuggestions.style.display = 'none';
            }
        });

        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
                searchSuggestions.style.display = 'none';
            }
        });
    }
}

// Add animations when page loads
document.addEventListener('DOMContentLoaded', () => {
    addFadeInAnimations();
    updateCartCount();
    initializeSearch();

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.category-card, .product-card, .feature-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

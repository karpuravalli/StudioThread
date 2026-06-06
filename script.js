document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon between list and x
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });
    }

    // Close mobile menu when clicking a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.scroll-anim');
    animatedElements.forEach(el => observer.observe(el));
    
    // Trigger animations for elements already in viewport on load
    setTimeout(() => {
        const heroAnimElements = document.querySelectorAll('.hero.fade-in');
        heroAnimElements.forEach(el => el.classList.add('in-view'));
    }, 100);

    // Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.style.backgroundColor = '#4caf50';
                btn.style.borderColor = '#4caf50';
                btn.style.color = '#fff';
                
                setTimeout(() => {
                    contactForm.reset();
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 3000);
            }, 1000);
        });
    }
});

// Share Website Function
window.copyLink = function() {
    navigator.clipboard.writeText(window.location.href);
    alert("Website link copied! Share it with others.");
};

// Search Products Function
window.searchProducts = function() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let products = document.getElementsByClassName("portfolio-item");

    for (let i = 0; i < products.length; i++) {
        let text = products[i].innerText.toLowerCase();
        if (text.includes(input)) {
            products[i].style.display = ""; // Reset to default grid display
        } else {
            products[i].style.display = "none";
        }
    }
};

// Cart and Wishlist State
let cart = [];
let wishlist = [];

// Load state from localStorage on init
try {
    cart = JSON.parse(localStorage.getItem('studio_thread_cart')) || [];
    wishlist = JSON.parse(localStorage.getItem('studio_thread_wishlist')) || [];
} catch (e) {
    console.error('Error loading cart/wishlist state', e);
}

// Update badges on load
updateCartBadge();
updateWishlistBadge();

// Helper to update cart badge count and opacity
function updateCartBadge() {
    const countSpan = document.getElementById('cart-count');
    if (countSpan) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countSpan.textContent = totalItems;
        countSpan.style.opacity = totalItems > 0 ? '1' : '0';
    }
}

// Helper to update wishlist badge count and opacity
function updateWishlistBadge() {
    const countSpan = document.getElementById('wishlist-count');
    if (countSpan) {
        countSpan.textContent = wishlist.length;
        countSpan.style.opacity = wishlist.length > 0 ? '1' : '0';
    }
}

// Open and Close Cart
window.openCart = function() {
    const modal = document.getElementById('cart-modal');
    const backdrop = document.getElementById('modal-backdrop');
    renderCartItems();
    if (modal && backdrop) {
        modal.classList.add('active');
        backdrop.style.display = 'block';
        setTimeout(() => backdrop.classList.add('active'), 10);
    }
};

window.closeCart = function() {
    const modal = document.getElementById('cart-modal');
    const backdrop = document.getElementById('modal-backdrop');
    if (modal && backdrop) {
        modal.classList.remove('active');
        backdrop.classList.remove('active');
        setTimeout(() => backdrop.style.display = 'none', 300);
    }
};

// Open and Close Wishlist
window.openWishlist = function() {
    const modal = document.getElementById('wishlist-modal');
    const backdrop = document.getElementById('modal-backdrop');
    renderWishlistItems();
    if (modal && backdrop) {
        modal.classList.add('active');
        backdrop.style.display = 'block';
        setTimeout(() => backdrop.classList.add('active'), 10);
    }
};

window.closeWishlist = function() {
    const modal = document.getElementById('wishlist-modal');
    const backdrop = document.getElementById('modal-backdrop');
    if (modal && backdrop) {
        modal.classList.remove('active');
        backdrop.classList.remove('active');
        setTimeout(() => backdrop.style.display = 'none', 300);
    }
};

window.closeAllModals = function() {
    closeCart();
    closeWishlist();
};

// Add to Cart
window.addToCart = function(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    localStorage.setItem('studio_thread_cart', JSON.stringify(cart));
    updateCartBadge();
    
    alert(`${name} added to cart!`);
};

// Remove from Cart
window.removeFromCart = function(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem('studio_thread_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCartItems();
};

// Render Cart Items
function renderCartItems() {
    const container = document.getElementById('cart-items');
    const totalSpan = document.getElementById('cart-total');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-msg" style="color: var(--color-text-light); padding: 2rem 0; text-align: center;">Your cart is empty.</p>`;
        if (totalSpan) totalSpan.textContent = '0 rs';
        return;
    }

    let html = '';
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="modal-item">
                <img src="${item.image}" alt="${item.name}" class="modal-item-img">
                <div class="modal-item-info">
                    <div class="modal-item-title">${item.name} (x${item.quantity})</div>
                    <div class="modal-item-price">${item.price} rs</div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart('${item.name}')"><i class="ph ph-trash"></i></button>
            </div>
        `;
    });
    container.innerHTML = html;
    if (totalSpan) totalSpan.textContent = `${total} rs`;
}

// Toggle Wishlist
window.toggleWishlist = function(name, price, image) {
    const index = wishlist.findIndex(item => item.name === name);
    if (index > -1) {
        wishlist.splice(index, 1);
        alert(`${name} removed from wishlist!`);
    } else {
        wishlist.push({ name, price, image });
        alert(`${name} added to wishlist!`);
    }
    localStorage.setItem('studio_thread_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
};

// Remove from Wishlist
window.removeFromWishlist = function(name) {
    wishlist = wishlist.filter(item => item.name !== name);
    localStorage.setItem('studio_thread_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    renderWishlistItems();
};

// Render Wishlist Items
function renderWishlistItems() {
    const container = document.getElementById('wishlist-items');
    if (!container) return;

    if (wishlist.length === 0) {
        container.innerHTML = `<p class="empty-msg" style="color: var(--color-text-light); padding: 2rem 0; text-align: center;">Your wishlist is empty.</p>`;
        return;
    }

    let html = '';
    wishlist.forEach(item => {
        html += `
            <div class="modal-item">
                <img src="${item.image}" alt="${item.name}" class="modal-item-img">
                <div class="modal-item-info">
                    <div class="modal-item-title">${item.name}</div>
                    <div class="modal-item-price">${item.price} rs</div>
                </div>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="action-btn cart-btn" style="color: var(--color-dark); border-color: var(--color-dark); background: transparent;" onclick="addToCart('${item.name}', ${item.price}, '${item.image}')" title="Add to Cart"><i class="ph ph-shopping-cart"></i></button>
                    <button class="remove-item-btn" onclick="removeFromWishlist('${item.name}')"><i class="ph ph-trash"></i></button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// Buy Now Function
window.buyNow = function(productName) {
    const message = encodeURIComponent(`Hi, I'm interested in buying the "${productName}" from Studio Thread.`);
    window.open(`https://wa.me/919866331563?text=${message}`, '_blank');
};

// Checkout via WhatsApp
window.checkoutWhatsApp = function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    let message = "Hi Studio Thread, I would like to order:\n\n";
    let total = 0;
    cart.forEach(item => {
        message += `- ${item.name} (x${item.quantity}) - ${item.price} rs\n`;
        total += item.price * item.quantity;
    });
    message += `\nTotal: ${total} rs\n\nCustom sizes or customization requests:`;
    
    window.open(`https://wa.me/919866331563?text=${encodeURIComponent(message)}`, '_blank');
};

// ===== CHECKOUT FLOW =====
let checkoutData = {};
let currentPaymentMethod = 'online';

// Open Checkout Modal
window.openCheckout = function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    const modal = document.getElementById('checkout-modal');
    const backdrop = document.getElementById('modal-backdrop');
    
    if (modal && backdrop) {
        checkoutData = {};
        currentPaymentMethod = 'online';
        renderCheckoutStep1();
        modal.classList.add('active');
        backdrop.style.display = 'block';
        setTimeout(() => backdrop.classList.add('active'), 10);
        closeCart();
    }
};

// Close Checkout Modal
window.closeCheckout = function() {
    const modal = document.getElementById('checkout-modal');
    const backdrop = document.getElementById('modal-backdrop');
    
    if (modal && backdrop) {
        modal.classList.remove('active');
        backdrop.classList.remove('active');
        setTimeout(() => backdrop.style.display = 'none', 300);
    }
};

// Render Step 1: Order Summary
function renderCheckoutStep1() {
    const itemsContainer = document.getElementById('checkout-items-list');
    let itemsHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        itemsHTML += `
            <div class="checkout-item">
                <img src="${item.image}" alt="${item.name}" class="checkout-item-img">
                <div class="checkout-item-details">
                    <div class="checkout-item-name">${item.name}</div>
                    <div class="checkout-item-meta">Quantity: ${item.quantity} × ₹${item.price}</div>
                </div>
                <div class="checkout-item-price">₹${itemTotal}</div>
            </div>
        `;
    });
    
    itemsContainer.innerHTML = itemsHTML;
    updateCheckoutSummary();
}

// Update Shipping Cost
window.updateShippingCost = function() {
    updateCheckoutSummary();
};

// Update Order Summary
function updateCheckoutSummary() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    const shippingMethod = document.getElementById('shipping-method');
    const shipping = shippingMethod ? parseInt(shippingMethod.value) : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + tax;
    
    checkoutData.subtotal = subtotal;
    checkoutData.shipping = shipping;
    checkoutData.tax = tax;
    checkoutData.total = total;
    
    document.getElementById('summary-subtotal').textContent = `₹${subtotal}`;
    document.getElementById('summary-shipping').textContent = `₹${shipping}`;
    document.getElementById('summary-tax').textContent = `₹${tax}`;
    document.getElementById('summary-total').textContent = `₹${total}`;
}

// Proceed to Shipping (Step 1 -> Step 2)
window.proceedToShipping = function() {
    showStep(2);
};

// Proceed to Payment (Step 2 -> Step 3)
window.proceedToPayment = function() {
    const form = document.getElementById('shipping-form');
    if (!form.checkValidity()) {
        alert('Please fill in all required fields!');
        return;
    }
    
    // Store address data
    checkoutData.name = document.getElementById('addr-name').value;
    checkoutData.phone = document.getElementById('addr-phone').value;
    checkoutData.email = document.getElementById('addr-email').value;
    checkoutData.address = document.getElementById('addr-address').value;
    checkoutData.city = document.getElementById('addr-city').value;
    checkoutData.state = document.getElementById('addr-state').value;
    checkoutData.pincode = document.getElementById('addr-pincode').value;
    
    renderOrderReview();
    showStep(3);
};

// Back to Summary (Step 2 -> Step 1)
window.backToSummary = function() {
    showStep(1);
};

// Back to Shipping (Step 3 -> Step 2)
window.backToShipping = function() {
    showStep(2);
};

// Show Step
function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    document.querySelectorAll('.progress-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show selected step
    document.getElementById(`checkout-step-${stepNumber}`).classList.add('active');
    document.getElementById(`step-${stepNumber}`).classList.add('active');
}

// Select Payment Method
window.selectPaymentMethod = function(method) {
    currentPaymentMethod = method;
};

// Render Order Review
function renderOrderReview() {
    const reviewHTML = `
        <strong>${checkoutData.name}</strong><br>
        ${checkoutData.address}<br>
        ${checkoutData.city}, ${checkoutData.state} ${checkoutData.pincode}<br>
        <strong>Phone:</strong> ${checkoutData.phone}<br>
        <strong>Email:</strong> ${checkoutData.email}
    `;
    
    document.getElementById('review-address').innerHTML = reviewHTML;
    document.getElementById('review-total').textContent = `₹${checkoutData.total}`;
}

// Process Payment
window.processPayment = function() {
    const method = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (method === 'online') {
        processOnlinePayment();
    } else {
        processCashOnDelivery();
    }
};

// Process Online Payment
function processOnlinePayment() {
    // Prepare order data for Razorpay
    const options = {
        key: "rzp_live_YOUR_KEY", // Replace with your Razorpay key
        amount: checkoutData.total * 100, // Amount in paise
        currency: "INR",
        name: "Studio Thread",
        description: `Order from ${checkoutData.name}`,
        prefill: {
            name: checkoutData.name,
            email: checkoutData.email,
            contact: checkoutData.phone
        },
        handler: function(response) {
            onPaymentSuccess(response, checkoutData);
        },
        modal: {
            ondismiss: function() {
                alert('Payment cancelled');
            }
        }
    };
    
    // Initialize Razorpay
    if (window.Razorpay) {
        const razorpay = new window.Razorpay(options);
        razorpay.open();
    } else {
        // Fallback: Show alert and simulate payment (for testing without Razorpay integration)
        alert('Online payment processing...\n\nPayment ID: ' + Math.random().toString(36).substr(2, 9));
        onPaymentSuccess({ razorpay_payment_id: Math.random().toString(36).substr(2, 9) }, checkoutData);
    }
}

// Process Cash on Delivery
function processCashOnDelivery() {
    const message = `Hello, I would like to place an order with Cash on Delivery:\n\n`;
    const orderDetails = `Name: ${checkoutData.name}\nPhone: ${checkoutData.phone}\nEmail: ${checkoutData.email}\n\nDelivery Address:\n${checkoutData.address}\n${checkoutData.city}, ${checkoutData.state} ${checkoutData.pincode}\n\nOrder Total: ₹${checkoutData.total}`;
    
    window.open(`https://wa.me/919866331563?text=${encodeURIComponent(message + orderDetails)}`, '_blank');
    
    // Clear cart and close modal
    setTimeout(() => {
        cart = [];
        localStorage.setItem('studio_thread_cart', JSON.stringify(cart));
        updateCartBadge();
        closeCheckout();
        closeAllModals();
        alert('Order placed! We will confirm via WhatsApp shortly.');
    }, 500);
}

// Payment Success Handler
function onPaymentSuccess(response, orderData) {
    // Send confirmation message to WhatsApp
    const orderSummary = `
Order Confirmed! 🎉

Payment ID: ${response.razorpay_payment_id || 'N/A'}

Name: ${orderData.name}
Phone: ${orderData.phone}
Email: ${orderData.email}

Delivery Address:
${orderData.address}
${orderData.city}, ${orderData.state} ${orderData.pincode}

Order Details:
`;
    
    let cartDetails = '';
    cart.forEach(item => {
        cartDetails += `- ${item.name} (x${item.quantity}) - ₹${item.price}\n`;
    });
    
    const totalMessage = `${cartDetails}
Subtotal: ₹${orderData.subtotal}
Shipping: ₹${orderData.shipping}
Tax: ₹${orderData.tax}
Total: ₹${orderData.total}

Thank you for your order!`;
    
    window.open(`https://wa.me/919866331563?text=${encodeURIComponent(orderSummary + totalMessage)}`, '_blank');
    
    // Clear cart and show success message
    cart = [];
    localStorage.setItem('studio_thread_cart', JSON.stringify(cart));
    updateCartBadge();
    closeCheckout();
    closeAllModals();
    alert('Order placed successfully! You will receive confirmation on WhatsApp shortly.');
}


document.addEventListener('DOMContentLoaded', () => {
    // Cart State
    let cartItems = [];
    const cartCountElements = document.querySelectorAll('.cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    // Cart Page UI
    const cartPageItemsContainer = document.getElementById('cart-page-items');
    const cartPageTotalPrice = document.getElementById('cart-page-total-price');

    // Load cart from localStorage if exists
    if(localStorage.getItem('cartItems')) {
        cartItems = JSON.parse(localStorage.getItem('cartItems'));
        updateCartUI();
    }

    // Add to Cart
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const id = button.dataset.id;
            const name = button.dataset.name;
            const price = parseFloat(button.dataset.price);

            // Add to array
            const existingItem = cartItems.find(item => item.id === id);
            if(existingItem) {
                existingItem.quantity += 1;
            } else {
                cartItems.push({ id, name, price, quantity: 1 });
            }

            // Save & Update
            saveCart();
            updateCartUI();

            // Animate button
            const originalText = button.textContent;
            button.textContent = 'Added! ✓';
            button.style.background = 'var(--accent-pink)';
            button.style.color = 'white';
            
            // Bounce animation on cart icon
            const cartIcon = document.querySelector('.cart-icon');
            if (cartIcon) {
                cartIcon.style.transform = 'scale(1.3)';
                setTimeout(() => { cartIcon.style.transform = 'scale(1)'; }, 200);
            }

            // Reset button
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = 'rgba(255,255,255,0.1)';
            }, 1500);
        });
    });

    // Update UI
    function updateCartUI() {
        // Update count in nav
        const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElements.forEach(el => el.textContent = totalCount);

        // If we are on the cart page, render items
        if(cartPageItemsContainer) {
            cartPageItemsContainer.innerHTML = '';
            let total = 0;

            if(cartItems.length === 0) {
                cartPageItemsContainer.innerHTML = '<p style="text-align:center; font-size:1.2rem; color: #ccc;">Your cart is currently empty.</p>';
                if(cartPageTotalPrice) cartPageTotalPrice.textContent = '$0.00';
            } else {
                cartItems.forEach(item => {
                    total += item.price * item.quantity;
                    const itemEl = document.createElement('div');
                    itemEl.className = 'cart-page-item glass';
                    itemEl.innerHTML = `
                        <div class="cart-page-item-info">
                            <h3>${item.name}</h3>
                            <p class="cart-page-item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
                        </div>
                        <button class="remove-item btn secondary" data-id="${item.id}" style="border-color:#ff4d4d; color:#ff4d4d;">Remove</button>
                    `;
                    cartPageItemsContainer.appendChild(itemEl);
                });
                if(cartPageTotalPrice) cartPageTotalPrice.textContent = '$' + total.toFixed(2);
            }

            // Add remove listeners
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idToRemove = e.target.dataset.id;
                    cartItems = cartItems.filter(item => item.id !== idToRemove);
                    saveCart();
                    updateCartUI();
                });
            });
        }
    }

    function saveCart() {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }

    // Scroll Reveal Animation using IntersectionObserver
    const revealElements = document.querySelectorAll('.feature-card, .product-card');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s ease-out';
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});

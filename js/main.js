// Cart Logic for Sweet Fantasy Bakery
document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('bakery-cart')) || [];
    const cartCount = document.getElementById('cart-count');

    const updateCartUI = () => {
        if (cartCount) {
            cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        }
    };

    window.addToCart = (product) => {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('bakery-cart', JSON.stringify(cart));
        updateCartUI();
        
        // Simple visual feedback
        const toast = document.createElement('div');
        toast.className = 'cart-toast';
        toast.innerHTML = `✨ Added ${product.name} to cart! 🎀`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    updateCartUI();
});

// Toast CSS dynamically added
const style = document.createElement('style');
style.textContent = `
    .cart-toast {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #ff8fa3;
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(255, 143, 163, 0.4);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    }
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

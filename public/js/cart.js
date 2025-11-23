// public/js/cart.js

function updateCartTotals() {
    const cartItems = document.querySelectorAll('.cart-item');
    let subtotal = 0;

    cartItems.forEach(item => {
        const priceText = item.querySelector('.cart-item__price').textContent.replace('$', '');
        const price = parseFloat(priceText) || 0;
        const qtyInput = item.querySelector('.cart-qty__input');
        const qty = parseInt(qtyInput.value, 10) || 1;

        const itemTotal = price * qty;
        subtotal += itemTotal;

        const totalEl = item.querySelector('.cart-item__total-value');
        if (totalEl) {
            totalEl.textContent = '$' + itemTotal.toFixed(2);
        }
    });

    const subtotalEl = document.getElementById('cartSubtotal');
    if (subtotalEl) {
        subtotalEl.textContent = '$' + subtotal.toFixed(2);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const cart = document.querySelector('.cart-items');
    if (!cart) return;

    cart.addEventListener('click', (e) => {
        const minusBtn = e.target.closest('.cart-qty__btn--minus');
        const plusBtn = e.target.closest('.cart-qty__btn--plus');
        const removeBtn = e.target.closest('.cart-remove');

        if (minusBtn || plusBtn) {
            const item = e.target.closest('.cart-item');
            if (!item) return;
            const qtyInput = item.querySelector('.cart-qty__input');
            let current = parseInt(qtyInput.value, 10) || 1;

            if (minusBtn) {
                current = Math.max(1, current - 1);
            }
            if (plusBtn) {
                current = current + 1;
            }

            qtyInput.value = current;
            updateCartTotals();
        }

        if (removeBtn) {
            const item = e.target.closest('.cart-item');
            if (item) {
                item.remove();
                updateCartTotals();
            }
        }
    });

    // Nếu sửa trực tiếp value input
    cart.addEventListener('change', (e) => {
        const input = e.target.closest('.cart-qty__input');
        if (input) {
            let val = parseInt(input.value, 10) || 1;
            if (val < 1) val = 1;
            input.value = val;
            updateCartTotals();
        }
    });

    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('This is a frontend demo only. Checkout flow will be implemented later.');
        });
    }

    // Tính tổng lần đầu
    updateCartTotals();
});
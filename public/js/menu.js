// public/js/menu.js

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.menu-add-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.name;
            const price = btn.dataset.price;

            // TODO: sau này gọi API /cart/items
            alert(`Added "${name}" ($${price}) to cart (demo only).`);
        });
    });
});
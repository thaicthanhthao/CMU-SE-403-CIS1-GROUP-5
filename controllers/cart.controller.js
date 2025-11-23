// controllers/cart.controller.js
const cartService = require('../services/cart.service');

exports.getCartPage = (req, res) => {
    console.log('>>> GET /cart hit');
    const { items, subtotal } = cartService.getCart();

    res.render('cart', {
        title: 'Cart',
        items,
        subtotal
    });
};
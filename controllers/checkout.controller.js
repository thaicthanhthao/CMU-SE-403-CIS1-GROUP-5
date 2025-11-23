// controllers/checkout.controller.js
const cartService = require('../services/cart.service');

exports.getCheckoutPage = (req, res) => {
    const { items, subtotal } = cartService.getCart();

    res.render('checkout', {
        title: 'Checkout',
        items,
        subtotal
    });
};

exports.postCheckout = (req, res) => {
    const { items, subtotal } = cartService.getCart();

    if (!items || items.length === 0) {
        // Nếu giỏ trống thì quay về cart
        return res.redirect('/cart');
    }

    // Lấy thông tin từ form (chỉ log ra, chưa lưu DB)
    const { fullName, phone, email, address, paymentMethod } = req.body;
    console.log('>>> NEW ORDER');
    console.log({ fullName, phone, email, address, paymentMethod });

    // Tạo mã đơn hàng giả
    const orderId = 'FO-' + Date.now();

    // TODO sau này: lưu vào DB + clear cart

    // Redirect sang trang success, truyền orderId + total qua query
    res.redirect(
        `/checkout/success?orderId=${encodeURIComponent(
      orderId
    )}&total=${subtotal.toFixed(2)}`
    );
};

exports.getOrderSuccess = (req, res) => {
    const orderId = req.query.orderId || 'FO-000000';
    const total = req.query.total || '0.00';

    res.render('order-success', {
        title: 'Order success',
        orderId,
        total
    });
};
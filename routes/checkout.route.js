// routes/checkout.route.js
const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkout.controller');

router.get('/', checkoutController.getCheckoutPage);
router.post('/', checkoutController.postCheckout);

// Trang Order Success dùng chung controller này luôn
router.get('/success', checkoutController.getOrderSuccess);

module.exports = router;
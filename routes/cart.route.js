// routes/cart.route.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart.controller');

router.get('/', cartController.getCartPage);

module.exports = router;
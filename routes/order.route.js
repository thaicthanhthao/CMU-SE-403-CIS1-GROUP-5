// routes/order.route.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');

// Danh sách + theo dõi đơn hàng
router.get('/', orderController.getOrderList);

// Xem chi tiết 1 đơn
router.get('/:id', orderController.getOrderDetail);

// Reorder đơn hàng (GET cho đơn giản)
router.get('/:id/reorder', orderController.reorderOrder);

module.exports = router;
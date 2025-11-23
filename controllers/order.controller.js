// controllers/order.controller.js
const orderService = require('../services/order.service');
const cartService = require('../services/cart.service');

exports.getOrderList = (req, res) => {
    const orders = orderService.getAllOrders();
    const selectedId = req.query.id;
    let selectedOrder = null;

    if (selectedId) {
        selectedOrder = orderService.getOrderById(selectedId);
    }
    if (!selectedOrder && orders.length > 0) {
        selectedOrder = orderService.getOrderById(orders[0].id);
    }

    res.render('orders', {
        title: 'Track orders',
        orders,
        selectedOrder
    });
};

exports.getOrderDetail = (req, res) => {
    const orders = orderService.getAllOrders();
    const selectedOrder = orderService.getOrderById(req.params.id);

    if (!selectedOrder) {
        return res.status(404).render('orders', {
            title: 'Track orders',
            orders,
            selectedOrder: null
        });
    }

    res.render('orders', {
        title: 'Track orders',
        orders,
        selectedOrder
    });
};

exports.reorderOrder = (req, res) => {
    const orderId = req.params.id;
    console.log('>>> REORDER orderId =', orderId);

    const order = orderService.getOrderById(orderId);
    if (!order) {
        return res.status(404).send('Order not found');
    }

    // Copy món từ đơn cũ sang giỏ
    cartService.addItemsFromOldOrder(order.items);

    // Chuyển sang trang giỏ hàng
    return res.redirect('/cart');
};
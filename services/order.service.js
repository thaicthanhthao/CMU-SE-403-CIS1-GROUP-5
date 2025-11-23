// services/order.service.js

// Dữ liệu giả – sau này nối DB sau
const orders = [{
        id: 101,
        createdAt: '2025-11-20 18:30',
        total: 23.99,
        status: 'On the way',
        items: [
            { name: 'Margherita Pizza', quantity: 1, price: 8.99 },
            { name: 'Cheese Burger', quantity: 2, price: 7.5 }
        ],
        timeline: [
            { label: 'Order placed', time: '18:05', done: true },
            { label: 'Preparing food', time: '18:15', done: true },
            { label: 'Picked up by driver', time: '18:25', done: true },
            { label: 'On the way', time: '18:30', done: true },
            { label: 'Delivered', time: '', done: false }
        ]
    },
    {
        id: 102,
        createdAt: '2025-11-19 12:15',
        total: 12.5,
        status: 'Delivered',
        items: [
            { name: 'Cheese Burger', quantity: 1, price: 7.5 },
            { name: 'French Fries', quantity: 1, price: 5.0 }
        ],
        timeline: [
            { label: 'Order placed', time: '12:00', done: true },
            { label: 'Preparing food', time: '12:05', done: true },
            { label: 'Picked up by driver', time: '12:15', done: true },
            { label: 'On the way', time: '12:20', done: true },
            { label: 'Delivered', time: '12:35', done: true }
        ]
    }
];

exports.getAllOrders = () => orders;

exports.getOrderById = (id) => {
    const numId = Number(id);
    return orders.find(o => o.id === numId) || null;
};
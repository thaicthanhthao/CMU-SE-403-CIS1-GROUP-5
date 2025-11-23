// services/cart.service.js

let cartItems = [{
        id: 1,
        name: 'Margherita Pizza',
        price: 8.99,
        quantity: 1
    },
    {
        id: 3,
        name: 'Cheese Burger',
        price: 7.5,
        quantity: 2
    }
];

exports.getCart = () => {
    const items = cartItems;
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    return { items, subtotal };
};

exports.addItemsFromOldOrder = (items) => {
    console.log('>>> addItemsFromOldOrder called with', items.length, 'items');
    cartItems = [];

    items.forEach((item) => {
        cartItems.push({
            id: Math.floor(Math.random() * 100000),
            name: item.name,
            price: item.price,
            quantity: item.quantity
        });
    });
};
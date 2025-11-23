// services/menu.service.js

// Dữ liệu mock – sau này thay bằng DB
const menuItems = [{
        id: 1,
        name: 'Margherita Pizza',
        category: 'Pizza',
        price: 8.99,
        description: 'Classic pizza with tomato, mozzarella and basil.',
        imageUrl: '' // có thể thêm hình sau
    },
    {
        id: 2,
        name: 'Pepperoni Pizza',
        category: 'Pizza',
        price: 10.5,
        description: 'Spicy pepperoni with extra cheese.',
        imageUrl: ''
    },
    {
        id: 3,
        name: 'Cheese Burger',
        category: 'Burger',
        price: 7.5,
        description: 'Beef burger with cheddar cheese and salad.',
        imageUrl: ''
    },
    {
        id: 4,
        name: 'French Fries',
        category: 'Sides',
        price: 3.0,
        description: 'Crispy golden fries.',
        imageUrl: ''
    },
    {
        id: 5,
        name: 'Orange Juice',
        category: 'Drinks',
        price: 2.5,
        description: 'Freshly squeezed orange juice.',
        imageUrl: ''
    }
];

const categories = ['All', 'Pizza', 'Burger', 'Sides', 'Drinks'];

exports.getCategories = () => categories;

exports.getMenuByCategory = (category) => {
    if (!category || category === 'All') {
        return menuItems;
    }
    return menuItems.filter(item => item.category === category);
};
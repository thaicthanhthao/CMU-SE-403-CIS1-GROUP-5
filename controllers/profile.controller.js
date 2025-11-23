// controllers/profile.controller.js

exports.getProfilePage = (req, res) => {
    // Mock user – sau này thay bằng DB / session
    const user = {
        name: 'Demo User',
        email: 'demo.user@example.com',
        phone: '+84 912 345 678',
        address: '123 Demo Street, Da Nang, Viet Nam',
        joinedAt: '2025-01-10',
        totalOrders: 5,
        totalSpent: 123.45,
        favoriteCategories: ['Pizza', 'Burger', 'Drinks']
    };

    res.render('profile', {
        title: 'My profile',
        user
    });
};
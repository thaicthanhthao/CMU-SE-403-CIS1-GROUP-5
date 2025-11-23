// controllers/menu.controller.js
const menuService = require('../services/menu.service');

exports.getMenuPage = (req, res) => {
    const category = req.query.category || 'All';

    const categories = menuService.getCategories();
    const items = menuService.getMenuByCategory(category);

    res.render('menu', {
        title: 'Menu',
        categories,
        currentCategory: category,
        items
    });
};
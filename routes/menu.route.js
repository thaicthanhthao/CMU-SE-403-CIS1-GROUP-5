// routes/menu.route.js
const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');

router.get('/', menuController.getMenuPage);

module.exports = router;
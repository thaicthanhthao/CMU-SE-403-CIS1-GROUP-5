// routes/profile.route.js
const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profile.controller');

router.get('/', profileController.getProfilePage);

module.exports = router;
// app.js
const express = require('express');
const path = require('path');

const app = express();

// --- CẤU HÌNH PUG + PUBLIC ---
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// --- PARSER BODY ---
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- ROUTES IMPORT ---
const homeRoute = require('./routes/home.route');
const authRoute = require('./routes/auth.route');
const menuRoute = require('./routes/menu.route');
const cartRoute = require('./routes/cart.route');
const orderRoute = require('./routes/order.route');
const profileRoute = require('./routes/profile.route'); // ở phần import routes
const checkoutRoute = require('./routes/checkout.route');

// --- MOUNT ROUTES ---
app.use('/', homeRoute);
app.use('/auth', authRoute);
app.use('/menu', menuRoute);
app.use('/cart', cartRoute);
app.use('/orders', orderRoute);
app.use('/profile', profileRoute);
app.use('/checkout', checkoutRoute);

// DEBUG: xem toàn bộ route đang có
app.get('/debug-routes', (req, res) => {
    const routes = [];
    app._router.stack.forEach(mw => {
        if (mw.route && mw.route.path) {
            const methods = Object.keys(mw.route.methods)
                .map(m => m.toUpperCase())
                .join(',');
            routes.push(`${methods} ${mw.route.path}`);
        }
    });
    res.send(routes.join('<br>'));
});

// --- START SERVER ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log('>>> app.js LOADED FROM:', __dirname);
    console.log(`Server running on http://localhost:${PORT}`);
});
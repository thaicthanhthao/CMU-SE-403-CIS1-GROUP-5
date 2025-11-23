exports.getLogin = (req, res) => {
    res.render('login', {
        title: 'Login',
        flash: req.flash ? req.flash('info')[0] : null
    });
};

exports.postLogin = (req, res) => {
    // TODO: gọi Auth Service / UserService trong layer Service
    // giả lập login ok
    // req.session.user = ...
    res.redirect('/');
};

exports.getRegister = (req, res) => {
    res.render('register', {
        title: 'Register',
        flash: req.flash ? req.flash('info')[0] : null
    });
};

exports.postRegister = (req, res) => {
    // TODO: call service để tạo user
    res.redirect('/auth/login');
};
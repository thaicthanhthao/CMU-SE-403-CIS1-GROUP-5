function showInlineError(inputEl, message) {
    const group = inputEl.closest('.form-group');
    if (!group) return;
    let errorEl = group.querySelector('.error-text');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'error-text';
        group.appendChild(errorEl);
    }
    errorEl.textContent = message || '';
}

function clearErrors(form) {
    form.querySelectorAll('.error-text').forEach(e => e.remove());
}

function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        clearErrors(form);

        const email = form.querySelector('#email');
        const password = form.querySelector('#password');
        let valid = true;

        if (!email.value.trim()) {
            showInlineError(email, 'Email is required.');
            valid = false;
        }
        if (!password.value || password.value.length < 6) {
            showInlineError(password, 'Password must be at least 6 characters.');
            valid = false;
        }

        if (!valid) {
            e.preventDefault();
        }
    });
}

function initRegisterForm() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        clearErrors(form);

        const name = form.querySelector('#name');
        const email = form.querySelector('#email');
        const password = form.querySelector('#password');
        const confirmPassword = form.querySelector('#confirmPassword');
        let valid = true;

        if (!name.value.trim()) {
            showInlineError(name, 'Name is required.');
            valid = false;
        }

        if (!email.value.trim()) {
            showInlineError(email, 'Email is required.');
            valid = false;
        }

        if (!password.value || password.value.length < 6) {
            showInlineError(password, 'Password must be at least 6 characters.');
            valid = false;
        }

        if (password.value !== confirmPassword.value) {
            showInlineError(confirmPassword, 'Passwords do not match.');
            valid = false;
        }

        if (!valid) {
            e.preventDefault();
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initLoginForm();
    initRegisterForm();
});
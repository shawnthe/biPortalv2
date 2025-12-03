document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');
    const loginCard = document.getElementById('login');
    const loginBtn = document.getElementById('loginBtn');
    const loginSpin = document.getElementById('loginSpin');

    const modalEl = document.getElementById('successModal');
    const modal = new bootstrap.Modal(modalEl);
    const modalTitle = document.getElementById('modalTitle');
    const modalMsg = document.getElementById('modalMsg');
    const dashboardRedirect = document.getElementById('dashboardRedirect');

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (!loginForm.checkValidity()) {
            loginForm.classList.add('was-validated');
            return false;
        }

        showLoading(loginBtn, loginSpin, true);
        setTimeout(() => {
            showLoading(loginBtn, loginSpin, false);
            showSuccess('Login Success!', 'Welcome back to BI Portal!');
        }, 1000);
    });

    function showLoading(btn, spinner, show) {
        if (show) {
            spinner.classList.remove('d-none');
            btn.disabled = true;
        } else {
            spinner.classList.add('d-none');
            btn.disabled = false;
        }
    }

    function showSuccess(title, message) {
        modalTitle.textContent = title;
        modalMsg.textContent = message;
        modal.show();
    }

    dashboardRedirect.addEventListener('click', function () {
        alert('Redirecting to BI Dashboard...');
    });
});

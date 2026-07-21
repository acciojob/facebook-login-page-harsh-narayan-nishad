//your JS code here. If required.
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');
  const createAccountBtn = document.getElementById('createAccountBtn');

  function clearErrors() {
    usernameError.textContent = '';
    passwordError.textContent = '';
    usernameInput.style.borderColor = '#dddfe2';
    passwordInput.style.borderColor = '#dddfe2';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    let hasError = false;

    if (usernameInput.value.trim() === '') {
      usernameError.textContent = 'You must provide an email address or phone number.';
      usernameInput.style.borderColor = '#dc3545';
      hasError = true;
    }

    if (passwordInput.value.trim() === '') {
      passwordError.textContent = 'You must provide a password.';
      passwordInput.style.borderColor = '#dc3545';
      hasError = true;
    }

    if (hasError) {
      return;
    }

    // Placeholder for real authentication logic.
    // Replace with an actual API call to your backend.
    console.log('Logging in with:', {
      username: usernameInput.value.trim(),
      password: passwordInput.value
    });

    alert('Login submitted! (Hook this up to your backend API.)');
  });

  // Clear individual field error as the user types
  usernameInput.addEventListener('input', function () {
    if (usernameInput.value.trim() !== '') {
      usernameError.textContent = '';
      usernameInput.style.borderColor = '#dddfe2';
    }
  });

  passwordInput.addEventListener('input', function () {
    if (passwordInput.value.trim() !== '') {
      passwordError.textContent = '';
      passwordInput.style.borderColor = '#dddfe2';
    }
  });

  // Redirect to registration page
  createAccountBtn.addEventListener('click', function (e) {
    e.preventDefault();
    // Replace '/register' with your actual sign-up route
    window.location.href = 'register.html';
  });
});
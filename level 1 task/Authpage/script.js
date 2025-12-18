document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('auth-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMessageDiv = document.getElementById('error-message');

    loginForm.addEventListener('submit', (event) => {
        // Prevent the form from submitting the default way
        event.preventDefault();
        
        // Clear any previous error messages
        hideError();

        // Get user input and trim whitespace
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // --- Validation ---

        // 1. Check if fields are empty
        if (email === '' || password === '') {
            showError('Please fill in both email and password.');
            return;
        }

        // 2. Validate email format (basic check)
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address.');
            return;
        }

        // 3. Validate password length
        if (password.length < 6) {
            showError('Password must be at least 6 characters long.');
            return;
        }

        // --- Mock Authentication ---
        // In a real application, you would send this data to a server.
        // Here, we'll just simulate a successful and failed login.

        console.log('Attempting login with:', { email, password });

        if (email === 'user@example.com' && password === 'password123') {
            // Simulate successful login
            alert('Login successful! Redirecting...');
            // Redirect to a dashboard or home page
            // window.location.href = '/dashboard.html';
        } else {
            // Simulate failed login
            showError('Invalid email or password. Please try again.');
        }
    });
    
    // Clear error message when user starts typing
    emailInput.addEventListener('input', hideError);
    passwordInput.addEventListener('input', hideError);

    /**
     * Displays an error message in the UI.
     * @param {string} message The error message to display.
     */
    function showError(message) {
        errorMessageDiv.textContent = message;
        errorMessageDiv.style.display = 'block';
    }

    /**
     * Hides the error message from the UI.
     */
    function hideError() {
        errorMessageDiv.textContent = '';
        errorMessageDiv.style.display = 'none';
    }

    /**
     * A simple email validation function.
     * @param {string} email The email to validate.
     * @returns {boolean} True if the email format is valid, false otherwise.
     */
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});

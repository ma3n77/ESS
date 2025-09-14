// signin.js

document.addEventListener('DOMContentLoaded', () => {
    const signinForm = document.querySelector('.signin-form');

    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signin-email').value;
            const password = document.getElementById('signin-password').value;

            // Mock authentication: In a real app, this would involve server-side validation
            if (email === 'test@example.com' && password === 'password') {
                alert('Sign in successful!');
                // Redirect to a dashboard or exclusive content page
                window.location.href = 'index.html#exclusive-content'; // Redirect to exclusive content on index.html
            } else {
                alert('Invalid email or password.');
            }
            signinForm.reset();
        });
    }
});

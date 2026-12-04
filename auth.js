
// Check whether a user is logged in
var loginLink = document.getElementById('loginLink');

if (loginLink) {
    fetch('whoami')
        .then(function(response) {
            if (!response.ok) {
                throw new Error('Servlet not available');
            }

            var type = response.headers.get('content-type') || '';

            if (!type.includes('text/plain')) {
                throw new Error('Invalid response');
            }

            return response.text();
        })
        .then(function(name) {
            name = name.trim();

            if (name !== '' && !name.includes('<')) {
                loginLink.textContent = 'Logout (' + name + ')';
                loginLink.href = 'logout';
            }
        })
        .catch(function() {
            // Keep Login link if backend is unavailable
            loginLink.textContent = 'Login';
            loginLink.href = 'login';
        });
}

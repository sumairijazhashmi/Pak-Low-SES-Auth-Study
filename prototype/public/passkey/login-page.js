// Tailwind-styled login page logic using existing backend endpoints
(function () {
  const emailEl = document.getElementById('email');
  const form = document.getElementById('loginForm');
  const messageEl = document.getElementById('loginMessage');

  function showMessage(text, type = 'error') {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.classList.remove('text-red-600', 'text-green-600');
    messageEl.classList.add(type === 'success' ? 'text-green-600' : 'text-red-600');
  }

  function clearMessage() {
    if (!messageEl) return;
    messageEl.textContent = '';
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|net|org|edu|co|io|gov|pk)$/i;
    return emailRegex.test(email);
  }

  async function postJSON(url, data) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HTTP ${res.status}: ${text}`);
    }
    return res.json();
  }

  emailEl?.addEventListener('input', (event) => {
    clearMessage();
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = (emailEl?.value || '').trim();
    if (!username) {
      showMessage('Please enter your email address.');
      return;
    }
    if (!isValidEmail(username)) {
      showMessage('Enter a valid email (e.g., name@example.com).');
      return;
    }
    clearMessage();

    try {
      const options = await postJSON('/webauthn/generate-authentication-options', { username });
      const assertionResponse = await SimpleWebAuthnBrowser.startAuthentication(options);

      const verification = await postJSON('/webauthn/verify-authentication', {
        username,
        assertionResponse,
      });

      if (verification?.verified) {
        localStorage.setItem('demo.username', username);
        window.location.href = '/passkey/success.html';
      } else {
        showMessage('Login failed. Please try again.');
      }
    } catch (err) {
      const errorMessage = err?.message || String(err);

      // Show a user-friendly error if this email has no registered passkey
      if (errorMessage.includes('User not found or no credentials registered')) {
        showMessage('No account found with this email. Please create an account first.');
        return;
      }
      showMessage(`Authentication error: ${errorMessage}`);
    }
  });
})();



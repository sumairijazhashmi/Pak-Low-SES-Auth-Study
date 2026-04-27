// Tailwind-styled register page logic using existing backend endpoints
(function () {
  const emailEl = document.getElementById('email');
  const form = document.getElementById('registerForm');
  const messageEl = document.getElementById('registerMessage');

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
    const emailRegex = /^[a-z0-9](\.?[a-z0-9]){3,}@[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|net|org|edu|co|io|gov|pk)$/i;
    return emailRegex.test(email);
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
      const options = await postJSON('/webauthn/generate-registration-options', { username });
      const attestationResponse = await SimpleWebAuthnBrowser.startRegistration(options);

      const verification = await postJSON('/webauthn/verify-registration', {
        username,
        attestationResponse,
      });

      if (verification?.verified) {
        localStorage.setItem('demo.username', username);

        // Redirect to sign-in so user can authenticate next
        window.location.replace('/passkey/login.html');
      } else {
        showMessage('Registration failed. Please try again.');
      }
    } catch (err) {
      showMessage(`Registration error: ${err?.message || err}`);
    }
  });
})();


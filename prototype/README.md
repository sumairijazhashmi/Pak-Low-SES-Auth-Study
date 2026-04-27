# Passkey + Password Authentication

## Overview
This project is a side-by-side demonstration of two authentication methods served by a single Node.js + Express backend. Please note that this is just a proof of concept implementation for a user study and should not be used in production environments:

- **Passkeys (WebAuthn)** powered by `@simplewebauthn/server`
- **Passwords** implemented entirely in the browser with `zxcvbn`-based strength checks

## Technologies
- **Backend:** Node.js, Express 4, Helmet, NanoID, Crypto, `@simplewebauthn/server`
- **Frontend:** Plain JavaScript, Tailwind CSS via CDN, `@simplewebauthn/browser`, Font Awesome, `zxcvbn`

## Installation & Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open:
   - `http://localhost:3000/` (redirects to `/auth-choice.html`)
   - Choose **Continue with Password** or **Continue with Passkey**

The server listens on **port 3000**. Static files are served from `/public`, and API endpoints are under `/webauthn/*`.

## Running with Docker
1. Build:
   ```bash
   docker-compose build
   ```
2. Start:
   ```bash
   docker-compose up
   ```
3. Visit:
   ```bash
   http://localhost:3000
   ```
4. Stop:
   ```bash
   docker-compose down
   ```

# Frontend (Vanilla JS)

Place this folder next to your backend or serve statically. The frontend expects backend endpoints at the same origin (relative paths). If your backend runs on a different origin (e.g. http://localhost:5000), set `window.API_BASE = 'http://localhost:5000'` in a small script tag in each HTML page or configure a reverse proxy.

Authentication uses cookies — make sure your backend sets the cookie with `httpOnly` and `sameSite` configured and CORS `credentials` allowed.

# login-system

Description
-----------
A login and registration system built with HTML, CSS, and JavaScript. The project includes form validation, LocalStorage-based user management, dynamic welcome messages, session handling, and an interactive user interface.

Demo
----
- Open `index.html` in your browser (double-click or drag into the browser).
- Register a new user and then log in.
- The system stores users in LocalStorage and preserves the "session" until you log out or clear the browser data.

Features
--------
- User registration with basic validation (email, password).
- Login with credential checking against LocalStorage.
- Dynamic welcome message for authenticated users.
- Simple session handling (persistence via LocalStorage).
- Responsive-ish UI with CSS.
- Client-side validation for improved UX (not a replacement for server validation).

Project structure
-----------------
- index.html        — Main page with login/registration forms.
- dashboard.html    — Example protected page showing the welcome message.
- css/
  - styles.css      — Project styles.
- js/
  - auth.js         — Registration, login, and LocalStorage logic.
  - ui.js           — UI helpers (show messages, toggles).
- assets/           — (optional) images and other resources.
- README.md         — This file.

Installation & usage
--------------------
1. Clone or download the repository.
2. Open `index.html` in a modern browser.
3. Use the "Register" form to create a user.
4. Log in using the registered email/username and password.
5. To sign out, use the "Log out" button on `dashboard.html`.

How it works (technical summary)
-------------------------------
- On registration, the form validates inputs and saves a user object to LocalStorage (e.g., the `users` key containing an array of users).
- On login, the script compares the entered credentials with stored users.
- Successful authentication sets a session flag (for example, `currentUser`) in LocalStorage and redirects to `dashboard.html`.
- `dashboard.html` reads `currentUser` from LocalStorage to display the welcome message.
- Logging out removes `currentUser` from LocalStorage and redirects back to `index.html`.

Security notes (important)
--------------------------
- LocalStorage is not secure for storing plaintext passwords or sensitive data.
- This project is educational and suitable as a prototype only.
- For production use, add:
  - A backend with secure authentication (hashed passwords using bcrypt/argon2).
  - Server-managed sessions or secure, HttpOnly cookies.
  - Server-side validation and sanitization to prevent injection and XSS.
  - HTTPS enforced.

Suggested improvements
----------------------
- Move authentication to a backend API and store hashed passwords.
- Add password recovery via email (requires backend).
- Replace LocalStorage with a proper user management API.
- Add unit/integration tests for auth logic.
- Improve accessibility (a11y) and visual polish/animations.

Contributing
------------
1. Fork the repository.
2. Create a branch: feature/your-change.
3. Make clear, focused commits.
4. Open a Pull Request describing your changes.

License
-------
This project can be used under the MIT License. Add a LICENSE file if you want to apply it officially.
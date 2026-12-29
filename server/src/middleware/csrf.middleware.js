import csrf from 'csurf';

// CSRF protection middleware - only applies when SameSite=None
// CSRF token is passed via header for state-changing requests
const csrfProtection = csrf({
  cookie: false,
  header: 'x-csrf-token'
});

// Generate CSRF token for authenticated users
const generateCSRFToken = (req, res) => {
  if (req.user) {
    res.json({ csrfToken: req.csrfToken() });
  } else {
    res.json({ csrfToken: '' });
  }
};

export { csrfProtection, generateCSRFToken };
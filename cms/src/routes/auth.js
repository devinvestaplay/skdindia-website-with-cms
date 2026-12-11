/**
 * Auth API: login / logout / me / change-password.
 * Session is a JWT in an httpOnly cookie (skd_cms_token); the API also
 * accepts Authorization: Bearer <token> for scripts.
 */
const express = require('express');
const { pool } = require('../db');
const { signToken, setAuthCookie, clearAuthCookie, requireAuth, hashPassword, checkPassword } = require('../auth');
const { passwordError, isEmail } = require('../validate');

const router = express.Router();

router.post('/api/auth/login', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';
    if (!isEmail(email) || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const [rows] = await pool.query('SELECT * FROM admins WHERE email = ?', [email]);
    const admin = rows[0];
    if (!admin || !(await checkPassword(password, admin.password_hash))) {
      return res.status(401).json({ error: 'Wrong email or password.' });
    }
    const token = signToken(admin);
    setAuthCookie(res, token);
    res.json({ admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role } });
  } catch (e) {
    next(e);
  }
});

router.post('/api/auth/logout', (req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get('/api/auth/me', requireAuth, async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, email, name, role FROM admins WHERE id = ?', [req.admin.id]);
    if (!rows.length) return res.status(401).json({ error: 'Admin not found.' });
    res.json({ admin: rows[0] });
  } catch (e) {
    next(e);
  }
});

router.post('/api/auth/change-password', requireAuth, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new passwords are required.' });
    }
    const err = passwordError(newPassword);
    if (err) return res.status(400).json({ error: err });
    const [rows] = await pool.query('SELECT password_hash FROM admins WHERE id = ?', [req.admin.id]);
    if (!rows.length) return res.status(401).json({ error: 'Admin not found.' });
    if (!(await checkPassword(currentPassword, rows[0].password_hash))) {
      return res.status(401).json({ error: 'Current password is wrong.' });
    }
    const hash = await hashPassword(newPassword);
    await pool.query('UPDATE admins SET password_hash = ? WHERE id = ?', [hash, req.admin.id]);
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

module.exports = router;

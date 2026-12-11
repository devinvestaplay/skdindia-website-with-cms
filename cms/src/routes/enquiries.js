const { Router } = require('express');
const { requireAuth } = require('../auth');
const { pool } = require('../db');

const router = Router();
const pageSize = 25;

router.post('/api/enquiries', async (req, res, next) => {
  const { submissionId, name, phone, kind, message = '' } = req.body || {};
  if (
    typeof submissionId !== 'string' ||
    !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(submissionId) ||
    typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 120 ||
    typeof phone !== 'string' || !/^[+\d][\d\s-]{7,14}$/.test(phone.trim()) ||
    phone.replace(/\D/g, '').length < 8 ||
    !['project', 'business'].includes(kind) ||
    typeof message !== 'string' || message.trim().length > 2000
  ) {
    return res.status(400).json({ error: 'Please check your enquiry details and try again.' });
  }

  try {
    await pool.execute(
      `INSERT INTO enquiries (submission_id, name, phone, kind, message)
       VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE submission_id = submission_id`,
      [submissionId, name.trim(), phone.trim(), kind, message.trim()],
    );
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.get('/api/admin/enquiries', requireAuth, async (req, res, next) => {
  const before = req.query.before === undefined ? 4294967296 : Number(req.query.before);
  if (!Number.isSafeInteger(before) || before < 1 || before > 4294967296) {
    return res.status(400).json({ error: 'Invalid enquiry cursor.' });
  }

  try {
    const [rows] = await pool.execute(
      `SELECT id, name, phone, kind, message, created_at AS createdAt
       FROM enquiries WHERE id < ? ORDER BY id DESC LIMIT ${pageSize + 1}`,
      [before],
    );
    const enquiries = rows.slice(0, pageSize);
    res.set('Cache-Control', 'private, no-store').json({
      enquiries,
      nextBefore: rows.length > pageSize ? enquiries[pageSize - 1].id : null,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

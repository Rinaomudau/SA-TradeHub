const router = require('express').Router();
const { getDb } = require('../db/database');
const auth = require('../middleware/auth');

// GET /api/users/:id — public seller profile (phone only for signed-in users)
router.get('/:id', auth.optional, (req, res) => {
  try {
    const db = getDb();
    const u = db.prepare(`SELECT id, name, phone, section, province, avatar_initials, is_verified, verification_anchors,
        rating, total_sales, is_runner, created_at FROM users WHERE id = ?`).get(req.params.id);
    if (!u) return res.status(404).json({ error: 'Seller not found' });
    if (!req.user) delete u.phone;

    const listings = db.prepare(`SELECT id, seller_id, title, price, category, condition, section, province, emoji, image_url,
        is_flash_sale, flash_ends_at, created_at
        FROM listings WHERE seller_id = ? AND status = 'active' ORDER BY created_at DESC`).all(u.id)
      .map(l => ({ ...l, seller_name: u.name, is_verified: u.is_verified }));

    const reviews = db.prepare(`SELECT r.id, r.rating, r.comment, r.created_at, v.name AS reviewer_name
        FROM reviews r JOIN users v ON v.id = r.reviewer_id
        WHERE r.reviewee_id = ? ORDER BY r.created_at DESC LIMIT 30`).all(u.id);

    res.json({ user: u, listings, reviews });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;

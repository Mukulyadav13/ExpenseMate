const express = require('express');
const { run, get, all } = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const { category, month } = req.query;
    let sql = 'SELECT * FROM expenses WHERE user_id = ?';
    const params = [req.user.id];

    if (category && category !== 'All') {
      sql += ' AND category = ?';
      params.push(category);
    }
    if (month) {
      sql += ' AND strftime("%Y-%m", expense_date) = ?';
      params.push(month);
    }
    sql += ' ORDER BY expense_date DESC, id DESC';

    const rows = await all(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, amount, category, expense_date, notes } = req.body;
    if (!title || amount == null || Number(amount) <= 0 || !category || !expense_date) {
      return res.status(400).json({ error: 'Title, positive amount, category, and date are required' });
    }
    const result = await run(
      'INSERT INTO expenses (user_id, title, amount, category, expense_date, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, title.trim(), Number(amount), category.trim(), expense_date, (notes || '').trim()]
    );
    const created = await get('SELECT * FROM expenses WHERE id = ?', [result.id]);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const existing = await get('SELECT * FROM expenses WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (!existing) return res.status(404).json({ error: 'Expense not found' });

    const { title, amount, category, expense_date, notes } = req.body;
    await run(
      'UPDATE expenses SET title = ?, amount = ?, category = ?, expense_date = ?, notes = ? WHERE id = ? AND user_id = ?',
      [
        (title ?? existing.title).trim(),
        amount != null ? Number(amount) : existing.amount,
        (category ?? existing.category).trim(),
        expense_date ?? existing.expense_date,
        (notes ?? existing.notes).trim(),
        req.params.id,
        req.user.id
      ]
    );
    const updated = await get('SELECT * FROM expenses WHERE id = ?', [req.params.id]);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await run('DELETE FROM expenses WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

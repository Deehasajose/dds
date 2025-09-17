const express = require('express');
const router = express.Router();
const db = require('../db');

// list deliveries
router.get('/deliveries', async (req, res) => {
  try {
    const rows = await db('deliveries').orderBy('date', 'desc');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'db_error' });
  }
});

// create order (maps to deliveries table)
router.post('/orders', async (req, res) => {
  try {
    const { department, liters, priority, date } = req.body;
    if (!department || !liters || !priority || !date) {
      return res.status(400).json({ error: 'missing_fields' });
    }
    const [id] = await db('deliveries').insert({
      status: 'pending',
      department,
      liters,
      priority,
      date
    });
    const newRow = await db('deliveries').where({ id }).first();
    res.status(201).json(newRow);
  } catch (err) {
    res.status(500).json({ error: 'db_error' });
  }
});

// update status
router.put('/deliveries/:id/status', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    if (!['pending','in_transit','delivered'].includes(status)) {
      return res.status(400).json({ error: 'invalid_status' });
    }
    const updated = await db('deliveries').where({ id }).update({ status, updated_at: db.fn.now() });
    if (!updated) return res.status(404).json({ error: 'not_found' });
    const row = await db('deliveries').where({ id }).first();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: 'db_error' });
  }
});

// stats
router.get('/stats', async (req, res) => {
  try {
    const total = await db('deliveries').count('* as cnt').first();
    const pending = await db('deliveries').where({ status:'pending' }).count('* as cnt').first();
    const in_transit = await db('deliveries').where({ status:'in_transit' }).count('* as cnt').first();
    const delivered = await db('deliveries').where({ status:'delivered' }).count('* as cnt').first();
    res.json({
      total: total.cnt,
      pending: pending.cnt,
      in_transit: in_transit.cnt,
      delivered: delivered.cnt
    });
  } catch (err) {
    res.status(500).json({ error: 'db_error' });
  }
});

module.exports = router;

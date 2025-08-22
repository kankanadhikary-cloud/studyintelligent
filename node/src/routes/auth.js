import { Router } from 'express';
import { query } from '../db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = Router();

router.post('/register', async (req, res) => {
	const { email, password } = req.body || {};
	if (!email || !password || password.length < 6) {
		return res.status(400).json({ error: 'Invalid payload' });
	}
	try {
		const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
		if (existing.length) return res.status(409).json({ error: 'Email exists' });
		const hash = await bcrypt.hash(password, 10);
		const result = await query('INSERT INTO users (email, password_hash) VALUES (?, ?)', [email, hash]);
		const id = result.insertId;
		const token = jwt.sign({ id, email }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
		res.json({ token });
	} catch (e) {
		res.status(500).json({ error: 'Server error' });
	}
});

router.post('/login', async (req, res) => {
	const { email, password } = req.body || {};
	if (!email || !password) return res.status(400).json({ error: 'Invalid payload' });
	try {
		const users = await query('SELECT id, password_hash FROM users WHERE email = ?', [email]);
		if (!users.length) return res.status(401).json({ error: 'Invalid credentials' });
		const user = users[0];
		const ok = await bcrypt.compare(password, user.password_hash);
		if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
		const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
		res.json({ token });
	} catch (e) {
		res.status(500).json({ error: 'Server error' });
	}
});

export default router;
import { Router } from 'express';
import { query } from '../db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.get('/daily', async (req, res) => {
	try {
		const rows = await query('SELECT id, question_text AS questionText, option_a AS optionA, option_b AS optionB, option_c AS optionC, option_d AS optionD FROM questions WHERE available_date = CURRENT_DATE LIMIT 1');
		if (!rows.length) {
			// fallback to most recent
			const latest = await query('SELECT id, question_text AS questionText, option_a AS optionA, option_b AS optionB, option_c AS optionC, option_d AS optionD FROM questions ORDER BY available_date DESC LIMIT 1');
			if (!latest.length) return res.status(404).json({ error: 'No questions' });
			return res.json(latest[0]);
		}
		res.json(rows[0]);
	} catch (e) {
		res.status(500).json({ error: 'Server error' });
	}
});

router.post('/answer', authRequired, async (req, res) => {
	const { questionId, selectedOption } = req.body || {};
	if (!questionId || !selectedOption) return res.status(400).json({ error: 'Invalid payload' });
	try {
		const rows = await query('SELECT correct_option FROM questions WHERE id = ?', [questionId]);
		if (!rows.length) return res.status(404).json({ error: 'Question not found' });
		const isCorrect = rows[0].correct_option === selectedOption;
		await query('INSERT INTO user_answers (user_id, question_id, selected_option, is_correct) VALUES (?, ?, ?, ?)', [req.user.id, questionId, selectedOption, isCorrect ? 1 : 0]);

		// compute streak: consecutive days including today with at least one correct answer
		const corrects = await query(
			"SELECT DATE(answered_at) AS d, COUNT(*) AS cnt FROM user_answers WHERE user_id = ? AND is_correct = 1 GROUP BY DATE(answered_at) ORDER BY d DESC",
			[req.user.id]
		);
		let streak = 0;
		let cursor = new Date();
		cursor.setHours(0,0,0,0);
		const byDate = new Map(corrects.map(r => [r.d.toISOString().slice(0,10), r.cnt]));
		while (true) {
			const key = cursor.toISOString().slice(0,10);
			if (byDate.has(key)) {
				streak++;
				cursor.setDate(cursor.getDate() - 1);
			} else {
				break;
			}
		}

		res.json({ isCorrect, streakDays: streak });
	} catch (e) {
		res.status(500).json({ error: 'Server error' });
	}
});

export default router;
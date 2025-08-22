import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.js';
import quizRouter from './routes/quiz.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
	res.json({ ok: true });
});

app.use('/api/auth', authRouter);
app.use('/api/quiz', quizRouter);

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
	console.log(`API listening on :${port}`);
});
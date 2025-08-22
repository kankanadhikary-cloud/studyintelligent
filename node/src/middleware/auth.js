import jwt from 'jsonwebtoken';

export function authRequired(req, res, next) {
	const auth = req.headers.authorization || '';
	if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
	const token = auth.slice(7);
	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
		req.user = { id: payload.id, email: payload.email };
		return next();
	} catch (e) {
		return res.status(401).json({ error: 'Invalid token' });
	}
}
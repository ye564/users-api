import BlacklistedToken from '../models/BlacklistedToken.js';
import { verifyToken } from '../utils/jwt.js';

export async function requireAuth(req, res, next) {
  try {
    const headerToken = req.headers['x-token'] || req.headers['X-Token'];
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    let token = null;

    if (headerToken) token = headerToken;
    else if (authHeader && authHeader.startsWith('Bearer ')) token = authHeader.slice(7);

    if (!token) return res.status(401).json({ message: 'Required token (x-token)' });

    const black = await BlacklistedToken.findOne({ token }).lean();
    if (black) return res.status(401).json({ message: 'Invalid token (logout performed)' });

    const decoded = verifyToken(token);
    req.auth = { uid: decoded.uid, token, iat: decoded.iat, exp: decoded.exp };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token', error: err?.message });
  }
}

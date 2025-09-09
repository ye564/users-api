import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import BlacklistedToken from '../models/BlacklistedToken.js';
import { signToken } from '../utils/jwt.js';
import { validateRegisterBody, validateLoginBody } from '../middleware/validate.js';

export async function register(req, res) {
  const { ok, errors, data } = validateRegisterBody(req.body);
  if (!ok) return res.status(400).json({ message: 'Validation failed', errors });

  const { name, firstName, secondName, phone, email, userName, password } = data;

  const exists = await User.findOne({ $or: [
    { userName }, { phone }, ...(email ? [{ email }] : []) 
  ] });
  if (exists) {
    let conflict = 'userName';
    if (exists.phone === phone) conflict = 'phone';
    else if (email && exists.email === email) conflict = 'email';
    return res.status(409).json({ message: `A userName with that name already exists. ${conflict}` });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    name, firstName, secondName, phone, email, userName, passwordHash
  });

  return res.status(201).json({ user });
}

export async function login(req, res) {
  const { ok, errors, data } = validateLoginBody(req.body);
  if (!ok) return res.status(400).json({ message: 'Validation failed', errors });

  const { userName, phone, password } = data;

  const user = await User.findOne(userName ? { userName } : { phone });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken({ uid: user._id.toString() });
  return res.json({ user: user.toJSON(), token });
}

export async function logout(req, res) {
  const { token, exp } = req.auth;
  const expiresAt = new Date(exp * 1000);
  try {
    await BlacklistedToken.create({ token, expiresAt });
  } catch (e) {
  }
  return res.status(204).send();
}

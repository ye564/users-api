import User from '../models/User.js';


export async function listUsers(_req, res) {
  const users = await User.find(
    {}, 
    '-passwordHash -__v').sort(
      { createdAt: -1 }
    );
  return res.json({ total: users.length, users });
}

/* eslint-env node */
/* global process */
import express from 'express';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

if (!ADMIN_PASSWORD_HASH) {
  console.warn('ADMIN_PASSWORD_HASH is not set.');
}

app.post('/api/admin/login', async (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ message: 'Password required' });
  }
  if (!ADMIN_PASSWORD_HASH) {
    return res.status(500).json({ message: 'Server misconfigured' });
  }
  try {
    const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
    if (isMatch) {
      return res.json({ success: true });
    }
    return res.status(401).json({ success: false, message: 'Invalid password' });
  } catch {
    return res.status(500).json({ message: 'Error verifying password' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

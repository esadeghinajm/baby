import { Router, Request, Response } from 'express';
import { sendOtp } from '../services/sms';
import { v4 as uuid } from 'uuid';

const router = Router();
const otpStore = new Map<string, { code: string; expires: number }>();

router.post('/send-otp', (req: Request, res: Response) => {
  const { phone } = req.body;
  if (!phone || phone.length < 10) {
    return res.status(400).json({ error: 'Invalid phone number' });
  }
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(phone, { code, expires: Date.now() + 5 * 60 * 1000 });
  // In production, actually send SMS
  // sendOtp(phone, code);
  console.log(`OTP for ${phone}: ${code}`);
  res.json({ message: 'OTP sent', code: process.env.NODE_ENV === 'development' ? code : undefined });
});

router.post('/verify-otp', (req: Request, res: Response) => {
  const { phone, code } = req.body;
  const stored = otpStore.get(phone);
  if (!stored) return res.status(400).json({ error: 'No OTP sent to this number' });
  if (Date.now() > stored.expires) {
    otpStore.delete(phone);
    return res.status(400).json({ error: 'OTP expired' });
  }
  if (stored.code !== code) return res.status(400).json({ error: 'Invalid code' });
  otpStore.delete(phone);
  const token = uuid();
  res.json({ message: 'Verified', token, userId: `user-${uuid().slice(0, 8)}` });
});

export default router;

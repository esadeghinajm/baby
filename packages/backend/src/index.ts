import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { productRoutes, categoryRoutes, orderRoutes, discountRoutes, authRoutes } from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/discounts', discountRoutes);
app.use('/api/auth', authRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[baba & babe API] Server running on http://localhost:${PORT}`);
  console.log(`[baba & babe API] Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;

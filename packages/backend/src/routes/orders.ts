import { Router, Request, Response } from 'express';
import { createOrder, getOrders, getOrder, updateOrderStatus } from '../services/order';
import type { CreateOrderInput } from '../types';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json({ orders: getOrders() });
});

router.get('/:id', (req: Request, res: Response) => {
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

router.post('/', (req: Request, res: Response) => {
  try {
    const input: CreateOrderInput = req.body;
    if (!input.items?.length || !input.shippingAddress) {
      return res.status(400).json({ error: 'Missing required fields: items, shippingAddress' });
    }
    const order = createOrder(input);
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

router.patch('/:id/status', (req: Request, res: Response) => {
  const { status, trackingCode } = req.body;
  const order = updateOrderStatus(req.params.id, status, trackingCode);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

export default router;

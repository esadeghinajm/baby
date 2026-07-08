import { Router, Request, Response } from 'express';
import type { Discount } from '../types';
import { v4 as uuid } from 'uuid';

const discounts: Discount[] = [
  { id: 'disc-1', name: 'Welcome 10% Off', scope: 'global', type: 'percentage', value: 10, permanent: true, priority: 1, active: true },
  { id: 'disc-2', name: 'Wooden Toys Sale', scope: 'category', type: 'percentage', value: 15, categoryId: 'cat-2', permanent: false, startDate: '2026-06-01', endDate: '2026-08-31', priority: 2, active: true },
  { id: 'disc-3', name: 'Swaddle Bundle', scope: 'product', type: 'fixed', value: 100000, productId: 'prod-1', permanent: true, priority: 3, active: true },
];

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json({ discounts });
});

router.post('/', (req: Request, res: Response) => {
  const discount: Discount = { id: `disc-${uuid().slice(0, 8)}`, ...req.body };
  discounts.push(discount);
  res.status(201).json(discount);
});

router.patch('/:id', (req: Request, res: Response) => {
  const idx = discounts.findIndex((d) => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Discount not found' });
  discounts[idx] = { ...discounts[idx], ...req.body };
  res.json(discounts[idx]);
});

router.delete('/:id', (req: Request, res: Response) => {
  const idx = discounts.findIndex((d) => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Discount not found' });
  discounts.splice(idx, 1);
  res.status(204).send();
});

export default router;

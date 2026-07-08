import { Router, Request, Response } from 'express';
import { categories } from '../data';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json({ categories });
});

router.get('/:id', (req: Request, res: Response) => {
  const cat = categories.find((c) => c.id === req.params.id);
  if (!cat) return res.status(404).json({ error: 'Category not found' });
  res.json(cat);
});

export default router;

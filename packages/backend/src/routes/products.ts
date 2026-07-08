import { Router, Request, Response } from 'express';
import { products } from '../data';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  let result = [...products];
  const { category, ageStage, milestone, search, sort } = req.query;

  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter((p) =>
      p.name.toLowerCase().includes(q) || p.nameFa.includes(q)
    );
  }
  if (category) {
    result = result.filter((p) => p.categoryId === category);
  }
  if (ageStage) {
    result = result.filter((p) => p.ageStages.includes(ageStage as any));
  }
  if (milestone) {
    result = result.filter((p) => p.sensoryMilestones.includes(milestone as any));
  }
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  else result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json({ products: result, total: result.length });
});

router.get('/:id', (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

export default router;

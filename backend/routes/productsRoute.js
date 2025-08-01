import express from 'express';
import products from '../data/products.json' with { type: "json" };
const router = express.Router();

router.get('/',  (req, res) => {
  res.json(products);
});

router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  product ? res.json(product) : res.status(404).send({ message: 'Product not found' });
});

export default router;

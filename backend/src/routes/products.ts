import { Router, type Request, type Response } from 'express';
import { getDb } from '../db.js';

const router = Router();

// GET all products with optional category filter
router.get('/', (req: Request, res: Response) => {
    const { category } = req.query;
    const db = getDb();

    let products = db.data.products;

    if (category && typeof category === 'string') {
        products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    res.status(200).json(products);
});

// GET single product by id
router.get('/:id', (req: Request, res: Response): void => {
    const { id } = req.params;
    const db = getDb();

    const product = db.data.products.find(p => p.id === id);

    if (!product) {
        res.status(404).json({ message: 'Product not found' });
        return;
    }

    res.status(200).json(product);
});

export default router;

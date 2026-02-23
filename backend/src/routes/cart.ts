import { Router, type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { getDb } from '../db.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

// Middleware to protect cart routes
const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Not authorized' });
        return;
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
        // Attach user ID to request
        (req as any).userId = decoded.id;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Not authorized' });
    }
};

router.use(authMiddleware);

// Helper to calculate cart total
const calculateTotal = (items: { productId: string; quantity: number }[], products: any[]) => {
    return items.reduce((total, item) => {
        const product = products.find((p: any) => p.id === item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
};

const populateItems = (items: { productId: string; quantity: number }[], products: any[]) => {
    return items.map(item => {
        const product = products.find((p: any) => p.id === item.productId);
        return { ...item, product };
    });
};

// GET current user's cart
router.get('/', async (req: Request, res: Response): Promise<void> => {
    const userId = (req as any).userId;
    const db = getDb();

    // Ensure carts exist
    db.data.carts = db.data.carts || [];

    let cart = db.data.carts.find((c: any) => c.userId === userId);

    if (!cart) {
        cart = { userId, items: [] };
        db.data.carts.push(cart);
        await db.write();
    }

    const total = calculateTotal(cart.items, db.data.products);
    res.status(200).json({ items: populateItems(cart.items, db.data.products), total });
});

// POST add or update item in cart
router.post('/', async (req: Request, res: Response): Promise<void> => {
    const userId = (req as any).userId;
    const { productId, quantity } = req.body;

    const db = getDb();
    db.data.carts = db.data.carts || [];

    let cart = db.data.carts.find((c: any) => c.userId === userId);

    if (!cart) {
        cart = { userId, items: [] };
        db.data.carts.push(cart);
    }

    const existingItem = cart.items.find((item: any) => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.items.push({ productId, quantity });
    }

    await db.write();

    const total = calculateTotal(cart.items, db.data.products);
    res.status(200).json({ items: populateItems(cart.items, db.data.products), total });
});

// DELETE remove item from cart
router.delete('/:productId', async (req: Request, res: Response): Promise<void> => {
    const userId = (req as any).userId;
    const { productId } = req.params;

    const db = getDb();
    db.data.carts = db.data.carts || [];

    const cart = db.data.carts.find((c: any) => c.userId === userId);
    if (cart) {
        cart.items = cart.items.filter((item: any) => item.productId !== productId);
        await db.write();
    }

    const total = cart ? calculateTotal(cart.items, db.data.products) : 0;
    res.status(200).json({ items: cart ? populateItems(cart.items, db.data.products) : [], total });
});

export default router;

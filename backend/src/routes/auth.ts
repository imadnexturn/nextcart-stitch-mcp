import { Router, type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDb } from '../db.js';
import { nanoid } from 'nanoid';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

// Registration
router.post('/register', async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = req.body;
        const db = getDb();

        const existingUser = db.data.users.find(u => u.email === email);
        if (existingUser) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            id: nanoid(),
            name,
            email,
            password: hashedPassword
        };

        db.data.users.push(newUser);
        await db.write();

        const token = jwt.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: '1d' });

        const { password: _, ...userWithoutPassword } = newUser;

        res.status(201).json({ token, user: userWithoutPassword });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login
router.post('/login', async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        const db = getDb();

        const user = db.data.users.find(u => u.email === email);
        if (!user || user.password === undefined) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1d' });

        const { password: _, ...userWithoutPassword } = user;

        res.status(200).json({ token, user: userWithoutPassword });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get Current User
router.get('/me', async (req: Request, res: Response): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        const decoded = jwt.verify(token, JWT_SECRET) as { id: string };

        const db = getDb();
        const user = db.data.users.find(u => u.id === decoded.id);

        if (!user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        const { password: _, ...userWithoutPassword } = user;
        res.status(200).json(userWithoutPassword);
    } catch (error) {
        res.status(401).json({ message: 'Not authorized' });
    }
});

export default router;

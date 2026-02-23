import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { initDb, getDb } from '../db.js';

describe('Cart API', () => {
    let token: string;

    beforeAll(async () => {
        await initDb();

        // Create a specific user for cart tests and get a token
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Cart Tester',
                email: 'cart@example.com',
                password: 'password123',
            });

        token = res.body.token;

        // Seed some products so we can add them to the cart
        const db = getDb();
        if (!db.data.products.find(p => p.id === 'p1')) {
            db.data.products.push({
                id: 'p1',
                name: 'Smartphone Pro',
                description: 'Latest high-end smartphone',
                price: 999.99,
                category: 'electronics',
                imageUrl: 'test'
            });
            await db.write();
        }
    });

    describe('GET /api/cart', () => {
        it('should return 401 if not authenticated', async () => {
            const res = await request(app).get('/api/cart');
            expect(res.status).toBe(401);
        });

        it('should return an empty cart for a new user', async () => {
            const res = await request(app)
                .get('/api/cart')
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('items');
            expect(Array.isArray(res.body.items)).toBe(true);
            expect(res.body.items.length).toBe(0);
            expect(res.body.total).toBe(0);
        });
    });

    describe('POST /api/cart', () => {
        it('should add an item to the cart', async () => {
            const res = await request(app)
                .post('/api/cart')
                .set('Authorization', `Bearer ${token}`)
                .send({ productId: 'p1', quantity: 2 });

            expect(res.status).toBe(200);
            expect(res.body.items.length).toBe(1);
            expect(res.body.items[0].productId).toBe('p1');
            expect(res.body.items[0].quantity).toBe(2);
            expect(res.body.total).toBeCloseTo(1999.98);
        });

        it('should update quantity if item already exists', async () => {
            // Adding it again should set quantity to (previous + new) or update it depending on logic
            // Assuming our logic is to *add* to existing quantity:
            const res = await request(app)
                .post('/api/cart')
                .set('Authorization', `Bearer ${token}`)
                .send({ productId: 'p1', quantity: 1 });

            expect(res.status).toBe(200);
            expect(res.body.items.length).toBe(1);
            expect(res.body.items[0].quantity).toBe(3);
        });
    });

    describe('DELETE /api/cart/:productId', () => {
        it('should remove an item from the cart', async () => {
            const res = await request(app)
                .delete('/api/cart/p1')
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(res.body.items.length).toBe(0);
            expect(res.body.total).toBe(0);
        });
    });
});

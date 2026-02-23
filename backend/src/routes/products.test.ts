import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { initDb, getDb } from '../db.js';

describe('Product API', () => {
    beforeAll(async () => {
        await initDb();

        // Seed some products internally for testing
        const db = getDb();
        db.data.products = [
            {
                id: 'p1',
                name: 'Smartphone Pro',
                description: 'Latest high-end smartphone',
                price: 999.99,
                category: 'electronics',
                imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
            },
            {
                id: 'p2',
                name: 'Wireless Headphones',
                description: 'Noise cancelling overhead headphones',
                price: 199.99,
                category: 'electronics',
                imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
            },
            {
                id: 'p3',
                name: 'Cotton T-Shirt',
                description: 'Comfortable everyday wear',
                price: 19.99,
                category: 'clothing',
                imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'
            }
        ];
        await db.write();
    });

    describe('GET /api/products', () => {
        it('should return all products when no category filters are applied', async () => {
            const res = await request(app).get('/api/products');

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body.length).toBe(3);
        });

        it('should filter products by category', async () => {
            const res = await request(app).get('/api/products?category=electronics');

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body.length).toBe(2);
            expect(res.body[0].category).toBe('electronics');
            expect(res.body[1].category).toBe('electronics');
        });

        it('should return 404 for an unknown product id', async () => {
            const res = await request(app).get('/api/products/unknown123');
            expect(res.status).toBe(404);
            expect(res.body).toHaveProperty('message', 'Product not found');
        });

        it('should return a specific product by ID', async () => {
            const res = await request(app).get('/api/products/p1');
            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('id', 'p1');
            expect(res.body.name).toBe('Smartphone Pro');
        });
    });
});

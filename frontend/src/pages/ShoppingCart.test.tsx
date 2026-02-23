import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ShoppingCart from './ShoppingCart';

describe('Shopping Cart Component', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        Storage.prototype.getItem = vi.fn(() => 'fake-token');
    });

    it('renders an empty cart appropriately', async () => {
        globalThis.fetch = vi.fn().mockImplementation(() => Promise.resolve({
            ok: true,
            json: async () => ({ items: [], total: 0 }),
        }));

        render(
            <MemoryRouter>
                <ShoppingCart />
            </MemoryRouter>
        );

        expect(screen.getByText(/Shopping Cart/i)).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByText(/Your NexCart Cart is empty/i)).toBeInTheDocument();
            const subtotals = screen.getAllByText(/Subtotal/i);
            expect(subtotals.length).toBeGreaterThan(0);
            expect(screen.getAllByText(/\$0\.00/i).length).toBeGreaterThan(0);
        });
    });

    it('renders a cart with items and calculates total', async () => {
        const mockData = {
            items: [
                { productId: 'p1', quantity: 2, product: { id: 'p1', name: 'Test Item', price: 10, imageUrl: 'test.jpg' } }
            ],
            total: 20
        };

        globalThis.fetch = vi.fn().mockImplementation(() => Promise.resolve({
            ok: true,
            json: async () => mockData,
        }));

        render(
            <MemoryRouter>
                <ShoppingCart />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText(/Test Item/i)).toBeInTheDocument();
            const subtotals = screen.getAllByText(/Subtotal/i);
            expect(subtotals.length).toBeGreaterThan(0);
            expect(screen.getAllByText(/\$20\.00/i).length).toBeGreaterThan(0);
            // The item quantity is displayed as "Qty: 2" in the new layout
            expect(screen.getByText('Qty: 2')).toBeInTheDocument();
        });
    });
});

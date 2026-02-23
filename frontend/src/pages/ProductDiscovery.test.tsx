import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import Category from './Category';

// Mock fetch for API calls
globalThis.fetch = vi.fn();

describe('Product Discovery Components', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    describe('Home Component', () => {
        it('renders the hero section, categories, and deals', async () => {
            render(
                <MemoryRouter>
                    <Home />
                </MemoryRouter>
            );

            // Verify Header
            expect(screen.getByText('NexCart')).toBeInTheDocument();
            expect(screen.getByPlaceholderText(/search for products/i)).toBeInTheDocument();

            // Verify Hero
            expect(screen.getByText(/upgrade your tech/i)).toBeInTheDocument();

            // Verify Categories
            expect(screen.getByText(/shop by category/i)).toBeInTheDocument();
            expect(screen.getAllByText(/electronics/i).length).toBeGreaterThan(0);
        });
    });

    describe('Category Component', () => {
        it('renders products based on API response', async () => {
            const mockProducts = [
                { id: '1', name: 'Test Laptop', price: 999.99, imageUrl: 'test.jpg' },
                { id: '2', name: 'Test Phone', price: 599.99, imageUrl: 'test2.jpg' }
            ];

            (globalThis.fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => mockProducts
            });

            render(
                <MemoryRouter initialEntries={['/category/electronics']}>
                    <Category />
                </MemoryRouter>
            );

            // Initially shows loading or title
            expect(screen.getAllByText(/electronics/i).length).toBeGreaterThan(0);

            // Wait for products to load
            await waitFor(() => {
                expect(screen.getByText('Test Laptop')).toBeInTheDocument();
                expect(screen.getByText('Test Phone')).toBeInTheDocument();
            });

            // Check for price formatting
            expect(screen.getByText('$999.99')).toBeInTheDocument();
            expect(screen.getByText('$599.99')).toBeInTheDocument();
        });

        it('displays empty state when no products found', async () => {
            (globalThis.fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => []
            });

            render(
                <MemoryRouter initialEntries={['/category/clothing']}>
                    <Category />
                </MemoryRouter>
            );

            await waitFor(() => {
                expect(screen.getByText(/no products found/i)).toBeInTheDocument();
            });
        });
    });
});

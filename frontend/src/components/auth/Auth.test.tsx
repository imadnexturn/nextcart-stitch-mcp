
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';
import SignIn from './SignIn';
import SignUp from './SignUp';

describe('Authentication Components', () => {
    describe('SignIn Component', () => {
        it('renders login form elements correctly', () => {
            render(
                <MemoryRouter>
                    <SignIn />
                </MemoryRouter>
            );

            expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
            expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
            expect(screen.getByText(/don't have an account\?/i)).toBeInTheDocument();
        });

        it('displays validation errors on empty submission', async () => {
            render(
                <MemoryRouter>
                    <SignIn />
                </MemoryRouter>
            );

            const submitButton = screen.getByRole('button', { name: /sign in/i });
            fireEvent.click(submitButton);

            await waitFor(() => {
                expect(screen.getByText(/email is required/i)).toBeInTheDocument();
                expect(screen.getByText(/password is required/i)).toBeInTheDocument();
            });
        });
    });

    describe('SignUp Component', () => {
        it('renders registration form elements correctly', () => {
            render(
                <MemoryRouter>
                    <SignUp />
                </MemoryRouter>
            );

            expect(screen.getByRole('heading', { name: /create an account/i })).toBeInTheDocument();
            expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
            expect(screen.getByText(/already have an account\?/i)).toBeInTheDocument();
        });

        it('displays validation errors on empty submission', async () => {
            render(
                <MemoryRouter>
                    <SignUp />
                </MemoryRouter>
            );

            const submitButton = screen.getByRole('button', { name: /sign up/i });
            fireEvent.click(submitButton);

            await waitFor(() => {
                expect(screen.getByText(/name is required/i)).toBeInTheDocument();
                expect(screen.getByText(/email is required/i)).toBeInTheDocument();
                expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument();
            });
        });
    });
});

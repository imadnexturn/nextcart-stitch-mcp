import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';

const signInSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Invalid email format'),
    password: z.string().min(1, 'Password is required'),
});

type SignInValues = z.infer<typeof signInSchema>;

export default function SignIn() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignInValues>({
        resolver: zodResolver(signInSchema),
    });

    const onSubmit = async (data: SignInValues) => {
        // API call placeholder - we'll simulate a successful login here for demonstration
        console.log("Signing in with:", data);
        localStorage.setItem('token', 'dummy-auth-token');
        navigate('/');
    };

    return (
        <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
            <header className="w-full flex justify-center py-6">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="flex items-center justify-center w-10 h-10 bg-[#137fec] rounded-lg text-white">
                        <span className="material-symbols-outlined text-[28px]">shopping_cart</span>
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">NexCart</span>
                </Link>
            </header>

            <main className="flex-1 flex flex-col items-center px-4 w-full">
                <div className="w-full max-w-[350px] sm:max-w-[400px] flex flex-col gap-4">
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
                        <h1 className="text-2xl font-medium mb-4">Sign In</h1>

                        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-100" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    {...register('email')}
                                    id="email"
                                    type="text"
                                    className="form-input block w-full rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm py-2 px-3"
                                />
                                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-100" htmlFor="password">
                                    Password
                                </label>
                                <input
                                    {...register('password')}
                                    id="password"
                                    type="password"
                                    className="form-input block w-full rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm py-2 px-3"
                                />
                                {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="mt-2 w-full flex justify-center py-2 px-4 border border-transparent rounded shadow-sm text-sm font-medium text-white bg-[#137fec] hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#137fec] transition-colors"
                            >
                                Sign In
                            </button>
                        </form>

                        <div className="mt-6 border-t border-slate-200 dark:border-slate-700 pt-4">
                            <details className="group">
                                <summary className="flex items-center text-sm font-medium text-[#137fec] cursor-pointer hover:underline hover:text-blue-700 list-none">
                                    <span className="material-symbols-outlined text-[18px] mr-1 transition-transform group-open:rotate-90">arrow_right</span>
                                    Need help?
                                </summary>
                            </details>
                        </div>
                    </div>

                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-slate-300 dark:border-slate-600"></div>
                        <span className="flex-shrink-0 mx-4 text-xs text-slate-500 dark:text-slate-400">Don't have an account?</span>
                        <div className="flex-grow border-t border-slate-300 dark:border-slate-600"></div>
                    </div>

                    <Link to="/signup" className="w-full flex justify-center py-2 px-4 border border-slate-300 dark:border-slate-600 rounded shadow-sm text-sm font-medium text-slate-900 dark:text-white bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none transition-colors">
                        Create your NexCart account
                    </Link>
                </div>
            </main>
        </div>
    );
}

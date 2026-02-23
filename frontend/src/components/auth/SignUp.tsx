
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';

const signUpSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().min(1, 'Email is required').email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignUpValues = z.infer<typeof signUpSchema>;

export default function SignUp() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignUpValues>({
        resolver: zodResolver(signUpSchema),
    });

    const onSubmit = async (data: SignUpValues) => {
        // API call placeholder
        console.log(data);
    };

    return (
        <div className="bg-[#f6f7f8] dark:bg-[#101922] min-h-screen flex flex-col items-center py-6 font-sans text-slate-900 dark:text-slate-100">
            <header className="w-full flex justify-center pb-6">
                <Link to="/" className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                    <div className="flex items-center justify-center w-8 h-8 bg-[#137fec] rounded text-white">
                        <span className="material-symbols-outlined">shopping_cart</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">NexCart</h1>
                </Link>
            </header>

            <main className="w-full max-w-[350px] sm:max-w-[400px]">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 sm:p-8 shadow-sm">
                    <h2 className="text-2xl font-medium mb-6 text-slate-900 dark:text-white">Create an account</h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                        <label className="flex flex-col gap-1.5" htmlFor="name">
                            <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Name</span>
                            <input
                                {...register('name')}
                                id="name"
                                className="form-input block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] px-3 py-2 text-sm"
                                type="text"
                            />
                            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                        </label>

                        <label className="flex flex-col gap-1.5" htmlFor="email">
                            <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Email</span>
                            <input
                                {...register('email')}
                                id="email"
                                className="form-input block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] px-3 py-2 text-sm"
                                type="text"
                            />
                            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                        </label>

                        <label className="flex flex-col gap-1.5" htmlFor="password">
                            <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Password</span>
                            <input
                                {...register('password')}
                                id="password"
                                className="form-input block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] px-3 py-2 text-sm"
                                type="password"
                            />
                            {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
                        </label>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-2 w-full flex justify-center items-center bg-[#137fec] hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md shadow-sm transition-colors text-sm"
                        >
                            Sign Up
                        </button>

                        <div className="border-t border-slate-200 dark:border-slate-700 my-4"></div>

                        <div className="text-sm text-slate-900 dark:text-slate-200">
                            Already have an account?{' '}
                            <Link to="/signin" className="text-[#137fec] hover:text-blue-700 hover:underline font-medium">
                                Sign in
                            </Link>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}

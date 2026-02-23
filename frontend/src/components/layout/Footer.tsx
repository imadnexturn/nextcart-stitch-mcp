import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-slate-100 dark:bg-[#0d141b] border-t border-slate-200 dark:border-slate-800 py-8 mt-auto w-full">
            <div className="mx-auto max-w-[1440px] px-4 text-center">
                <p className="text-sm text-slate-500 dark:text-slate-400">© 2024 NexCart, Inc. or its affiliates</p>
                <div className="flex justify-center flex-wrap gap-4 sm:gap-6 mt-4 text-sm text-slate-600 dark:text-slate-400">
                    <Link to="#" className="hover:underline">Conditions of Use</Link>
                    <Link to="#" className="hover:underline">Privacy Notice</Link>
                    <Link to="#" className="hover:underline">Consumer Health Data Privacy Disclosure</Link>
                    <Link to="#" className="hover:underline">Your Ads Privacy Choices</Link>
                </div>
            </div>
        </footer>
    );
}

import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-white dark:bg-[#1a2634] shadow-sm border-b border-slate-200 dark:border-slate-800">
            <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo & Location */}
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white transition-transform group-hover:scale-110">
                            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">NexCart</h1>
                    </Link>
                    <button className="hidden lg:flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">location_on</span>
                        <div className="flex flex-col items-start leading-none text-left">
                            <span className="text-xs text-slate-500 dark:text-slate-500">Deliver to</span>
                            <span className="font-bold">New York 10001</span>
                        </div>
                    </button>
                </div>
                {/* Search Bar */}
                <div className="hidden md:flex flex-1 max-w-2xl px-8">
                    <div className="flex w-full overflow-hidden rounded-lg shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 focus-within:ring-2 focus-within:ring-primary">
                        <div className="flex items-center bg-slate-100 dark:bg-slate-800 px-3 border-r border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">All</span>
                            <span className="material-symbols-outlined text-[16px] ml-1 text-slate-500">arrow_drop_down</span>
                        </div>
                        <input className="w-full border-none bg-white dark:bg-[#1a2634] py-2 px-4 text-sm focus:outline-none focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-500 dark:text-white" placeholder="Search NexCart..." type="text" />
                        <button className="bg-primary hover:bg-blue-600 px-4 flex items-center justify-center transition-colors">
                            <span className="material-symbols-outlined text-white text-[20px]">search</span>
                        </button>
                    </div>
                </div>
                {/* Right Actions */}
                <div className="flex items-center gap-6">
                    <Link to="/signin" className="hidden md:flex flex-col text-sm leading-tight hover:text-primary transition-colors text-left">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Hello, Sign in</span>
                        <span className="font-bold">Account & Lists</span>
                    </Link>
                    <Link to="#" className="hidden md:flex flex-col text-sm leading-tight hover:text-primary transition-colors text-left">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Returns</span>
                        <span className="font-bold">& Orders</span>
                    </Link>
                    <Link to="/cart" className="flex items-center gap-1 group relative">
                        <div className="relative">
                            <span className="material-symbols-outlined text-[32px] group-hover:text-primary transition-colors">shopping_cart</span>
                            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white ring-2 ring-white dark:ring-[#1a2634]">3</span>
                        </div>
                        <span className="hidden font-bold md:block group-hover:text-primary transition-colors">Cart</span>
                    </Link>
                </div>
            </div>
            {/* Sub Header */}
            <div className="bg-[#232f3e] text-white py-2 px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
                <div className="mx-auto flex max-w-[1440px] items-center gap-6 text-sm whitespace-nowrap">
                    <button className="flex items-center gap-1 font-bold hover:text-primary-200">
                        <span className="material-symbols-outlined text-[20px]">menu</span>
                        All
                    </button>
                    <Link to="#" className="hover:underline">Today's Deals</Link>
                    <Link to="#" className="hover:underline">Customer Service</Link>
                    <Link to="#" className="hover:underline">Registry</Link>
                    <Link to="#" className="hover:underline">Gift Cards</Link>
                    <Link to="#" className="hover:underline">Sell</Link>
                </div>
            </div>
        </header>
    );
}

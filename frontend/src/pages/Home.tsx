import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-slate-100 font-sans antialiased min-h-screen flex flex-col">
            <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 gap-4 sm:gap-8">
                        <Link to="/" className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center justify-center w-8 h-8 bg-[#137fec] rounded text-white">
                                <span className="material-symbols-outlined text-xl">shopping_bag</span>
                            </div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white hidden sm:block">NexCart</h2>
                        </Link>

                        <div className="flex-1 max-w-2xl hidden md:block">
                            <form className="relative flex w-full">
                                <div className="relative flex w-full">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                        <span className="material-symbols-outlined text-[20px]">search</span>
                                    </div>
                                    <input
                                        className="block w-full rounded-l-lg border-0 py-2.5 pl-10 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-[#137fec] dark:bg-slate-800 dark:text-white dark:ring-slate-700 sm:text-sm sm:leading-6"
                                        placeholder="Search for products, brands and more..."
                                        type="text"
                                    />
                                </div>
                                <button className="bg-[#137fec] hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-r-lg -ml-px transition-colors duration-200" type="button">
                                    Search
                                </button>
                            </form>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                            <Link to="/signin" className="relative p-2 text-slate-600 hover:text-[#137fec] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                <span className="material-symbols-outlined text-2xl">account_circle</span>
                            </Link>
                            <button className="relative p-2 text-slate-600 hover:text-[#137fec] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2">
                                <div className="relative">
                                    <span className="material-symbols-outlined text-2xl">shopping_cart</span>
                                    <span className="absolute -top-1 -right-1 bg-[#137fec] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center border-2 border-white dark:border-slate-900">0</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 overflow-x-auto">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <nav className="flex space-x-8 h-10 items-center whitespace-nowrap text-sm font-medium">
                            <Link to="/" className="text-[#137fec] border-b-2 border-[#137fec] h-full flex items-center px-1">All Categories</Link>
                            <Link to="/category/fashion" className="text-slate-600 hover:text-[#137fec] dark:text-slate-400 dark:hover:text-white h-full flex items-center px-1">Fashion</Link>
                            <Link to="/category/electronics" className="text-slate-600 hover:text-[#137fec] dark:text-slate-400 dark:hover:text-white h-full flex items-center px-1">Electronics</Link>
                            <Link to="/category/home" className="text-slate-600 hover:text-[#137fec] dark:text-slate-400 dark:hover:text-white h-full flex items-center px-1">Home</Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="flex-grow w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
                <div className="relative overflow-hidden rounded-xl bg-slate-900 isolate">
                    <div className="absolute inset-0 -z-10 h-full w-full bg-slate-900">
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
                    </div>
                    <div className="mx-auto max-w-2xl py-12 px-6 sm:px-12 lg:px-16 lg:py-24 text-left relative z-10 mr-auto lg:mr-0 lg:ml-0 lg:max-w-none">
                        <div className="max-w-xl">
                            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl mb-4">
                                Upgrade your tech<br />
                                <span className="text-[#137fec]">Up to 50% Off</span>
                            </h1>
                            <p className="mt-4 text-lg leading-8 text-slate-300 mb-8 max-w-lg">
                                Discover the hottest trends this season.
                            </p>
                        </div>
                    </div>
                </div>

                <section>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Shop by Category</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        <Link to="/category/electronics" className="group flex flex-col items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-[#137fec] hover:shadow-md transition-all duration-200">
                            <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl">devices</span>
                            </div>
                            <span className="font-medium text-sm text-center">Electronics</span>
                        </Link>
                    </div>
                </section>
            </main>
        </div>
    );
}

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

interface Product {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    description: string;
    category: string;
}

export default function Category() {
    const { id } = useParams<{ id: string }>(); // category id from route
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    // Use the param or default to empty for fetching
    const categoryParam = id || 'electronics';
    const categoryDisplay = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1);

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true);
                const res = await fetch(`http://localhost:5000/api/products?category=${categoryParam}`);
                if (res.ok) {
                    const data = await res.json();
                    setProducts(data);
                } else {
                    setProducts([]);
                }
            } catch (err) {
                setProducts([]);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, [categoryParam]);

    return (
        <div className="bg-[#f6f7f8] dark:bg-[#101922] font-sans text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
            <header className="flex items-center justify-between whitespace-nowrap px-6 lg:px-10 py-3 bg-white dark:bg-[#101922] shadow-sm border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-8 w-full max-w-[1400px] mx-auto">
                    <Link to="/" className="flex items-center gap-2 text-slate-900 dark:text-white shrink-0 group">
                        <div className="w-8 h-8 text-[#137fec]">
                            <span className="material-symbols-outlined text-3xl">shopping_cart_checkout</span>
                        </div>
                        <h2 className="text-xl font-black leading-tight tracking-tight group-hover:text-[#137fec] transition-colors">NexCart</h2>
                    </Link>
                </div>
            </header>

            <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 py-8 lg:px-10 flex flex-col md:flex-row gap-8">
                <section className="flex-1 flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                            <div>
                                <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{categoryDisplay}</h1>
                                <p className="text-slate-500 dark:text-slate-400 mt-1 text-base">Shop the latest {categoryParam}.</p>
                            </div>
                        </div>
                    </div>

                    {!loading && products.length === 0 ? (
                        <div className="text-center py-10 text-slate-500">
                            <p>No products found</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                            {products.map((product) => (
                                <article key={product.id} className="group flex flex-col bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-[#137fec]/30 transition-all duration-300">
                                    <div className="relative w-full aspect-[4/3] bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-8 overflow-hidden">
                                        <img alt={product.name} src={product.imageUrl} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500" />
                                    </div>
                                    <div className="flex flex-col flex-1 p-6 gap-3">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{product.name}</span>
                                        </div>
                                        <div className="mt-auto pt-2 flex items-baseline gap-2">
                                            <span className="text-3xl font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
                                        </div>
                                        <div className="mt-2">
                                            <button className="w-full bg-[#137fec] hover:bg-blue-600 text-white font-bold h-11 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
                                                <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

interface CartItem {
    productId: string;
    quantity: number;
    product: {
        id: string;
        name: string;
        price: number;
        imageUrl: string;
    };
}

interface CartResponse {
    items: CartItem[];
    total: number;
}

export default function ShoppingCart() {
    const [cart, setCart] = useState<CartResponse | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/cart', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (res.ok) {
                const data = await res.json();
                setCart(data);
            }
        } catch (err) {
            console.error("Failed to load cart", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const totalItems = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

    return (
        <>
            <Header />

            <main className="flex-1 bg-background-light dark:bg-background-dark py-8">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column: Cart Items */}
                        <div className="lg:col-span-8 space-y-6">
                            {/* Cart Container */}
                            <div className="rounded-lg bg-white dark:bg-[#1a2634] p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                                {/* Cart Header */}
                                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200 dark:border-slate-700 pb-4 mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Shopping Cart</h2>
                                        {cart && cart.items.length > 0 && (
                                            <button className="text-sm text-primary hover:underline hover:text-blue-600 mt-1 inline-block">Deselect all items</button>
                                        )}
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium text-slate-500 dark:text-slate-400">Price</span>
                                </div>

                                {loading ? (
                                    <p className="text-slate-500 py-8">Loading cart...</p>
                                ) : !cart || cart.items.length === 0 ? (
                                    <div className="py-8">
                                        <p className="text-lg text-slate-900 dark:text-white">Your NexCart Cart is empty.</p>
                                    </div>
                                ) : (
                                    <>
                                        {cart.items.map((item, index) => (
                                            <div key={item.productId} className="flex flex-col sm:flex-row gap-4 py-6 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0">
                                                <div className="pt-2">
                                                    <input defaultChecked className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-700 dark:ring-offset-slate-900" type="checkbox" />
                                                </div>
                                                <div className="shrink-0">
                                                    <img alt={item.product?.name} className="h-32 w-32 rounded-lg object-cover bg-slate-100 dark:bg-slate-800" src={item.product?.imageUrl} />
                                                </div>
                                                <div className="flex flex-1 flex-col gap-2">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <Link to={`/product/${item.productId}`} className="text-lg font-medium text-slate-900 dark:text-white hover:text-primary dark:hover:text-primary hover:underline line-clamp-2">
                                                                {item.product?.name}
                                                            </Link>
                                                            <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">In Stock</p>
                                                            {index === 0 && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Eligible for FREE Shipping &amp; Free Returns</p>}
                                                            {(index === 1 || index === 2) && (
                                                                <div className="flex items-center gap-1 mt-0.5">
                                                                    <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
                                                                    <span className="text-xs font-bold text-primary">Prime</span>
                                                                    {index === 1 && <span className="text-xs text-slate-500 dark:text-slate-400">&amp; FREE Returns</span>}
                                                                </div>
                                                            )}
                                                            <div className="flex items-center gap-1 mt-1">
                                                                <input className="h-3 w-3 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-700" id={`gift-${item.productId}`} type="checkbox" />
                                                                <label className="text-xs text-slate-600 dark:text-slate-300" htmlFor={`gift-${item.productId}`}>This is a gift <Link to="#" className="text-primary hover:underline">Learn more</Link></label>
                                                            </div>
                                                        </div>
                                                        <p className="text-lg font-bold text-slate-900 dark:text-white sm:hidden">${item.product?.price.toFixed(2)}</p>
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-4 mt-2">
                                                        <select className="block w-20 rounded-md border-0 bg-slate-100 dark:bg-slate-800 py-1.5 pl-3 pr-8 text-sm text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-600 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6" value={item.quantity} onChange={() => { }}>
                                                            {[...Array(10)].map((_, i) => (
                                                                <option key={i + 1} value={i + 1}>Qty: {i + 1}</option>
                                                            ))}
                                                        </select>
                                                        <span className="h-4 w-px bg-slate-300 dark:bg-slate-600"></span>
                                                        <button className="text-sm text-primary hover:underline hover:text-blue-600">Delete</button>
                                                        <span className="h-4 w-px bg-slate-300 dark:bg-slate-600"></span>
                                                        <button className="text-sm text-primary hover:underline hover:text-blue-600">Save for later</button>
                                                        {index === 0 && (
                                                            <>
                                                                <span className="h-4 w-px bg-slate-300 dark:bg-slate-600"></span>
                                                                <button className="text-sm text-primary hover:underline hover:text-blue-600">Compare with similar items</button>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="hidden sm:block text-right">
                                                    <p className="text-lg font-bold text-slate-900 dark:text-white">${(item.product?.price * item.quantity).toFixed(2)}</p>
                                                    {item.quantity > 1 && <p className="text-xs text-slate-500 dark:text-slate-400">${item.product?.price.toFixed(2)}/count</p>}
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                )}
                                <div className="flex justify-end pt-4">
                                    <p className="text-lg text-slate-900 dark:text-white">Subtotal ({totalItems} items): <span className="font-bold text-xl">${cart?.total.toFixed(2)}</span></p>
                                </div>
                            </div>

                            {/* Saved for later / Upsell Section */}
                            <div className="rounded-lg bg-white dark:bg-[#1a2634] p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Your recently viewed items</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {/* Upsell Item 1 */}
                                    <div className="flex flex-col gap-2">
                                        <div className="aspect-square w-full rounded-md bg-slate-100 dark:bg-slate-800 p-4 flex items-center justify-center">
                                            <img alt="Smart Watch with black band" className="h-full w-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqbtfioOXk-stwM7fMjo2r1o8cpXQFeF5Ruh2s_45D7uYGTvCUYUkaZf67GFmLeunwkkltMiji0hjoLAPzbcACAiMm9FCj7RXWhiaShvvG26exX6VdLod2pSaQwYldOKNBHjSB75-Y36gcIJ91Chsj52rvJn0UzNfCAAm_-2rjk-n6FADg57UTR76sA0wPK4KfB-MDoS5qNLMp8jYYKvOQzgEDwCkhIhL-kvaV_-Sg-4p0QfrQDP2NR9u-QL2pDKmJ2Ipj9rXtbTtY" />
                                        </div>
                                        <Link to="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">Smart Watch Series 7, GPS, Midnight Aluminum</Link>
                                        <div className="text-sm font-bold text-red-700 dark:text-red-400">$329.00</div>
                                        <button className="text-xs bg-[#ffd814] hover:bg-[#f7ca00] text-black border border-[#fcd200] rounded-full py-1 px-3 w-fit font-medium shadow-sm transition-colors">Add to Cart</button>
                                    </div>
                                    {/* Upsell Item 2 */}
                                    <div className="flex flex-col gap-2">
                                        <div className="aspect-square w-full rounded-md bg-slate-100 dark:bg-slate-800 p-4 flex items-center justify-center">
                                            <img alt="Laptop stand silver metal" className="h-full w-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWEbW2N9KjDqaPUcWcI9jTJbw_nUn2pVq-huU9tBXFQPhm_w7G7QYsaWIRL7TqUYyWqiZwim56wMYmh5KwM26uMxh4WZ-SXBOJUJ9zluI4GihnTOoY4OMMaRtOYvdUll_vtGv0O_Co_QyFOD9x4cW5QOPeWe3iBIr_qxCHwXqtS78zsZmduH15gLK6YhwxS9WIKGUxKgpaDSD7TSVa9dQFlp2FBH8V_5R_pm9SfjVioKLwsg7LjCGAsghJg-QNQjrP5oDeHfhdVePx" />
                                        </div>
                                        <Link to="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">Ergonomic Laptop Stand, Aluminum Computer Riser</Link>
                                        <div className="text-sm font-bold text-red-700 dark:text-red-400">$24.99</div>
                                        <button className="text-xs bg-[#ffd814] hover:bg-[#f7ca00] text-black border border-[#fcd200] rounded-full py-1 px-3 w-fit font-medium shadow-sm transition-colors">Add to Cart</button>
                                    </div>
                                    {/* Upsell Item 3 */}
                                    <div className="flex flex-col gap-2">
                                        <div className="aspect-square w-full rounded-md bg-slate-100 dark:bg-slate-800 p-4 flex items-center justify-center">
                                            <img alt="Mechanical keyboard rgb lights" className="h-full w-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACDaAfwPawvk3ATbhK21iLdyyedkjkxoK7RmSCFWr0pUfkskipSC1tp0SsHTwCw8m5OzswtxwPa6_X8M5PA2Ylayv7I87Er2uo9dp3UvLXCpyVPs86mONwbG2R9uOPadY0fOjtUZPr-vAGSDPreimczh4tfTh-ELVd7EzyFdJ5IjeXxZ2EpDjfX4OUM6H4DD8-CFoI0ko97UTnD8W3Z63GfUoQSvHkr68aonBvcXg16n-57O-C291grGwD3bqU2y-FAfDklCBgG5xB" />
                                        </div>
                                        <Link to="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">RGB Mechanical Gaming Keyboard, Red Switches</Link>
                                        <div className="text-sm font-bold text-red-700 dark:text-red-400">$59.99</div>
                                        <button className="text-xs bg-[#ffd814] hover:bg-[#f7ca00] text-black border border-[#fcd200] rounded-full py-1 px-3 w-fit font-medium shadow-sm transition-colors">Add to Cart</button>
                                    </div>
                                    {/* Upsell Item 4 */}
                                    <div className="flex flex-col gap-2">
                                        <div className="aspect-square w-full rounded-md bg-slate-100 dark:bg-slate-800 p-4 flex items-center justify-center">
                                            <img alt="Wireless mouse black" className="h-full w-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHByMXrSuknTj55xnt-h0VSuTnJQoZ1vNR0pFskTWPAbbIRUCSPDkW6Tbiwi82ox00Qp_urAVYrJhrDCFGV13Dusr27MBBt3tv-7WXN1LhN7ZkMb44VJq7eXg1AAIbx0gdYyZCXSRSkKlsUkvSabrzHaU67CA5w6IORleSNaBSY6Sw9SAWx0r7TcfWn5IWNd_XZWMnq-vy5d19IyApEuItLRW3nhhW_M_XZpiiAR9yWTLJCamfO2Xs1V-hPjafVH_H53Z6lgjp2Fwg" />
                                        </div>
                                        <Link to="#" className="text-sm font-medium text-primary hover:underline line-clamp-2">Logitech MX Master 3S - Wireless Performance Mouse</Link>
                                        <div className="text-sm font-bold text-red-700 dark:text-red-400">$99.99</div>
                                        <button className="text-xs bg-[#ffd814] hover:bg-[#f7ca00] text-black border border-[#fcd200] rounded-full py-1 px-3 w-fit font-medium shadow-sm transition-colors">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Order Summary (Sticky) */}
                        <div className="lg:col-span-4 relative h-full">
                            <div className="sticky top-24 space-y-4">
                                {/* Summary Box */}
                                <div className="rounded-lg bg-white dark:bg-[#1a2634] p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                                    <div className="mb-4">
                                        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-medium mb-1">
                                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                                            Your order qualifies for FREE Shipping.
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 ml-6">Choose this option at checkout.</p>
                                    </div>
                                    <div className="text-lg text-slate-900 dark:text-white mb-4">
                                        Subtotal ({totalItems} items): <span className="font-bold text-xl">${cart?.total.toFixed(2)}</span>
                                    </div>
                                    <div className="flex items-start gap-2 mb-6">
                                        <input className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-700" id="gift_summary" type="checkbox" />
                                        <label className="text-sm text-slate-700 dark:text-slate-300" htmlFor="gift_summary">This order contains a gift</label>
                                    </div>
                                    <button className="w-full rounded-md bg-primary py-3 px-4 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors">
                                        Proceed to Checkout
                                    </button>
                                </div>
                                {/* Trust / Extra Info Box */}
                                <div className="rounded-lg bg-white dark:bg-[#1a2634] p-4 shadow-sm border border-slate-200 dark:border-slate-800">
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">NexCart Secure Transaction</h4>
                                    <div className="flex gap-2 mb-2">
                                        <div className="h-6 w-10 rounded bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-[10px] font-bold text-slate-400">VISA</div>
                                        <div className="h-6 w-10 rounded bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-[10px] font-bold text-slate-400">MC</div>
                                        <div className="h-6 w-10 rounded bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-[10px] font-bold text-slate-400">AMEX</div>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Your transaction is secured by industry standard encryption.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

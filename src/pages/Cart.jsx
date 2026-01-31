
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import OrderModal from "../components/OrderModal";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

const Cart = () => {
    const { addToast } = useToast();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [cart, setCart] = useState({});
    const [loading, setLoading] = useState(true);
    const [isConfirmingClear, setIsConfirmingClear] = useState(false);
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    // 取得購物車列表
    const getCart = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/v2/api/${API_PATH}/cart`);
            setCart(res.data.data);
        } catch (error) {
            console.error("取得購物車失敗:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCart();
    }, []);

    // 更新購物車數量
    const updateCartItem = async (item_id, product_id, qty) => {
        if (qty < 1) return; // 避免數量小於 1
        setLoading(true);
        try {
            await axios.put(`${BASE_URL}/v2/api/${API_PATH}/cart/${item_id}`, {
                data: {
                    product_id,
                    qty: Number(qty)
                }
            });
            await getCart(); // 重新取得購物車資料
            addToast("購物車數量已更新", "success");
        } catch (error) {
            console.error("更新購物車失敗:", error);
            addToast("更新失敗", "error");
            setLoading(false);
        }
    };

    // 刪除單一商品
    const removeCartItem = async (id) => {
        setLoading(true);
        try {
            await axios.delete(`${BASE_URL}/v2/api/${API_PATH}/cart/${id}`);
            await getCart();
            window.dispatchEvent(new Event('update-cart'));
            addToast("商品已刪除", "success");
        } catch (error) {
            console.error("刪除商品失敗:", error);
            addToast("刪除失敗", "error");
            setLoading(false);
        }
    };

    // 前往結帳邏輯
    const handleCheckout = () => {
        if (!user) {
            // 未登入導向登入頁
            navigate('/login', { state: { from: '/cart' } });
            // addToast('請先登入', 'info');
            return;
        }
        // 已登入則打開 modal
        setIsOrderModalOpen(true);
    };

    // 清空購物車
    const clearCart = async () => {
        setLoading(true);
        try {
            await axios.delete(`${BASE_URL}/v2/api/${API_PATH}/carts`);
            await getCart();
            window.dispatchEvent(new Event('update-cart'));
            // addToast("購物車已清空", "success");
        } catch (error) {
            console.error("清空購物車失敗:", error);
            // addToast("清空失敗", "error");
            setLoading(false);
        }
    };

    if (loading && !cart.carts) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-50">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-8">購物車</h2>

                {cart.carts?.length > 0 ? (
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* 購物車列表 */}
                        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 border-b border-slate-200">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold text-slate-700">商品資訊</th>
                                            <th className="px-6 py-4 font-semibold text-slate-700">單價</th>
                                            <th className="px-6 py-4 font-semibold text-slate-700">數量</th>
                                            <th className="px-6 py-4 font-semibold text-slate-700">小計</th>
                                            <th className="px-6 py-4 font-semibold text-slate-700"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {cart.carts.map((item) => (
                                            <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-20 h-20 flex-shrink-0 bg-slate-200 rounded-lg overflow-hidden border border-slate-200">
                                                            <img
                                                                src={item.product.imageUrl}
                                                                alt={item.product.title}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-slate-900 line-clamp-1">{item.product.title}</h4>
                                                            <p className="text-sm text-slate-500 mt-1">{item.product.category}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600 font-medium">
                                                    ${item.product.price}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center border border-slate-300 rounded-lg w-32 bg-white">
                                                        <button
                                                            onClick={() => updateCartItem(item.id, item.product_id, item.qty - 1)}
                                                            disabled={item.qty <= 1 || loading}
                                                            className="w-10 h-9 flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-50 transition-colors"
                                                        >
                                                            -
                                                        </button>
                                                        <input
                                                            type="number"
                                                            readOnly
                                                            value={item.qty}
                                                            className="w-full h-9 text-center border-none focus:ring-0 text-slate-900 font-bold p-0"
                                                        />
                                                        <button
                                                            onClick={() => updateCartItem(item.id, item.product_id, item.qty + 1)}
                                                            disabled={loading}
                                                            className="w-10 h-9 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-indigo-600">
                                                    ${item.total}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => removeCartItem(item.id)}
                                                        disabled={loading}
                                                        className="text-slate-400 hover:text-rose-500 transition-colors p-2"
                                                        aria-label="Remove item"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                                <button
                                    onClick={() => {
                                        if (isConfirmingClear) {
                                            clearCart();
                                            setIsConfirmingClear(false);
                                        } else {
                                            setIsConfirmingClear(true);
                                            setTimeout(() => setIsConfirmingClear(false), 3000);
                                        }
                                    }}
                                    disabled={loading}
                                    className={`text-sm font-semibold flex items-center gap-1 transition-all duration-200 ${isConfirmingClear
                                            ? 'px-3 py-1.5 bg-rose-600 text-white rounded-lg shadow-sm hover:bg-rose-700'
                                            : 'text-rose-600 hover:text-rose-700'
                                        }`}
                                >
                                    {isConfirmingClear ? (
                                        <>
                                            <span className="font-bold">確定清空？</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            清空購物車
                                        </>
                                    )}
                                </button>
                                <Link to="/products" className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold">
                                    &larr; 繼續購物
                                </Link>
                            </div>
                        </div>

                        {/* 訂單摘要 */}
                        <div className="lg:w-96">
                            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
                                <h3 className="text-lg font-bold text-slate-900 mb-6">訂單摘要</h3>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-slate-600">
                                        <span>小計</span>
                                        <span>${cart.total}</span>
                                    </div>
                                    {/* <div className="flex justify-between text-slate-600">
                                        <span>運費</span>
                                        <span>$60</span>
                                    </div> */}
                                    <div className="border-t border-slate-100 pt-4 flex justify-between items-end">
                                        <span className="font-bold text-slate-900">總計</span>
                                        <span className="text-2xl font-bold text-indigo-600">${cart.final_total}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className={`w-full py-4 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'}`}
                                    disabled={loading}
                                >
                                    前往結帳
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6 text-indigo-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">您的購物車是空的</h3>
                        <p className="text-slate-500 mb-8">看來您還沒加入任何喜歡的商品。</p>
                        <Link
                            to="/products"
                            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all"
                        >
                            去逛逛商品
                        </Link>
                    </div>
                )}
            </div>

            {/* 訂單 Modal */}
            <OrderModal
                isOpen={isOrderModalOpen}
                onClose={() => setIsOrderModalOpen(false)}
                cartData={cart}
                clearCart={clearCart}
            />
        </div>
    );
};

export default Cart;
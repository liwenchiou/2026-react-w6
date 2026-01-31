import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { Rings } from "react-loader-spinner";

// 暫時使用 Unsplash 圖片作為範例，若 API 有回傳圖片則使用 API 圖片
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

function Products() {
    const { addToast } = useToast();
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addingToCartId, setAddingToCartId] = useState(null);

    // eslint-disable-next-line no-unused-vars
    const getProducts = async () => {
        try {
            // 使用 Client 端 API 取得商品列表 (無須驗證)
            // 完整路徑: /v2/api/{api_path}/products/all (取得所有商品)
            // 或是 /v2/api/{api_path}/products (分頁)
            const res = await axios.get(`${BASE_URL}/v2/api/${API_PATH}/products/all`);
            setProducts(res.data.products || []);
            setLoading(false);
        } catch (error) {
            console.error("取得產品列表失敗:", error);
            // 若 API 失敗，使用假資料填充，以便展示 UI
            setProducts([
                {
                    id: 1,
                    title: "現代化後台管理模板",
                    description: "包含完整的儀表板、圖表、數據表格，基於 React 與 TailwindCSS 開發，適合中大型專案。",
                    price: 2990,
                    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
                    unit: "套"
                },
                {
                    id: 2,
                    title: "極簡風格形象官網",
                    description: "專為設計師與創意工作者打造，強調視覺體驗與排版美學，支援響應式設計。",
                    price: 1580,
                    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
                    unit: "套"
                },
                {
                    id: 3,
                    title: "多功能電商平台",
                    description: "整合購物車、結帳流程、會員系統，開箱即用的完整電商解決方案。",
                    price: 4500,
                    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80",
                    unit: "套"
                },
                {
                    id: 4,
                    title: "SaaS 服務 Landing Page",
                    description: "高轉換率的登陸頁面模板，包含功能介紹、價格表、用戶見證等區塊。",
                    price: 990,
                    imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
                    unit: "套"
                }
            ]);
            setLoading(false);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    const addToCart = async (product) => {
        if (!user) {
            // 未登入則導向登入頁，並帶上回跳資訊
            navigate('/login', { state: { from: location.pathname + location.search } });
            return;
        }
        setAddingToCartId(product.id);
        try {
            const newPost = { 'product_id': product.id, qty: 1 };
            const res = await axios.post(`${BASE_URL}/v2/api/${API_PATH}/cart`, {
                "data": newPost
            });

            addToast(`已將 ${product.title} 加入購物車`, "success");
            window.dispatchEvent(new Event('update-cart'));
        } catch (err) {
            console.error('新增失敗:', err);
            addToast(`加入購物車失敗: ${err.message}`, "error");
        } finally {
            setAddingToCartId(null);
        }

    };

    const viewDetails = (product) => {
        // 使用 window.location 或 Link 組件跳轉，這裡示範簡單的處理
        window.location.href = `#/products/${product.id}`;
    };

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                        精選模板
                    </h2>
                    <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
                        探索我們為您準備的高品質前端模板，加速您的開發流程。
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full"
                            >
                                {/* 圖片區域 */}
                                <div className="relative aspect-video overflow-hidden bg-slate-200">
                                    <img
                                        src={product.imageUrl || FALLBACK_IMAGE}
                                        alt={product.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-white/90 backdrop-blur text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                            {product.category || "熱門"}
                                        </span>
                                    </div>
                                </div>

                                {/* 內容區域 */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 truncate">
                                        {product.title}
                                    </h3>
                                    <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-grow">
                                        {product.description || "這是一個非常棒的產品，值得您細細品味。"}
                                    </p>

                                    <div className="flex items-baseline mb-6">
                                        <span className="text-2xl font-bold text-indigo-600">
                                            ${product.price}
                                        </span>
                                        <span className="ml-2 text-sm text-slate-400">
                                            / {product.unit || "組"}
                                        </span>
                                    </div>

                                    {/* 按鈕區域 */}
                                    <div className="flex gap-3 mt-auto">
                                        <Link
                                            className="flex-1 px-4 py-2 border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors duration-200 flex items-center justify-center"
                                            to={`/products/${product.id}`}
                                        >
                                            查看詳情
                                        </Link>

                                        <button
                                            onClick={() => addToCart(product)}
                                            disabled={addingToCartId === product.id}
                                            className="flex-1 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                        >
                                            {addingToCartId === product.id ? (
                                                <>
                                                    <Rings
                                                        height="20"
                                                        width="20"
                                                        color="#ffffff"
                                                        radius="6"
                                                        ariaLabel="rings-loading"
                                                        wrapperStyle={{}}
                                                        wrapperClass=""
                                                        visible={true}
                                                    />
                                                </>
                                            ) : (
                                                <>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 001-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                                                    </svg>
                                                    加入購物車
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Products;

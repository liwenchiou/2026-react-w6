
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useToast } from "../contexts/ToastContext";
import { useAuth } from "../contexts/AuthContext";
import { Rings } from "react-loader-spinner";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

const ProductDetail = () => {
    const { addToast } = useToast();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [mainImage, setMainImage] = useState("");
    const [isAddingToCart, setIsAddingToCart] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Fallback Mock Data for demo purpose when API is not available or fails
    const mockProducts = {
        "1": {
            id: "1",
            title: "現代化後台管理模板",
            category: "後台管理",
            description: "這是一套功能完整的 Admin Dashboard 模板，基於 React 與 TailwindCSS 開發。包含數據圖表、表格、表單驗證等常用功能。",
            content: "本模板包含以下特色：\n- 響應式設計，完美支援手機與平板\n- 內建深色模式切換\n- 整合 Chart.js 圖表庫\n- 完整的權限管理頁面範例",
            price: 2990,
            origin_price: 3500,
            imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
            imagesUrl: [
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
            ]
        }
    };

    useEffect(() => {
        const getProduct = async () => {
            try {
                // 如果是 mock id，直接使用 mock data
                if (mockProducts[id]) {
                    setProduct(mockProducts[id]);
                    setMainImage(mockProducts[id].imageUrl);
                    setLoading(false);
                    return;
                }

                // 真實 API 呼叫
                const res = await axios.get(`${BASE_URL}/v2/api/${API_PATH}/product/${id}`);
                setProduct(res.data.product);
                setMainImage(res.data.product.imageUrl);
                setLoading(false);
            } catch (error) {
                console.error("取得產品詳情失敗", error);

                // Fallback: 如果 API 失敗，先顯示一個假資料做展示
                // 實際專案中應該顯示錯誤訊息頁面
                setProduct(mockProducts["1"]);
                setMainImage(mockProducts["1"].imageUrl);
                setLoading(false);
            }
        };
        getProduct();
    }, [id]);

    const handleQtyChange = (val) => {
        let newQty = qty + val;
        if (newQty < 1) newQty = 1;
        setQty(newQty);
    };

    const addToCart = async () => {
        if (!user) {
            navigate('/login', { state: { from: location.pathname + location.search } });
            return;
        }
        setIsAddingToCart(true);
        try {
            const newPost = { 'product_id': product.id, qty: Number(qty) };
            await axios.post(`${BASE_URL}/v2/api/${API_PATH}/cart`, {
                "data": newPost
            });
            addToast(`已將 ${qty} 個 "${product.title}" 加入購物車`, "success");
            window.dispatchEvent(new Event('update-cart'));
        } catch (error) {
            console.error("加入購物車失敗", error);
            addToast(`加入購物車失敗: ${error.message}`, "error");
        } finally {
            setIsAddingToCart(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-50">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    if (!product) {
        return <div className="text-center py-20 text-slate-500">找不到該商品</div>;
    }

    return (
        <div className="bg-slate-50 min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* 麵包屑導航 */}
                <nav className="flex text-sm text-slate-500 mb-8" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li>
                            <Link to="/" className="hover:text-indigo-600">首頁</Link>
                        </li>
                        <li>/</li>
                        <li>
                            <Link to="/products" className="hover:text-indigo-600">所有商品</Link>
                        </li>
                        <li>/</li>
                        <li className="text-slate-800 font-medium" aria-current="page">
                            {product.title}
                        </li>
                    </ol>
                </nav>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* 左側：圖片展示 */}
                        <div className="p-6 md:p-8 bg-slate-200/50">
                            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white shadow-sm mb-4 relative group">
                                <img
                                    src={mainImage}
                                    alt={product.title}
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>

                            {/* 縮圖列表 */}
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                <button
                                    onClick={() => setMainImage(product.imageUrl)}
                                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${mainImage === product.imageUrl ? 'border-indigo-600 ring-2 ring-indigo-600/20' : 'border-transparent'}`}
                                >
                                    <img src={product.imageUrl} className="w-full h-full object-cover" alt="Main" />
                                </button>
                                {product.imagesUrl?.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setMainImage(img)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${mainImage === img ? 'border-indigo-600 ring-2 ring-indigo-600/20' : 'border-transparent'}`}
                                    >
                                        <img src={img} className="w-full h-full object-cover" alt={`Thumbnail ${idx}`} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 右側：商品資訊 */}
                        <div className="p-6 md:p-10 flex flex-col h-full">
                            <div className="mb-auto">
                                <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
                                    {product.category}
                                </span>
                                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                                    {product.title}
                                </h1>
                                <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                                    {product.description}
                                </p>

                                {/* 價格區塊 */}
                                <div className="flex items-end gap-4 mb-8 pb-8 border-b border-slate-100">
                                    <span className="text-4xl font-bold text-slate-900">
                                        ${product.price}
                                    </span>
                                    {product.origin_price > product.price && (
                                        <span className="text-xl text-slate-400 line-through mb-1">
                                            ${product.origin_price}
                                        </span>
                                    )}
                                </div>

                                {/* 規格/特色 (模擬) */}
                                <div className="space-y-4 mb-8">
                                    <h4 className="font-bold text-slate-900">商品特色</h4>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {[
                                            "React 18 & TailwindCSS",
                                            "完全響應式設計",
                                            "附贈 Figma 設計檔",
                                            "終身免費更新"
                                        ].map((feature, idx) => (
                                            <li key={idx} className="flex items-center text-slate-600 text-sm">
                                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* 購買操作區 */}
                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    {/* 數量選擇 */}
                                    <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden h-14 sm:w-40">
                                        <button
                                            onClick={() => handleQtyChange(-1)}
                                            className="w-12 h-full flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                                        >
                                            -
                                        </button>
                                        <input
                                            type="number"
                                            value={qty}
                                            readOnly
                                            className="w-full h-full text-center border-none focus:ring-0 text-slate-900 font-bold bg-white"
                                        />
                                        <button
                                            onClick={() => handleQtyChange(1)}
                                            className="w-12 h-full flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* 加入購物車按鈕 */}
                                    <button
                                        onClick={addToCart}
                                        disabled={isAddingToCart}
                                        className="flex-1 h-14 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {isAddingToCart ? (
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
                    </div>
                </div>

                {/* 詳細內容區塊 */}
                <div className="mt-12 bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">商品詳細說明</h3>
                    <div className="prose prose-indigo max-w-none text-slate-600 leading-loose">
                        <p className="whitespace-pre-line">{product.content}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;

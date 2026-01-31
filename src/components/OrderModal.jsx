import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useToast } from '../contexts/ToastContext';

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

const OrderModal = ({ isOpen, onClose, cartData,clearCart }) => {
    const { addToast } = useToast();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            address: '',
            message: '',
        },
    });

    const onSubmit = async (data) => {
        try {
            // 構建訂單資料
            const orderData = {
                data: {
                    user: {
                        name: data.name,
                        email: data.email,
                        tel: data.phone,
                        address: data.address,
                    },
                    message: data.message || '', // 訂單備註
                },
            };

            // 1️⃣ 建立訂單 POST /v2/api/{api_path}/order
            const orderRes = await axios.post(
                `${BASE_URL}/v2/api/${API_PATH}/order`,
                orderData
            );

            console.log('訂單建立響應:', orderRes.data);

            // 根據 API 文件，訂單編號在 orderId 欄位
            const orderId = orderRes.data?.orderId;
            
            if (!orderId) {
                console.error('完整的 API 響應:', orderRes.data);
                throw new Error(`未取得訂單 ID，API 響應: ${JSON.stringify(orderRes.data)}`);
            }

            console.log('取得訂單編號:', orderId);

            // 2️⃣ 執行付款 POST /v2/api/{api_path}/pay/{order_id}
            await axios.post(
                `${BASE_URL}/v2/api/${API_PATH}/pay/${orderId}`
            );

            // 3️⃣ 付款成功，清空購物車
            addToast('訂單已送出並完成付款，感謝您的購買！', 'success');

            try {
                clearCart();
            } catch (err) {
                console.error('清空購物車失敗', err);
            }

            reset();
            onClose();

            // 觸發購物車更新
            window.dispatchEvent(new Event('update-cart'));

            // 可選：導向訂單確認頁或首頁
            // window.location.hash = '#/orders';
        } catch (err) {
            console.error('訂單處理失敗', err);
            const msg = err.response?.data?.message || err.message || '訂單處理失敗';
            addToast(msg, 'error');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-900">寄送資訊</h2>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                    {/* 收件人姓名 */}
                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">
                            姓名 <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            {...register('name', {
                                required: '姓名為必填',
                                minLength: { value: 2, message: '姓名至少 2 字元' },
                                maxLength: { value: 50, message: '姓名最多 50 字元' },
                            })}
                            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${
                                errors.name ? 'border-rose-400' : 'border-slate-200'
                            }`}
                            placeholder="請輸入姓名"
                        />
                        {errors.name && (
                            <p className="text-rose-500 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">
                            Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="email"
                            {...register('email', {
                                required: 'Email 為必填',
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: 'Email 格式不正確',
                                },
                            })}
                            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${
                                errors.email ? 'border-rose-400' : 'border-slate-200'
                            }`}
                            placeholder="example@email.com"
                        />
                        {errors.email && (
                            <p className="text-rose-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* 手機 */}
                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">
                            電話 <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="tel"
                            {...register('phone', {
                                required: '電話為必填',
                                minLength: {
                                    value: 8,
                                    message: '電話必須超過 8 碼',
                                },
                            })}
                            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${
                                errors.phone ? 'border-rose-400' : 'border-slate-200'
                            }`}
                            placeholder="例：0912345678"
                        />
                        {errors.phone && (
                            <p className="text-rose-500 text-sm mt-1">{errors.phone.message}</p>
                        )}
                    </div>

                    {/* 地址 */}
                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">
                            地址 <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                            {...register('address', {
                                required: '地址為必填',
                                minLength: { value: 5, message: '地址至少 5 字元' },
                                maxLength: { value: 200, message: '地址最多 200 字元' },
                            })}
                            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none ${
                                errors.address ? 'border-rose-400' : 'border-slate-200'
                            }`}
                            placeholder="請輸入完整地址"
                            rows={3}
                        />
                        {errors.address && (
                            <p className="text-rose-500 text-sm mt-1">{errors.address.message}</p>
                        )}
                    </div>

                    {/* 留言 */}
                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">
                            留言
                        </label>
                        <textarea
                            {...register('message')}
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                            placeholder="訂單備註（非必填）"
                            rows={2}
                        />
                    </div>
                </form>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-slate-100 flex gap-3 justify-end">
                    <button
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-slate-100 text-slate-700 font-semibold rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-60"
                    >
                        取消
                    </button>
                    <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-60"
                    >
                        {isSubmitting ? '送出中...' : '送出訂單'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderModal;

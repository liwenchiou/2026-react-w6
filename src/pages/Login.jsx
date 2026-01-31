import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const { addToast } = useToast();

    const from = location.state?.from || '/';

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setFocus,
    } = useForm();

    useEffect(() => {
        setFocus('email');
    }, [setFocus]);

    const onSubmit = async (data) => {
        try {
            // 使用 HexSchool 登入 API (管理員登入)
            const res = await axios.post(`${BASE_URL}/v2/admin/signin`, {
                username: data.email,
                password: data.password,
            });

            // 取得 token（Swagger 範例回傳 token）
            // API 回傳結構可能不同，容錯處理各種常見路徑
            const token = res.data?.token || res.data?.data?.token || res.data?.access_token || res.data?.data?.access_token;
            if (!token) {
                // 若找不到 token，將整個回應資料附帶在錯誤中，方便除錯
                console.error('signin response', res.data);
                throw new Error('未取得 token');
            }

            // 登入後把 email 與 token 交給 AuthContext
            await login({ email: data.email }, token);
            addToast('登入成功', 'success');
            navigate(from);
        } catch (err) {
            console.error('登入失敗', err);
            const msg = err.response?.data?.message || err.message || '登入失敗';
            addToast(msg, 'error');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6">登入</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">Email <span className="text-rose-500">*</span></label>
                        <input
                            type="email"
                            {...register('email', {
                                required: 'Email 為必填',
                                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email 格式不正確' },
                            })}
                            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${errors.email ? 'border-rose-400' : 'border-slate-200'}`}
                            placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-rose-500 text-sm mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm text-slate-600 mb-1 font-medium">密碼 <span className="text-rose-500">*</span></label>
                        <input
                            type="password"
                            {...register('password', {
                                required: '密碼為必填',
                                minLength: { value: 6, message: '密碼至少 6 字元' },
                            })}
                            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${errors.password ? 'border-rose-400' : 'border-slate-200'}`}
                            placeholder="至少 6 字元"
                        />
                        {errors.password && <p className="text-rose-500 text-sm mt-1">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold disabled:opacity-60"
                    >
                        {isSubmitting ? '登入中...' : '登入'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;

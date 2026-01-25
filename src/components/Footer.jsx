
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="relative bg-white pt-24 pb-12 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-100 rounded-full blur-[80px] opacity-60"></div>
                <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-violet-50/80 to-transparent"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Brand Section */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link to="/" className="inline-flex items-center gap-2 group">
                            <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 p-2 rounded-xl shadow-lg shadow-violet-200">
                                <span className="text-white flex items-center justify-center w-6 h-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                                </span>
                            </div>
                            <span className="text-2xl font-black tracking-tight text-slate-900 font-poppins">
                                MODERN<span className="text-violet-600">SHOP</span>
                            </span>
                        </Link>
                        <p className="text-slate-500 leading-relaxed font-medium pr-4">
                            我們致力於為您帶來最輕鬆愉快的購物體驗。精選設計師好物，讓生活充滿質感與樂趣。
                        </p>
                        <div className="flex gap-3">
                            {['facebook', 'twitter', 'instagram', 'github'].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:bg-violet-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
                                    <span className="sr-only">{social}</span>
                                    {/* Simple dot for demo */}
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column 1 */}
                    <div className="lg:col-span-2">
                        <h3 className="text-slate-900 font-bold text-lg mb-6">探索</h3>
                        <ul className="space-y-4">
                            {['首頁', '最新商品', '熱銷排行', '特價專區'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-500 hover:text-violet-600 font-medium transition-colors inline-block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div className="lg:col-span-2">
                        <h3 className="text-slate-900 font-bold text-lg mb-6">幫助</h3>
                        <ul className="space-y-4">
                            {['訂單查詢', '退換貨政策', '常見問題', '聯絡我們'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-500 hover:text-violet-600 font-medium transition-colors inline-block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-4">
                        <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100">
                            <h3 className="text-slate-900 font-bold text-lg mb-2">訂閱電子報 🎉</h3>
                            <p className="text-slate-500 text-sm mb-4">
                                搶先獲得最新優惠碼與新品資訊！
                            </p>
                            <form className="flex flex-col gap-3">
                                <input
                                    type="email"
                                    placeholder="您的 Email"
                                    className="bg-white border text-slate-800 border-slate-200 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-violet-200 focus:border-violet-400 outline-none transition-all"
                                />
                                <button className="bg-slate-900 hover:bg-violet-600 text-white font-bold py-3 rounded-2xl text-sm transition-all shadow-lg hover:shadow-violet-200 active:scale-[0.98]">
                                    立即訂閱
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500 font-medium text-center md:text-left">
                        © {new Date().getFullYear()} MODERN SHOP Inc. 保留所有權利。
                    </p>
                    <div className="flex gap-6 text-sm font-medium text-slate-500">
                        <a href="#" className="hover:text-slate-900 transition-colors">隱私權</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">條款</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Cookie</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
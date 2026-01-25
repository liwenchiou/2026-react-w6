
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="pb-20 overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[700px] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6">

                {/* Background Blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-200/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet-200/40 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto text-center space-y-10">
                    <div className="inline-flex items-center gap-2 bg-white border border-violet-100 rounded-full pl-2 pr-4 py-1.5 shadow-sm hover:shadow-md transition-shadow cursor-default animate-bounce-slow">
                        <span className="bg-gradient-to-r from-violet-500 to-sky-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">Update</span>
                        <span className="text-slate-600 text-sm font-medium">React 19 模板全新上架 🚀</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] text-slate-900 pointer-events-none select-none">
                        用最棒的 <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-400 animate-gradient-x">程式碼</span>
                        <br />
                        <span className="relative inline-block mt-2">
                            構建未來
                            <svg className="absolute -bottom-4 left-0 w-full h-4 text-sky-400 opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-lg sm:text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
                        專為開發者打造的高品質 React 模板與 UI 組件庫。
                        <br className="hidden sm:block" />
                        不只好看，程式碼更是乾淨、易讀、好擴充。
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8">
                        <Link
                            to="/products"
                            className="group relative px-8 py-5 bg-slate-900 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                瀏覽所有模板
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-sky-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                    </div>

                    {/* Fun Floating Elements */}
                    <div className="absolute top-1/2 -left-12 lg:-left-24 w-24 h-24 bg-white rounded-3xl shadow-xl rotate-[-12deg] flex items-center justify-center animate-float hidden md:flex border border-slate-50">
                        <span className="text-4xl">⚛️</span>
                    </div>
                    <div className="absolute top-1/3 -right-12 lg:-right-24 w-20 h-20 bg-white rounded-[2rem] shadow-xl rotate-[12deg] flex items-center justify-center animate-float-delayed hidden md:flex border border-slate-50">
                        <span className="text-3xl">�</span>
                    </div>

                    {/* Code Snippet Decoration */}
                    <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl h-24 bg-slate-800 rounded-t-3xl opacity-10 blur-sm -z-10 hidden sm:block"></div>
                </div>
            </section>

            {/* Stats / Trust Section - Bouncy Cards */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 w-full mb-32 relative z-20">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { num: 'Tech', label: '現代化技術棧', color: 'bg-sky-100 text-sky-600' },
                        { num: '500+', label: 'UI 組件', color: 'bg-violet-100 text-violet-600' },
                        { num: 'Clean', label: '極致整潔代碼', color: 'bg-emerald-100 text-emerald-600' },
                        { num: 'TS', label: 'TypeScript 支援', color: 'bg-blue-100 text-blue-600' },
                    ].map((stat, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-lg border border-slate-50 hover:shadow-xl transition-all hover:scale-105 cursor-default text-center">
                            <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-sm font-bold mb-4 ${stat.color}`}>
                                {stat.label}
                            </div>
                            <div className="text-3xl sm:text-4xl font-black text-slate-800">{stat.num}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Categories - Bento Grid Style */}
            <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 w-full mb-32">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                    <div>
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">熱門技術分類</h2>
                        <p className="text-lg text-slate-500 font-medium">從後台系統到 Landing Page，應有盡有</p>
                    </div>
                    <Link to="/products" className="text-violet-600 font-bold hover:text-violet-700 flex items-center gap-2 group text-lg">
                        查看全部
                        <span className="bg-violet-100 p-1 rounded-full group-hover:bg-violet-200 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                        </span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {/* Big Card */}
                    <Link to="/products" className="group relative md:col-span-2 md:row-span-2 overflow-hidden rounded-[2.5rem] bg-slate-900 shadow-md hover:shadow-2xl transition-all duration-500">
                        {/* Tech Image placeholder - Abstract Code/Dashboard */}
                        <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80" alt="Coding" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

                        <div className="absolute inset-x-0 bottom-0 p-10 flex flex-col justify-end items-start h-2/3">
                            <span className="bg-sky-500 text-white font-bold px-4 py-1.5 rounded-full text-sm mb-3 shadow-lg shadow-sky-500/30">Dev Choice</span>
                            <h3 className="text-4xl font-bold text-white mb-2">全能後台管理系統 (Admin)</h3>
                            <p className="text-slate-300 font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 max-w-lg">
                                內建 100+ 頁面範本、圖表組件、權限管理邏輯。基於 Next.js 與 Tailwind CSS 打造。
                            </p>
                        </div>
                    </Link>

                    {/* Small Cards */}
                    {[
                        { title: 'SaaS 形象官網', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', color: 'from-violet-500 to-indigo-500' },
                        { title: '電商 UI 套件', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80', color: 'from-orange-400 to-pink-500' }
                    ].map((cat, idx) => (
                        <Link to="/products" key={idx} className="group relative overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                            <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/10 transition-colors" />
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-sm text-center">
                                    <h3 className="text-xl font-bold text-slate-800">{cat.title}</h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Why Us - Playful Icons */}
            <section className="bg-white py-24 rounded-t-[3rem] sm:rounded-t-[5rem] shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.05)] border-t border-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6">為什麼開發者都選我們？</h2>
                        <p className="text-xl text-slate-500 font-medium">節省您 80% 的開發時間，讓您專注於核心業務邏輯。</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: "乾淨架構", desc: "嚴格遵循 ESLint 規範，目錄結構清晰（MVVM/Feature-based），接手維護超輕鬆。", icon: "🧹", bg: "bg-emerald-50" },
                            { title: "高度可訂製", desc: "基於 Tailwind CSS，所有樣式皆可透過 Utility Classes 快速修改，不再被框架綁架。", icon: "🎨", bg: "bg-violet-50" },
                            { title: "長期更新", desc: "隨著 React/Next.js 版本迭代，我們持續更新模板，確保技術棧永不落伍。", icon: "�", bg: "bg-sky-50" }
                        ].map((feat, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group">
                                <div className={`w-28 h-28 ${feat.bg} rounded-[2rem] flex items-center justify-center text-5xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-sm`}>
                                    {feat.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feat.title}</h3>
                                <p className="text-slate-500 leading-relaxed text-lg max-w-xs">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="bg-white pb-24">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full">
                    <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-20 text-center relative overflow-hidden shadow-2xl">
                        {/* Decorations */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600 rounded-full blur-[80px] opacity-40 translate-x-1/3 -translate-y-1/3"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500 rounded-full blur-[80px] opacity-40 -translate-x-1/3 translate-y-1/3"></div>

                        <div className="relative z-10 space-y-8">
                            <h2 className="text-3xl sm:text-5xl font-black text-white">加入開發者社群</h2>
                            <p className="text-slate-300 text-xl max-w-2xl mx-auto">
                                訂閱我們的技術週報，獲取最新 <span className="text-sky-400 font-bold">React</span> 生態系趨勢與獨家優惠碼。
                            </p>

                            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                                <input
                                    type="email"
                                    placeholder="輸入您的 Email"
                                    className="flex-1 bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-2xl px-6 py-4 outline-none focus:bg-white/20 transition-colors"
                                />
                                <button className="bg-white text-slate-900 font-bold px-8 py-4 rounded-2xl hover:bg-violet-50 transition-colors shadow-lg">
                                    免費訂閱
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
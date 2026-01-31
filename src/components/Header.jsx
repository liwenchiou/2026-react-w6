import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import axios from 'axios';

/**
 * Icons - 使用圓潤風格的線條
 */
const Icons = {
    ShoppingBag: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
    ),
    ShoppingCart: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
    ),
    Search: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    ),
    User: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
    ),
    Menu: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
    ),
    X: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
    ),
    ChevronRight: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
    )
};

const NAV_LINKS = [
    { name: '首頁', href: '/' },
    { name: '所有商品', href: '/products' },
];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const { user, logout } = useAuth();
    const { addToast } = useToast();

    const BASE_URL = import.meta.env.VITE_BASE_URL;
    const API_PATH = import.meta.env.VITE_API_PATH;

    const getCartCount = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/v2/api/${API_PATH}/cart`);
            setCartCount(res.data.data.carts.length);
        } catch (error) {
            console.error("取得購物車數量失敗", error);
        }
    };

    useEffect(() => {
        getCartCount();
        window.addEventListener('update-cart', getCartCount);
        return () => window.removeEventListener('update-cart', getCartCount);
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleSearch = () => setIsSearchOpen(!isSearchOpen);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-in-out px-4 sm:px-6 lg:px-8 py-4 ${isScrolled ? 'pt-4' : 'pt-6'}`}
        >
            {/* Pill Shape Container */}
            <div
                className={`mx-auto max-w-7xl rounded-3xl transition-all duration-300 border ${isScrolled || isMenuOpen
                        ? 'bg-white/90 backdrop-blur-xl shadow-lg border-white/50 py-2'
                        : 'bg-white/70 backdrop-blur-lg shadow-sm border-white/30 py-3'
                    }`}
            >
                <div className="px-6 flex justify-between items-center">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
                        <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 p-2 rounded-2xl shadow-lg shadow-violet-200 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3">
                            <span className="text-white flex items-center justify-center w-6 h-6">
                                <Icons.ShoppingBag />
                            </span>
                        </div>
                        <span className="text-xl font-black tracking-tight text-slate-800 hidden sm:block font-poppins">
                            MODERN<span className="text-violet-600">SHOP</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.name}
                                className="px-5 py-2.5 rounded-full text-sm font-bold text-slate-600 hover:text-violet-700 hover:bg-violet-50 transition-all duration-200 relative group"
                                to={link.href}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Search */}
                        <div className="flex items-center bg-slate-100 rounded-full pl-2 pr-1 py-1 group focus-within:ring-2 focus-within:ring-violet-200 focus-within:bg-white transition-all">
                            <div className={`overflow-hidden transition-all duration-300 flex items-center ${isSearchOpen ? 'w-32 sm:w-48 opacity-100 ml-2' : 'w-0 opacity-0'}`}>
                                <input
                                    type="text"
                                    placeholder="搜尋好物..."
                                    className="w-full bg-transparent border-none text-slate-700 placeholder-slate-400 text-sm outline-none font-medium"
                                />
                            </div>
                            <button
                                onClick={toggleSearch}
                                className={`p-2 rounded-full transition-colors ${isSearchOpen ? 'text-slate-400 hover:text-slate-600' : 'text-slate-500 group-hover:text-violet-600'}`}
                            >
                                {isSearchOpen ? <Icons.X /> : <Icons.Search />}
                            </button>
                        </div>

                        {/* Cart */}
                        <Link
                            to="/cart"
                            className="relative p-3 rounded-full text-slate-600 hover:bg-violet-100/50 hover:text-violet-700 transition-all duration-200"
                        >
                            <Icons.ShoppingCart />
                            {cartCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* User / Logout */}
                        {user ? (
                            <div className="flex items-center gap-2 px-2">
                                <span className="text-sm text-slate-700 hidden sm:inline">{user.email}</span>
                                <button
                                    onClick={() => {
                                        logout();
                                        addToast('已登出', 'info');
                                    }}
                                    className="px-3 py-2 text-sm bg-slate-100 rounded-full hover:bg-slate-200 text-slate-700"
                                >
                                    登出
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors">
                                <Icons.User />
                            </Link>
                        )}
                        {/* Hamburger */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-3 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                            {isMenuOpen ? <Icons.X /> : <Icons.Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div
                className={`lg:hidden absolute top-full left-0 w-full px-4 overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-[600px] opacity-100 translate-y-2' : 'max-h-0 opacity-0 -translate-y-4 pointer-events-none'}`}
            >
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-violet-200/50 border border-white/50 p-4 space-y-2 mt-2">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-700 font-bold hover:bg-violet-50 hover:text-violet-700 transition-all"
                        >
                            <span className="flex items-center gap-3">
                                {link.href === '/' ? <span className="text-violet-500"><Icons.ShoppingBag /></span> : <span className="text-orange-500"><Icons.Search /></span>}
                                {link.name}
                            </span>
                            <Icons.ChevronRight />
                        </Link>
                    ))}

                    <div className="my-2 border-t border-slate-100 mx-4"></div>

                    {user ? (
                        <div className="flex w-full items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-700 font-bold">
                            <div className="flex items-center gap-3">
                                <span className="text-pink-500"><Icons.User /></span>
                                <div className="flex flex-col text-sm">
                                    <span className="font-bold text-slate-800">{user.email}</span>
                                    <span className="text-slate-500">我的帳戶</span>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    logout();
                                    addToast('已登出', 'info');
                                    setIsMenuOpen(false);
                                }}
                                className="px-3 py-2 rounded-lg bg-slate-100 text-sm text-slate-700"
                            >
                                登出
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex w-full items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-700 font-bold hover:bg-violet-50 hover:text-violet-700 transition-all"
                        >
                            <span className="flex items-center gap-3">
                                <span className="text-pink-500"><Icons.User /></span>
                                我的帳戶
                            </span>
                            <Icons.ChevronRight />
                        </Link>
                    )}

                    <Link
                        to="/products"
                        onClick={() => setIsMenuOpen(false)}
                        className="mt-4 flex w-full items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-violet-200 active:scale-[0.98] transition-all"
                    >
                        立即選購好物
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
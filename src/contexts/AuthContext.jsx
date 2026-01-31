import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const raw = localStorage.getItem('app_user');
        const token = localStorage.getItem('app_token');
        // 優先設定 token（若有），確保 axios header 可用
        if (token) {
            axios.defaults.headers.common.Authorization = token;
        }
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                setUser(parsed);
            } catch (e) {
                setUser(null);
            }
        }
    }, []);

    const login = async (userInfo, token) => {
        // userInfo: user object（至少包含 email）; token: auth token string
        if (token) {
            // 儲存 token 並設定 axios header
            localStorage.setItem('app_token', token);
            axios.defaults.headers.common.Authorization = token;
            
            // 直接儲存 userInfo（跳過 /user/check 驗證）
            if (userInfo) {
                setUser(userInfo);
                localStorage.setItem('app_user', JSON.stringify(userInfo));
            } else {
                // 若沒有 userInfo，存一個最小化的 user object
                const minimalUser = { token };
                setUser(minimalUser);
                localStorage.setItem('app_user', JSON.stringify(minimalUser));
            }
            return userInfo || { token };
        }

        // 沒有 token 時只儲存 userInfo
        setUser(userInfo);
        if (userInfo) localStorage.setItem('app_user', JSON.stringify(userInfo));
        return userInfo || null;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('app_user');
        localStorage.removeItem('app_token');
        delete axios.defaults.headers.common.Authorization;
        // 回到首頁 (hash router)
        window.location.hash = '#/';
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};

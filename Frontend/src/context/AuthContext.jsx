import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [adminUser, setAdminUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing sessions
        const storedUser = localStorage.getItem('user');
        const storedAdmin = localStorage.getItem('admin_user');

        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error("Failed to parse stored user", error);
                localStorage.removeItem('user');
            }
        }

        if (storedAdmin) {
            try {
                setAdminUser(JSON.parse(storedAdmin));
            } catch (error) {
                console.error("Failed to parse stored admin", error);
                localStorage.removeItem('admin_user');
            }
        }

        setLoading(false);
    }, []);

    const loginUser = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const loginAdmin = (adminData) => {
        setAdminUser(adminData);
        localStorage.setItem('admin_user', JSON.stringify(adminData));
    };

    const logoutUser = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const logoutAdmin = () => {
        setAdminUser(null);
        localStorage.removeItem('admin_user');
    };

    return (
        <AuthContext.Provider value={{
            user,
            adminUser,
            loginUser,
            loginAdmin,
            logoutUser,
            logoutAdmin,
            loading
        }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

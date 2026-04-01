import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const res = await fetch('http://localhost:5000/api/auth', {
                        headers: {
                            'x-auth-token': token,
                        },
                    });
                    const data = await res.json();
                    if (res.ok) {
                        setUser(data);
                    } else {
                        localStorage.removeItem('token');
                    }
                } catch (err) {
                    console.error(err);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        };

        checkLoggedIn();
    }, []);

    const login = async (email, password) => {
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (res.ok) {
            localStorage.setItem('token', data.token);
            // Fetch user data immediately
            const userRes = await fetch('http://localhost:5000/api/auth', {
                headers: { 'x-auth-token': data.token },
            });
            const userData = await userRes.json();
            setUser(userData);
            return { success: true };
        } else {
            return { success: false, msg: data.errors[0].msg };
        }
    };

    const register = async (formData) => {
        const res = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (res.ok) {
            localStorage.setItem('token', data.token);
            const userRes = await fetch('http://localhost:5000/api/auth', {
                headers: { 'x-auth-token': data.token },
            });
            const userData = await userRes.json();
            setUser(userData);
            return { success: true };
        } else {
            return { success: false, msg: data.errors ? data.errors[0].msg : 'Registration failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

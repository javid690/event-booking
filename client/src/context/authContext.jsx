import React, { createContext, useEffect, useState } from 'react';
import api from '../utils/axios';

export const AuthContext = createContext();
// error formite
const formatAuthError = (error, fallback) => {
    const data = error.response?.data || { message: fallback };

    if (data.needsVerification || data.message?.toLowerCase().includes('not verified')) {
        return { ...data, needsVerification: true };
    }

    return data;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        setLoading(false);
    }, []);


    // regiter function

    const register = async (name, email, password) => {
        try {
            const { data } = await api.post('/auth/register', {
                name,
                email,
                password,
            });

            return data;
        } catch (error) {
            console.error('Registration Error:', error);
            throw formatAuthError(error, 'Registration failed');
        }
    };
    // login function
    const login = async (email, password) => {
        try {
            const { data } = await api.post('/auth/login', {
                email,
                password,
            });

            setUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            localStorage.setItem('token', data.token);

            return data;
        } catch (error) {
            console.error('Login Error:', error);
            throw formatAuthError(error, 'Login failed');
        }
    };
    // otp verifiy
    const verifyOTP = async (email, otp) => {
        try {
            const { data } = await api.post('/auth/verify-otp', {
                email,
                otp,
            });

            setUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            localStorage.setItem('token', data.token);

            return data;
        } catch (error) {
            console.error('OTP Verification Error:', error);
            throw formatAuthError(error, 'OTP verification failed');
        }
    };
    // logout function
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                verifyOTP,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// src/pages/AuthPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../apiConfig';

const AuthPage = ({ setIsLoggedIn }) => { 
    const [isLoginView, setIsLoginView] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const endpoint = isLoginView ? '/login' : '/signUp';
        const url = `${API_BASE_URL}${endpoint}`;

        const body = {
            email: formData.email,
            password: formData.password,
            isAdmin: role === 'admin'
        };

        if (!isLoginView) {
            body.name = formData.name;
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'An error occurred.');
            }

            if (isLoginView) {
                // ✨ FIX: Add a check to ensure user data and ID are present in the response
                if (data.token && data.user && data.user._id) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('userId', data.user._id);

                    if (typeof setIsLoggedIn === 'function') {
                        setIsLoggedIn(true); 
                    }
                    
                    navigate('/profile'); 
                } else {
                    // This error will appear if the backend response is missing data
                    throw new Error("Login failed: Response from server is missing user data.");
                }
            } else {
                window.alert('Signup successful! Please log in.');
                setIsLoginView(true);
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const toggleView = () => {
        setIsLoginView(!isLoginView);
        setError('');
        setFormData({ name: '', email: '', password: '' });
        setRole('user');
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-100px)] bg-gray-50/20 px-4">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-xl backdrop-blur-md bg-opacity-40">
                <h2 className="text-3xl font-bold text-center text-gray-800">
                    {isLoginView ? 'Login to Your Account' : 'Create an Account'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLoginView && (
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text" name="name" value={formData.name} onChange={handleInputChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email" name="email" value={formData.email} onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                            required
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password" name="password" value={formData.password} onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="role" className="block mb-2 text-sm font-medium text-gray-700">Role</label>
                        <select
                            id="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    {error && <p className="text-red-600 text-sm text-center font-semibold">{error}</p>}

                    <button type="submit" disabled={loading} className="w-full py-3 text-lg font-semibold text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400">
                        {loading ? 'Processing...' : (isLoginView ? 'Login' : 'Sign Up')}
                    </button>
                </form>
                <div className="text-center text-gray-700">
                    <button onClick={toggleView} className="text-orange-600 hover:underline font-medium">
                        {isLoginView ? 'Need an account? Sign Up' : 'Already have an account? Login'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
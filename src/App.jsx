// src/App.jsx

import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';

// Import Your Pages & Components
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage'; // 👈 Import the new page
import Navbar from './components/Navbar';

function AppContent() {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setIsLoggedIn(false);
        setCartItems([]); // Clear cart on logout
        navigate('/'); // Redirect to home page
    };

    const handleAddToCart = (productToAdd) => {
        setCartItems((prevItems) => {
            const itemExists = prevItems.find((item) => item._id === productToAdd._id);
            if (itemExists) {
                return prevItems.map((item) =>
                    item._id === productToAdd._id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...prevItems, { ...productToAdd, qty: 1 }];
        });
    };

    const handleRemoveFromCart = (productToRemove) => {
        setCartItems((prevItems) => prevItems.filter((item) => item._id !== productToRemove._id));
    };

    return (
        <div className="bg-orange-50 min-h-screen font-sans">
            <Navbar
                isLoggedIn={isLoggedIn}
                onLogout={handleLogout}
                cartCount={cartItems.reduce((total, item) => total + item.qty, 0)}
            />
            <main className="pt-4">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/auth" element={<AuthPage setIsLoggedIn={setIsLoggedIn} />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route
                        path="/cart"
                        element={<CartPage cartItems={cartItems} onRemove={handleRemoveFromCart} isLoggedIn={isLoggedIn} />}
                    />
                    
                    <Route
                        path="/product/:id"
                        element={<ProductDetailPage onAddToCart={handleAddToCart} isLoggedIn={isLoggedIn} />}
                    />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
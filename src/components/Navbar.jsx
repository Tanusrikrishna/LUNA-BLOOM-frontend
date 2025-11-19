// src/components/Navbar.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Navbar({ cartCount, isLoggedIn, onLogout }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleProfileClick = () => {
        navigate("/profile");
        setIsMenuOpen(false); // Close menu after navigating
    };

    const handleLogoutClick = () => {
        onLogout();
        setIsMenuOpen(false); // Close menu after logging out
    };

    return (
        <nav className="bg-white/60 backdrop-blur-md shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
            <Link to="/" className="text-2xl font-bold text-orange-600">LunaBloom 🌸</Link>

            <div className="flex items-center gap-6">
                <Link to="/cart" className="relative">
                    <span className="text-2xl">🛒</span>
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                            {cartCount}
                        </span>
                    )}
                </Link>

                {isLoggedIn ? (
                    <div className="relative">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="bg-orange-100 px-3 py-2 rounded-lg text-lg">
                            👤
                        </button>
                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute right-0 mt-2 w-48 bg-white shadow-xl rounded-lg text-left overflow-hidden z-30" // Increased z-index
                                >
                                    <button
                                        onClick={handleProfileClick}
                                        className="block w-full px-4 py-2 text-gray-700 hover:bg-orange-50 text-left"
                                    >
                                        Profile Details
                                    </button>
                                    <button
                                        onClick={handleLogoutClick}
                                        className="block w-full px-4 py-2 text-red-500 hover:bg-orange-50 text-left"
                                    >
                                        Logout
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ) : (
                    <Link to="/auth" className="text-orange-600 font-semibold hover:text-orange-800">Login</Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
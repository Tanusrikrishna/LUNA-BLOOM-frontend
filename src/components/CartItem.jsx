// src/components/CartItem.jsx

import React from 'react';
import { motion } from 'framer-motion';
import API_BASE_URL from '../apiConfig';

const CartItem = ({ item, onRemove }) => {
    const imageUrl = `${API_BASE_URL}/${item.productImage.replace(/\\/g, '/')}`;
    
    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md rounded-lg shadow-md"
        >
            <div className="flex items-center gap-4">
                <img src={imageUrl} alt={item.name} className="w-20 h-20 rounded-md object-cover" />
                <div>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-gray-600">${item.price} x {item.qty}</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <p className="font-semibold text-lg">${(item.price * item.qty).toFixed(2)}</p>
                <button 
                    onClick={() => onRemove(item)} 
                    className="text-red-500 hover:text-red-700 text-2xl"
                >
                    &times;
                </button>
            </div>
        </motion.div>
    );
};

export default CartItem;
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import API_BASE_URL from '../apiConfig';

const ProductCard = ({ product, onEdit, onDelete }) => {
    const showAdminActions = onEdit && onDelete;
    const imageUrl = `${API_BASE_URL}/${product.productImage.replace(/\\/g, '/')}`;

    // This is the horizontal layout for the Profile Page
    if (showAdminActions) {
        return (
            <motion.div
                layout
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md rounded-lg shadow-md"
            >
                <div className="flex items-center gap-4">
                    <img src={imageUrl} alt={product.name} className="w-24 h-24 rounded-md object-cover" />
                    <div>
                        <h3 className="font-bold text-lg">{product.name}</h3>
                        <p className="text-gray-600">${product.price}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    {/* These buttons now correctly call the functions from ProfilePage */}
                    <button onClick={() => onEdit(product)} className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-600">✏️ Edit</button>
                    <button onClick={() => onDelete(product._id)} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600">🗑️ Delete</button>
                </div>
            </motion.div>
        );
    }

    // This is the original card style for the public-facing HomePage
    return (
        <motion.div
            className="bg-gradient-to-br from-orange-50 to-rose-100 shadow-lg rounded-2xl overflow-hidden flex flex-col group"
            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
        >
            <div className="w-full h-56 overflow-hidden">
                <img src={imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
            </div>
            <div className="p-5 flex-grow flex flex-col">
                <h3 className="font-bold text-xl text-gray-800">{product.name}</h3>
                <p className="text-orange-600 font-semibold text-lg mt-1">${product.price}</p>
                <p className="text-gray-500 text-sm mt-2 flex-grow">{product.description.substring(0, 60)}...</p>
                <Link
                    to={`/product/${product._id}`}
                    className="mt-4 block text-center w-full bg-transparent border-2 border-orange-500 text-orange-600 font-bold py-2 rounded-lg hover:bg-orange-500 hover:text-white"
                >
                    View Details
                </Link>
            </div>
        </motion.div>
    );
};

export default ProductCard;
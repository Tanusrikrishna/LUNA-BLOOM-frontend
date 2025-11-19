import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import API_BASE_URL from '../apiConfig';

const ProductDetailPage = ({ onAddToCart, isLoggedIn }) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { id } = useParams(); // Gets the product ID from the URL (e.g., /product/123)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`${API_BASE_URL}/products/${id}`);
                setProduct(data);
            } catch (err) {
                setError('Could not find the requested product.');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]); // Re-run this effect if the ID in the URL changes

    const handleAddToCartClick = () => {
        if (!isLoggedIn) {
            window.alert("Please log in to add items to your cart.");
            return;
        }
        onAddToCart(product);
        window.alert(`"${product.name}" has been added to your cart!`);
    };

    if (loading) {
        return <p className="text-center mt-10 text-lg text-gray-700">Loading Product...</p>;
    }

    if (error) {
        return (
            <div className="text-center mt-10">
                <p className="text-xl text-red-600">{error}</p>
                <Link to="/" className="text-orange-600 hover:underline mt-4 inline-block">
                    &larr; Go back home
                </Link>
            </div>
        );
    }
    
    if (!product) return null; // Don't render anything if there's no product data

    const imageUrl = `${API_BASE_URL}/${product.productImage.replace(/\\/g, '/')}`;

    return (
        <motion.div
            className="container mx-auto p-4 md:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start max-w-5xl mx-auto">
                {/* Image Section */}
                <motion.div 
                    whileHover={{ scale: 1.02 }} 
                    className="rounded-lg overflow-hidden shadow-xl"
                >
                    <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
                </motion.div>

                {/* Details Section */}
                <div className="flex flex-col gap-4">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-800">{product.name}</h1>
                    <p className="text-3xl font-semibold text-orange-600">${product.price}</p>
                    <p className="bg-orange-100 text-orange-800 text-sm font-medium px-3 py-1 rounded-full self-start">
                        {product.category}
                    </p>
                    <p className="text-gray-600 leading-relaxed mt-4">{product.description}</p>
                    <p className="text-sm text-gray-500 mt-2">
                        {product.countInStock > 0 
                            ? `${product.countInStock} items in stock` 
                            : 'Currently out of stock'}
                    </p>
                    <button
                        onClick={handleAddToCartClick}
                        disabled={product.countInStock === 0}
                        className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg text-lg w-full md:w-auto transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
            
            <Link to="/" className="text-orange-600 hover:underline mt-12 inline-block">
                &larr; Back to all products
            </Link>
        </motion.div>
    );
};

export default ProductDetailPage;
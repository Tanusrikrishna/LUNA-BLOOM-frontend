// src/pages/HomePage.jsx

import React, { useState, useEffect } from 'react';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import API_BASE_URL from '../apiConfig';

const HomePage = ({ onAddToCart }) => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`${API_BASE_URL}/products`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch products. Please try again later.");
                }

                const data = await response.json();
                const productsArray = data.products || [];
                setProducts(productsArray);
                setFilteredProducts(productsArray);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleSearch = (searchTerm) => {
        if (!searchTerm) {
            setFilteredProducts(products);
            return;
        }
        const lowercasedTerm = searchTerm.toLowerCase();
        const results = products.filter(product =>
            (product.name && product.name.toLowerCase().includes(lowercasedTerm)) ||
            (product.category && product.category.toLowerCase().includes(lowercasedTerm))
        );
        setFilteredProducts(results);
    };

    if (loading) return <div className="text-center py-20 text-xl">Loading products...</div>;
    if (error) return <div className="text-center py-20 text-xl text-red-600">Error: {error}</div>;

    return (
        <div className="container mx-auto p-4 space-y-12">
            <HeroSlider />
            <section>
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">OUR PRODUCTS</h2>
                
                <div className="mb-8 max-w-lg mx-auto">
                    <SearchBar onSearch={handleSearch} />
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                // onAddToCart={onAddToCart} // Removed from HomePage, now only on ProductDetailPage
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-600 text-xl">No products found.</p>
                )}
            </section>
        </div>
    );
};

export default HomePage;
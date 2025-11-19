import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import API_BASE_URL from "../apiConfig";
import ProfileDetails from "../components/ProfileDetails";
import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";

const ProfilePage = () => {
    const [user, setUser] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showProductForm, setShowProductForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const token = localStorage.getItem("token");

    const fetchData = useCallback(async () => {
        if (!token) {
            setLoading(false);
            setError("You are not logged in. Please log in to view your profile.");
            return;
        }
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const userId = localStorage.getItem("userId");

            if (!userId) {
                throw new Error("User ID not found in storage. Please log in again.");
            }

            const userRes = await axios.get(`${API_BASE_URL}/user/${userId}`, config);
            setUser(userRes.data.user || userRes.data);

            const productsRes = await axios.get(`${API_BASE_URL}/myproducts`, config);
            setProducts(productsRes.data.products || productsRes.data);
            
            setError("");
        } catch (err) {
            console.error("Failed to fetch profile data:", err);
            setError(err.response?.data?.message || "Could not load profile data.");
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // ✨ FIX: Restored the logic for these handler functions
    const handleProductSaved = () => {
        setShowProductForm(false);
        setEditingProduct(null);
        fetchData(); // Re-fetch data to show the new/updated product
    };

    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setShowProductForm(true);
    };

    const handleDeleteProduct = async (productId) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(`${API_BASE_URL}/products/${productId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                window.alert("Product deleted successfully!");
                fetchData(); // Re-fetch data to update the list
            } catch (err) {
                window.alert(err.response?.data?.message || "Failed to delete product.");
            }
        }
    };

    if (loading) return <p className="text-center mt-10 text-lg">Loading Profile...</p>;
    
    if (error) return <p className="text-center mt-10 text-red-600 font-semibold">{error}</p>;

    return (
        <div className="container mx-auto p-4 max-w-5xl">
            <ProfileDetails user={user} onUserUpdate={setUser} token={token} />
            
            <div className="my-10 border-b border-orange-200"></div>

            <div className="w-full">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-orange-700">Your Products</h2>
                    <button
                        onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-5 rounded-lg shadow-md"
                    >
                        + Add Product
                    </button>
                </div>
                <ProductList
                    products={products}
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                />
            </div>

            {showProductForm && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
                    <div className="relative">
                        <ProductForm onSuccess={handleProductSaved} existingProduct={editingProduct} />
                        <button onClick={() => setShowProductForm(false)} className="absolute -top-2 -right-2 text-white bg-red-500 rounded-full h-8 w-8">&times;</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
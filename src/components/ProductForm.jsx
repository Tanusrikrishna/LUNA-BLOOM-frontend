import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import API_BASE_URL from "../apiConfig";

const ProductForm = ({ onSuccess, existingProduct = null }) => {
    const [form, setForm] = useState(
        existingProduct || {
            name: "",
            description: "",
            price: "",
            category: "Dresses", // Default category
            countInStock: "",
            productImage: "",
        }
    );

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleFile = (e) => setForm({ ...form, productImage: e.target.files[0] });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(form).forEach((key) => formData.append(key, form[key]));

        try {
            const token = localStorage.getItem("token");
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            if (existingProduct) {
                await axios.put(`${API_BASE_URL}/products/${existingProduct._id}`, formData, config);
                window.alert("Product updated successfully!"); // ✨ ADDED ALERT
            } else {
                await axios.post(`${API_BASE_URL}/products`, formData, config);
                window.alert("Product added successfully!"); // ✨ ADDED ALERT
            }
            onSuccess(); // This closes the modal and refreshes the list
        } catch (err) {
            // ✨ ADDED ALERT for errors
            window.alert(err.response?.data?.message || "An error occurred while saving the product.");
        }
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="bg-white/70 backdrop-blur-md shadow-lg p-6 rounded-2xl w-full max-w-md mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <h2 className="text-xl font-semibold text-orange-700 mb-4">
                {existingProduct ? "Edit Product" : "Add Product"}
            </h2>

            {/* The message state is no longer needed since we are using alerts */}

            <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name" className="border p-2 mb-3 w-full rounded" required />
            <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price" className="border p-2 mb-3 w-full rounded" required />
            <select name="category" value={form.category} onChange={handleChange} className="border p-2 mb-3 w-full rounded">
                <option value="Dresses">Dresses</option>
                <option value="Tops">Tops</option>
                <option value="Accessories">Accessories</option>
                <option value="Shoes">Shoes</option>
            </select>
            <input name="countInStock" type="number" value={form.countInStock} onChange={handleChange} placeholder="Items in Stock" className="border p-2 mb-3 w-full rounded" required />
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 mb-3 w-full rounded" required />
            <input type="file" name="productImage" onChange={handleFile} className="border p-2 mb-3 w-full rounded" />
            
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg w-full">
                {existingProduct ? "Update Product" : "Add Product"}
            </button>
        </motion.form>
    );
};

export default ProductForm;
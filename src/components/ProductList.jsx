import React from "react";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

const ProductList = ({ products, onEdit, onDelete }) => {
    if (!products || products.length === 0) {
        return <p className="text-center text-gray-500 mt-8">You haven't added any products yet.</p>;
    }

    return (
        // This ensures the horizontal cards are stacked vertically
        <motion.div
            className="flex flex-col space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
        >
            {products.map((p) => (
                <ProductCard
                    key={p._id}
                    product={p}
                    onEdit={onEdit}   // Pass the onEdit function
                    onDelete={onDelete} // Pass the onDelete function
                />
            ))}
        </motion.div>
    );
};

export default ProductList;
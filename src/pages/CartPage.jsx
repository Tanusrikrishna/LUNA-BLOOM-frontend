import React from "react";
import CartItem from "../components/CartItem";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Import Link for the login button

function CartPage({ cartItems, onRemove, isLoggedIn }) {
    // ✨ 1. Check if the user is logged in. If not, show a prompt.
    if (!isLoggedIn) {
        return (
            <motion.div
                className="text-center p-10 max-w-lg mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-2xl font-bold text-orange-600 mb-4">Please Log In</h2>
                <p className="text-gray-600 mb-6">You need to be logged in to view your cart and add items.</p>
                <Link to="/auth" className="bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors">
                    Go to Login Page
                </Link>
            </motion.div>
        );
    }

    // 2. Calculate the total price of all items in the cart
    const totalPrice = cartItems.reduce((price, item) => price + item.qty * item.price, 0).toFixed(2);

    return (
        <motion.div
            className="p-4 md:p-6 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <h2 className="text-3xl font-bold text-orange-600 mb-6">Your Cart 🛒</h2>
            
            {/* 3. Check if the cart is empty */}
            {cartItems.length === 0 ? (
                <p className="text-gray-600 text-center py-8">Your cart is empty.</p>
            ) : (
                <>
                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <CartItem key={item._id} item={item} onRemove={onRemove} />
                        ))}
                    </div>
                    
                    {/* 4. Display the total price and checkout button */}
                    <div className="mt-8 pt-4 border-t-2 border-orange-200 text-right">
                        <h3 className="text-2xl font-bold text-gray-800">Total: ${totalPrice}</h3>
                        <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </motion.div>
    );
}

export default CartPage;
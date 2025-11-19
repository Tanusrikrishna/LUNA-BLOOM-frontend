import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import API_BASE_URL from "../apiConfig";

const ProfileDetails = ({ user, onUserUpdate, token }) => {
    const [isEditing, setIsEditing] = useState(false);

    // ✨ FIX 1: Safely initialize the form state.
    // This uses the user's data if it exists, otherwise it falls back to empty strings.
    // This completely fixes the "uncontrolled input" error.
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: ""
    });

    const [loading, setLoading] = useState(false);

    // This effect keeps the form in sync if the user data changes from the parent
    useEffect(() => {
        if (user) {
            setForm({
                name: user.name,
                email: user.email,
                password: "", // Always keep the password field blank for security
            });
        }
    }, [user]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleUpdate = async () => {
        // ✨ FIX 2: Add a "guard clause".
        // This check prevents the API call if the user ID is missing.
        if (!user?._id) {
            window.alert("Cannot update profile: User ID is missing.");
            return;
        }

        setLoading(true);
        try {
            const payload = { ...form };
            if (!payload.password) delete payload.password;

            const config = { headers: { Authorization: `Bearer ${token}` } };
            
            const { data } = await axios.put(`${API_BASE_URL}/user/${user._id}`, payload, config);
            
            onUserUpdate?.(data.user || data);
            
            window.alert("Profile updated successfully!");
            setIsEditing(false);
        } catch (err) {
            console.error("Error updating profile:", err);
            window.alert(err.response?.data?.message || "Error updating profile.");
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return <p className="text-center text-gray-500">Loading user data...</p>;
    }

    return (
        <motion.div
            className="bg-white/70 backdrop-blur-md shadow-lg p-8 rounded-2xl w-full max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <h2 className="text-3xl font-bold text-orange-700 mb-6">Profile Details</h2>
            
            {!isEditing ? (
                <div className="space-y-4 text-lg">
                    <p><strong>Name:</strong> <span className="text-gray-700">{user.name}</span></p>
                    <p><strong>Email:</strong> <span className="text-gray-700">{user.email}</span></p>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg transition-all"
                    >
                        Edit Profile
                    </button>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    <input name="name" value={form.name} onChange={handleChange} className="border p-3 text-lg rounded-md" />
                    <input name="email" value={form.email} onChange={handleChange} className="border p-3 text-lg rounded-md" />
                    <input name="password" value={form.password} onChange={handleChange} placeholder="New Password (optional)" type="password" className="border p-3 text-lg rounded-md" />
                    <div className="flex gap-3 mt-2">
                        <button onClick={handleUpdate} disabled={loading} className={`bg-green-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-600 ${loading ? "opacity-70" : ""}`}>
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                        <button onClick={() => setIsEditing(false)} className="bg-gray-400 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-500">
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default ProfileDetails;
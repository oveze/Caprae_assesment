import React, { useState } from "react";

const Signup = ({ onSignupComplete }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !role) {
      alert("Please enter your name and select a role");
      return;
    }
    // You can send signup data to backend here
    onSignupComplete(role); // Pass role back to App
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full border p-2 rounded"
          />
          <div>
            <p className="mb-2 font-semibold">I am a:</p>
            <div className="flex gap-4">
              <label className={`cursor-pointer px-4 py-2 rounded border ${role === 'buyer' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                <input
                  type="radio"
                  name="role"
                  value="buyer"
                  checked={role === "buyer"}
                  onChange={() => setRole("buyer")}
                  className="hidden"
                />
                Buyer
              </label>
              <label className={`cursor-pointer px-4 py-2 rounded border ${role === 'seller' ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                <input
                  type="radio"
                  name="role"
                  value="seller"
                  checked={role === "seller"}
                  onChange={() => setRole("seller")}
                  className="hidden"
                />
                Seller
              </label>
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;

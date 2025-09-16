import React from 'react';
import { useOrder } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';

function CartSummary() {
  const { cart, setCart } = useOrder();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleRemove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-pink-100 flex flex-col items-center py-8">
      <div className="bg-white/90 rounded-2xl shadow-xl px-8 py-6 w-full max-w-2xl mb-8">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800 tracking-tight drop-shadow">Your Cart</h1>
        <div className="w-full space-y-4 mb-6">
          {cart.length === 0 ? (
            <div className="text-gray-400 text-center">Your cart is empty.</div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center bg-gradient-to-r from-white to-gray-100 rounded-xl p-4 shadow-md relative">
                <div>
                  <div className="font-semibold text-lg text-gray-800">{item.name}</div>
                  <div className="text-gray-500 text-sm">Qty: {item.quantity}</div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="font-semibold text-lg text-green-700">₹{item.price * item.quantity}</div>
                  <button
                    className="ml-2 text-red-500 hover:text-red-700 text-xl font-bold focus:outline-none"
                    title="Remove"
                    onClick={() => handleRemove(item.id)}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="w-full flex justify-between items-center border-t pt-4 mb-4 bg-gradient-to-r from-green-100 to-green-200 rounded-xl px-4 py-2">
          <span className="font-bold text-xl text-gray-700">Total:</span>
          <span className="font-bold text-xl text-green-700">₹{total}</span>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mt-4">
          <button
            className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 rounded-xl font-bold text-lg shadow hover:from-gray-300 hover:to-gray-400 transition-all duration-200"
            onClick={() => navigate('/menu')}
          >
            Back to Menu
          </button>
          <button
            className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-xl font-bold text-lg shadow-lg hover:from-green-500 hover:to-green-700 transition-all duration-200 disabled:opacity-50"
            disabled={cart.length === 0}
            onClick={() => navigate('/qr')}
          >
            Generate QR Code
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartSummary; 
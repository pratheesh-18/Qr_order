import React from 'react';
import { useOrder } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';

function QRCodePage() {
  const { cart, setCart } = useOrder();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Prepare data for QR code
  const qrData = JSON.stringify({
    items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
    total,
  });

  const handleNewOrder = () => {
    setCart([]);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-green-50 to-yellow-50 flex flex-col items-center py-8">
      <div className="bg-white/90 rounded-2xl shadow-2xl px-8 py-8 w-full max-w-md flex flex-col items-center mb-8">
        <h1 className="text-3xl font-extrabold mb-4 text-center text-gray-800 tracking-tight drop-shadow">Your Order QR Code</h1>
        <p className="text-center text-blue-600 font-semibold mb-4">Show this QR code to the cashier to complete your order.</p>
        <div className="mb-8 flex justify-center">
          <div className="bg-white p-4 rounded-2xl shadow-xl border-4 border-blue-200">
            <QRCode value={qrData} size={240} className="rounded-xl" />
          </div>
        </div>
        <div className="w-full space-y-2 mb-6">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-gradient-to-r from-white to-gray-100 rounded-lg p-2 shadow">
              <div className="flex items-center space-x-2">
                <span className="inline-block w-7 h-7 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-xl shadow-inner">🍽️</span>
                <span>{item.name} <span className="text-gray-500">x {item.quantity}</span></span>
              </div>
              <div className="font-semibold text-green-700">₹{item.price * item.quantity}</div>
            </div>
          ))}
        </div>
        <div className="w-full flex justify-between items-center border-t pt-4 mb-6">
          <span className="font-bold text-lg">Total:</span>
          <span className="font-bold text-lg text-green-700">₹{total}</span>
        </div>
        <div className="flex flex-col md:flex-row gap-4 w-full">
          <button className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 rounded-xl font-bold text-lg shadow hover:from-gray-300 hover:to-gray-400 transition-all duration-200" onClick={() => navigate('/cart')}>
            Back to Cart
          </button>
          <button className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:from-blue-500 hover:to-blue-700 transition-all duration-200" onClick={handleNewOrder}>
            New Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default QRCodePage;

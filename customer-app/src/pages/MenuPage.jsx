import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import menuItems from '../data/menuItems';

function MenuPage() {
  const { selectedCategory, addToCart } = useOrder();
  const [quantities, setQuantities] = useState({});
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  if (!selectedCategory) {
    return <div className="text-center mt-10 text-red-500">No category selected.</div>;
  }

  const items = menuItems[selectedCategory] || [];

  const handleQuantityChange = (id, value) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, Number(value)) }));
  };

  const handleAddToCart = (item) => {
    const quantity = quantities[item.id] || 1;
    addToCart({ ...item, quantity });
    setQuantities((prev) => ({ ...prev, [item.id]: 1 })); // Reset quantity to 1
    setToastMsg(`${item.name} x${quantity} added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-green-100 py-8 flex flex-col items-center">
      <div className="bg-white/90 rounded-2xl shadow-xl px-8 py-6 w-full max-w-2xl mb-8">
        <h1 className="text-3xl font-extrabold mb-2 text-center text-gray-800 tracking-tight drop-shadow">{selectedCategory} Menu</h1>
        <p className="text-center text-gray-500 mb-6">Select your favorite dishes and add them to your cart!</p>
        <div className="divide-y divide-gray-200">
          {items.map((item, idx) => (
            <div key={item.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-2xl shadow-inner">
                  🍽️
                </div>
                <div>
                  <div className="font-semibold text-lg text-gray-800">{item.name}</div>
                  <div className="text-gray-500">₹{item.price}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 text-lg font-bold"
                  onClick={() => handleQuantityChange(item.id, (quantities[item.id] || 1) - 1)}
                  disabled={(quantities[item.id] || 1) <= 1}
                >-</button>
                <input
                  type="number"
                  min="1"
                  className="w-12 text-center border rounded focus:ring-2 focus:ring-green-300"
                  value={quantities[item.id] || 1}
                  onChange={e => handleQuantityChange(item.id, e.target.value)}
                />
                <button
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 text-lg font-bold"
                  onClick={() => handleQuantityChange(item.id, (quantities[item.id] || 1) + 1)}
                >+</button>
                <button
                  className="ml-4 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 shadow transition-all duration-200 active:scale-95"
                  onClick={() => handleAddToCart(item)}
                >Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showToast && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg text-lg font-semibold animate-fade-in-out z-50">
          {toastMsg}
        </div>
      )}
      <style>{`
        @keyframes fade-in-out {
          0% { opacity: 0; transform: translateY(20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(20px); }
        }
        .animate-fade-in-out {
          animation: fade-in-out 1.5s;
        }
      `}</style>
    </div>
  );
}

export default MenuPage; 
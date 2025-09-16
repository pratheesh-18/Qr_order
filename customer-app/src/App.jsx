import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { OrderProvider, useOrder } from './context/OrderContext';
import MenuPage from './pages/MenuPage';
import CartSummary from './pages/CartSummary';
import QRCodePage from './pages/QRCodePage';

function CategorySelection() {
  const navigate = useNavigate();
  const { setSelectedCategory } = useOrder();

  const handleSelect = (category) => {
    setSelectedCategory(category);
    navigate('/menu');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-yellow-50 to-pink-100">
      <div className="bg-white/80 rounded-3xl shadow-2xl p-10 w-full max-w-md flex flex-col items-center">
        <h1 className="text-4xl font-extrabold mb-10 text-gray-800 tracking-tight text-center drop-shadow">What would you like to order?</h1>
        <div className="grid grid-cols-2 gap-6 w-full">
          <button onClick={() => handleSelect('Veg')} className="flex flex-col items-center justify-center bg-gradient-to-br from-green-200 to-green-400 text-green-900 font-bold py-8 px-4 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-green-300">
            <span className="text-4xl mb-2">🍀</span>
            Veg
          </button>
          <button onClick={() => handleSelect('Non-Veg')} className="flex flex-col items-center justify-center bg-gradient-to-br from-red-200 to-red-400 text-red-900 font-bold py-8 px-4 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-red-300">
            <span className="text-4xl mb-2">🍗</span>
            Non-Veg
          </button>
          <button onClick={() => handleSelect('Dessert')} className="flex flex-col items-center justify-center bg-gradient-to-br from-yellow-100 to-yellow-300 text-yellow-900 font-bold py-8 px-4 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-yellow-200">
            <span className="text-4xl mb-2">🍰</span>
            Dessert
          </button>
          <button onClick={() => handleSelect('Starters')} className="flex flex-col items-center justify-center bg-gradient-to-br from-orange-200 to-orange-400 text-orange-900 font-bold py-8 px-4 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-orange-300">
            <span className="text-4xl mb-2">🍢</span>
            Starters
          </button>
        </div>
      </div>
    </div>
  );
}

function MenuPageWithCartButton() {
  const navigate = useNavigate();
  return (
    <div>
      <MenuPage />
      <div className="flex justify-center mt-8">
        <button
          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 shadow-lg transition-all duration-200"
          onClick={() => navigate('/cart')}
        >
          View Cart
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <OrderProvider>
      <Router>
        <Routes>
          <Route path="/" element={<CategorySelection />} />
          <Route path="/menu" element={<MenuPageWithCartButton />} />
          <Route path="/cart" element={<CartSummary />} />
          <Route path="/qr" element={<QRCodePage />} />
        </Routes>
      </Router>
    </OrderProvider>
  );
}

export default App;

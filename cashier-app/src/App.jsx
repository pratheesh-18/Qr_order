import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { OrderProvider } from './context/OrderContext'
import './App.css'

// Pages
import Dashboard from './pages/Dashboard'
import OrderManagement from './pages/OrderManagement'
import MenuManagement from './pages/MenuManagement'
import Payment from './pages/Payment'

// Components
import Sidebar from './components/Sidebar'
import Header from './components/Header'

function App() {
  return (
    <OrderProvider>
      <Router>
        <Sidebar />
        <div className="pl-64 min-h-screen bg-gradient-to-br from-indigo-50 to-white">
          <Header />
          <main className="max-w-7xl mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<OrderManagement />} />
              <Route path="/menu" element={<MenuManagement />} />
              <Route path="/payment" element={<Payment />} />
            </Routes>
          </main>
        </div>
      </Router>
    </OrderProvider>
  )
}

export default App

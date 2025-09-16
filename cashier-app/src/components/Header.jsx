import { useState, useEffect } from 'react'
import { useOrders } from '../context/OrderContext'

const Header = () => {
  const { orders } = useOrders()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const pendingOrders = orders.filter(order => order.status === 'pending').length
  const completedOrders = orders.filter(order => order.status === 'completed').length

  return (
    <header className="header-modern px-8 py-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="fade-in">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Cashier Dashboard
            </h2>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-sm text-gray-600 font-medium">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
              <span className="text-gray-400">•</span>
              <p className="text-sm text-gray-600 font-mono">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: true 
                })}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          {/* Order Stats Cards */}
          <div className="flex items-center space-x-4">
            <div className="stats-card px-6 py-3 hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-warning rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg">⏳</span>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Pending</p>
                  <p className="text-xl font-bold text-orange-600">{pendingOrders}</p>
                </div>
              </div>
            </div>
            
            <div className="stats-card px-6 py-3 hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-success rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg">✅</span>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Completed</p>
                  <p className="text-xl font-bold text-green-600">{completedOrders}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-3 glass-card rounded-2xl hover-lift transition-all duration-300 group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🔔</span>
              {pendingOrders > 0 && (
                <span className="notification-badge absolute -top-2 -right-2">
                  {pendingOrders > 9 ? '9+' : pendingOrders}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 mt-4 w-80 glass-card rounded-2xl shadow-2xl z-50 slide-in">
                <div className="p-6 border-b border-white/20">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-800">Notifications</h3>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <div className="max-h-64 overflow-y-auto p-4">
                  {pendingOrders > 0 ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-xl">
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">!</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {pendingOrders} pending order{pendingOrders > 1 ? 's' : ''} to process
                          </p>
                          <p className="text-xs text-gray-600">Action required</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="text-4xl mb-4 block">🎉</span>
                      <p className="text-gray-500 font-medium">All caught up!</p>
                      <p className="text-sm text-gray-400">No new notifications</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          
          {/* Quick Actions */}
          <div className="flex items-center space-x-3">
            <button className="btn-primary px-6 py-3 rounded-2xl font-semibold hover-lift">
              <span className="mr-2">➕</span>
              New Order
            </button>
            
            <button className="p-3 glass-card rounded-2xl hover-lift group">
              <span className="text-xl group-hover:scale-110 transition-transform duration-300">⚙️</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header 
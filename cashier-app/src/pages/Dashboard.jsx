import { useOrders } from '../context/OrderContext'
import { useState, useEffect } from 'react'

const Dashboard = () => {
  const { orders } = useOrders()
  const [todayOrders, setTodayOrders] = useState([])
  const [totalRevenue, setTotalRevenue] = useState(0)

  useEffect(() => {
    const today = new Date().toDateString()
    const todayOrdersList = orders.filter(order => 
      new Date(order.timestamp).toDateString() === today
    )
    setTodayOrders(todayOrdersList)
    
    const revenue = todayOrdersList.reduce((sum, order) => sum + order.total, 0)
    setTotalRevenue(revenue)
  }, [orders])

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'preparing': return 'bg-blue-100 text-blue-800'
      case 'ready': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳'
      case 'preparing': return '👨‍🍳'
      case 'ready': return '✅'
      case 'completed': return '🎉'
      default: return '📋'
    }
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-500">Welcome to your cashier dashboard</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border border-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-2xl bg-indigo-100 text-indigo-600 rounded-lg p-2">📋</span>
            <div>
              <p className="text-sm text-gray-500">Total Orders</p>
              <p className="text-2xl font-bold text-gray-800">{orders.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border border-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-2xl bg-yellow-100 text-yellow-600 rounded-lg p-2">⏳</span>
            <div>
              <p className="text-sm text-gray-500">Pending Orders</p>
              <p className="text-2xl font-bold text-gray-800">{orders.filter(order => order.status === 'pending').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border border-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-2xl bg-green-100 text-green-600 rounded-lg p-2">💰</span>
            <div>
              <p className="text-sm text-gray-500">Today's Revenue</p>
              <p className="text-2xl font-bold text-gray-800">₹{totalRevenue}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border border-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-2xl bg-purple-100 text-purple-600 rounded-lg p-2">📊</span>
            <div>
              <p className="text-sm text-gray-500">Today's Orders</p>
              <p className="text-2xl font-bold text-gray-800">{todayOrders.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow border border-gray-100 mb-8">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Recent Orders</h2>
          <button className="btn-primary px-4 py-2 text-sm">View All Orders</button>
        </div>
        <div className="p-6">
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-4xl mb-4 block">🍽️</span>
              <p className="text-gray-500">No orders yet</p>
              <p className="text-sm text-gray-400">Orders will appear here when customers place them</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <span className={`text-lg rounded-lg p-2 ${getStatusColor(order.status)}`}>{getStatusIcon(order.status)}</span>
                    <div>
                      <p className="font-medium text-gray-800">Order #{order.id.slice(-6)}</p>
                      <p className="text-sm text-gray-500">
                        {order.tableNumber} • {new Date(order.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">₹{order.total}</p>
                    <p className="text-sm text-gray-500">{order.items.length} items</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions & Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100 flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Quick Actions</h3>
          <button className="btn-primary w-full py-3 rounded-lg">Create New Order</button>
          <button className="w-full py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition">View All Orders</button>
          <button className="w-full py-3 rounded-lg bg-purple-500 text-white font-semibold hover:bg-purple-600 transition">Manage Menu</button>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100 flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Order Status</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Pending</span>
              <span className="font-semibold">{orders.filter(o => o.status === 'pending').length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Preparing</span>
              <span className="font-semibold">{orders.filter(o => o.status === 'preparing').length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Ready</span>
              <span className="font-semibold">{orders.filter(o => o.status === 'ready').length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Completed</span>
              <span className="font-semibold">{orders.filter(o => o.status === 'completed').length}</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100 flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Today's Summary</h3>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Orders</span>
            <span className="font-semibold">{todayOrders.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Revenue</span>
            <span className="font-semibold">₹{totalRevenue}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Average Order</span>
            <span className="font-semibold">₹{todayOrders.length > 0 ? Math.round(totalRevenue / todayOrders.length) : 0}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard 
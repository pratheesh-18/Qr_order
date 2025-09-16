import { useState, useEffect } from 'react'
import { useOrders } from '../context/OrderContext'

const Payment = () => {
  const { orders, currentOrder, setCurrentOrder, clearCurrentOrder } = useOrders()
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [amountReceived, setAmountReceived] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const pendingOrders = orders.filter(order => order.status === 'ready' || order.status === 'pending')
  const completedOrders = orders.filter(order => order.status === 'completed')

  const filteredOrders = pendingOrders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.tableNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const calculateChange = () => {
    if (!currentOrder || !amountReceived) return 0
    return parseFloat(amountReceived) - currentOrder.total
  }

  const handleProcessPayment = () => {
    if (!currentOrder) return
    
    const change = calculateChange()
    if (change < 0) {
      alert('Amount received is less than order total!')
      return
    }

    // Update order status to completed
    // In a real app, you'd also save payment details
    alert(`Payment processed successfully!\nChange: ₹${change.toFixed(2)}`)
    clearCurrentOrder()
    setAmountReceived('')
  }

  const handleSelectOrder = (order) => {
    setCurrentOrder(order)
    setAmountReceived(order.total.toString())
  }

  const paymentMethods = [
    { value: 'cash', label: 'Cash', icon: '💵' },
    { value: 'card', label: 'Card', icon: '💳' },
    { value: 'upi', label: 'UPI', icon: '📱' },
    { value: 'online', label: 'Online', icon: '🌐' }
  ]

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Payment Processing</h1>
        <p className="text-gray-600">Process payments and manage transactions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders List */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Pending Orders</h2>
              <div className="text-sm text-gray-600">
                {pendingOrders.length} orders ready for payment
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Orders</option>
                  <option value="ready">Ready</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-6">
            {filteredOrders.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-4xl mb-4 block">💳</span>
                <p className="text-gray-500">No orders ready for payment</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      currentOrder?.id === order.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => handleSelectOrder(order)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">Order #{order.id.slice(-6)}</h3>
                        <p className="text-sm text-gray-600">
                          {order.tableNumber} • {order.items.length} items
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-800">₹{order.total}</p>
                        <p className={`text-sm px-2 py-1 rounded-full ${
                          order.status === 'ready' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Payment Processing */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Payment Details</h2>
          </div>

          <div className="p-6">
            {!currentOrder ? (
              <div className="text-center py-12">
                <span className="text-4xl mb-4 block">💳</span>
                <p className="text-gray-500 mb-2">Select an order to process payment</p>
                <p className="text-sm text-gray-400">Choose from the pending orders list</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Order Summary */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-3">Order Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order ID:</span>
                      <span className="font-medium">#{currentOrder.id.slice(-6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Table/Customer:</span>
                      <span className="font-medium">{currentOrder.tableNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Items:</span>
                      <span className="font-medium">{currentOrder.items.length}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Amount:</span>
                      <span className="text-green-600">₹{currentOrder.total}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.value}
                        onClick={() => setPaymentMethod(method.value)}
                        className={`p-3 border rounded-lg text-center transition-colors ${
                          paymentMethod === method.value
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <div className="text-xl mb-1">{method.icon}</div>
                        <div className="text-sm font-medium">{method.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Received */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount Received (₹)
                  </label>
                  <input
                    type="number"
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                    placeholder="Enter amount"
                  />
                </div>

                {/* Change Calculation */}
                {amountReceived && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Change:</span>
                      <span className={`text-lg font-bold ${
                        calculateChange() >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        ₹{calculateChange().toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Process Payment Button */}
                <button
                  onClick={handleProcessPayment}
                  disabled={!amountReceived || calculateChange() < 0}
                  className="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  Process Payment
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Recent Transactions</h2>
        </div>
        <div className="p-6">
          {completedOrders.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-4xl mb-4 block">📊</span>
              <p className="text-gray-500">No completed transactions yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {completedOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <span className="text-green-600">✅</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Order #{order.id.slice(-6)}</p>
                      <p className="text-sm text-gray-600">
                        {order.tableNumber} • {new Date(order.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">₹{order.total}</p>
                    <p className="text-sm text-green-600">Completed</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Payment 
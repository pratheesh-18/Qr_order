import { useState } from 'react'
import { useOrders } from '../context/OrderContext'

const MenuManagement = () => {
  const { menuItems, updateMenuItem } = useOrders()
  const [editingItem, setEditingItem] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = Object.keys(menuItems)

  const handleEdit = (category, item) => {
    setEditingItem({ ...item, category })
  }

  const handleSave = (category, itemId, updates) => {
    updateMenuItem(category, itemId, updates)
    setEditingItem(null)
  }

  const handleCancel = () => {
    setEditingItem(null)
  }

  const filteredItems = Object.entries(menuItems).flatMap(([category, items]) => {
    if (selectedCategory !== 'all' && category !== selectedCategory) return []
    
    return items
      .filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .map(item => ({ ...item, category }))
  })

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Menu Management</h1>
        <p className="text-gray-600">Manage menu items, prices, and availability</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Items</label>
            <input
              type="text"
              placeholder="Search by item name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Menu Items ({filteredItems.length})</h2>
            <div className="text-sm text-gray-600">
              Total items: {Object.values(menuItems).flat().length}
            </div>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="p-12 text-center">
            <span className="text-4xl mb-4 block">🍽️</span>
            <p className="text-gray-500 text-lg mb-2">No menu items found</p>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredItems.map((item) => (
              <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <span className="text-lg">🍽️</span>
                      </div>
                      <div className="flex-1">
                        {editingItem?.id === item.id ? (
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                              <input
                                type="text"
                                value={editingItem.name}
                                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                              <input
                                type="number"
                                value={editingItem.price}
                                onChange={(e) => setEditingItem({ ...editingItem, price: parseInt(e.target.value) || 0 })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleSave(item.category, item.id, {
                                  name: editingItem.name,
                                  price: editingItem.price
                                })}
                                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                              >
                                Save
                              </button>
                              <button
                                onClick={handleCancel}
                                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-gray-600">ID: {item.id}</span>
                              <span className="text-sm text-gray-600">Category: {item.category}</span>
                              <span className="text-lg font-bold text-green-600">₹{item.price}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {editingItem?.id !== item.id && (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(item.category, item)}
                        className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Category Summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map(category => (
          <div key={category} className="bg-white p-4 rounded-lg shadow-sm border">
            <h3 className="font-semibold text-gray-800 mb-2">{category}</h3>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Items:</span>
                <span className="font-medium">{menuItems[category].length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Avg Price:</span>
                <span className="font-medium">
                  ₹{Math.round(menuItems[category].reduce((sum, item) => sum + item.price, 0) / menuItems[category].length)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Value:</span>
                <span className="font-medium">
                  ₹{menuItems[category].reduce((sum, item) => sum + item.price, 0)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="font-semibold text-gray-800 mb-4">Menu Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {Object.values(menuItems).flat().length}
            </p>
            <p className="text-sm text-gray-600">Total Items</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              ₹{Object.values(menuItems).flat().reduce((sum, item) => sum + item.price, 0)}
            </p>
            <p className="text-sm text-gray-600">Total Value</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              ₹{Math.round(Object.values(menuItems).flat().reduce((sum, item) => sum + item.price, 0) / Object.values(menuItems).flat().length)}
            </p>
            <p className="text-sm text-gray-600">Average Price</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">
              {categories.length}
            </p>
            <p className="text-sm text-gray-600">Categories</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MenuManagement 
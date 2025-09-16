import { createContext, useContext, useReducer, useEffect } from 'react'

const OrderContext = createContext()

const initialState = {
  orders: [],
  currentOrder: null,
  menuItems: {
    Veg: [
      { id: 'veg1', name: 'Paneer Butter Masala', price: 180 },
      { id: 'veg2', name: 'Dal Tadka', price: 120 },
      { id: 'veg3', name: 'Aloo Gobi', price: 100 },
      { id: 'veg4', name: 'Veg Biryani', price: 150 },
    ],
    'Non-Veg': [
      { id: 'nonveg1', name: 'Chicken Curry', price: 220 },
      { id: 'nonveg2', name: 'Fish Fry', price: 250 },
      { id: 'nonveg3', name: 'Egg Masala', price: 130 },
      { id: 'nonveg4', name: 'Mutton Rogan Josh', price: 320 },
    ],
    Dessert: [
      { id: 'dessert1', name: 'Gulab Jamun', price: 60 },
      { id: 'dessert2', name: 'Rasmalai', price: 80 },
      { id: 'dessert3', name: 'Ice Cream', price: 50 },
      { id: 'dessert4', name: 'Jalebi', price: 70 },
    ],
    Starters: [
      { id: 'starter1', name: 'Spring Roll', price: 90 },
      { id: 'starter2', name: 'Paneer Tikka', price: 140 },
      { id: 'starter3', name: 'Chicken 65', price: 160 },
      { id: 'starter4', name: 'Veg Manchurian', price: 110 },
    ],
  }
}

const orderReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
        currentOrder: action.payload
      }
    
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        )
      }
    
    case 'SET_CURRENT_ORDER':
      return {
        ...state,
        currentOrder: action.payload
      }
    
    case 'CLEAR_CURRENT_ORDER':
      return {
        ...state,
        currentOrder: null
      }
    
    case 'UPDATE_MENU_ITEM':
      return {
        ...state,
        menuItems: {
          ...state.menuItems,
          [action.payload.category]: state.menuItems[action.payload.category].map(item =>
            item.id === action.payload.itemId
              ? { ...item, ...action.payload.updates }
              : item
          )
        }
      }
    
    default:
      return state
  }
}

export const OrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(orderReducer, initialState)

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('cashier-orders')
    if (savedOrders) {
      const orders = JSON.parse(savedOrders)
      orders.forEach(order => {
        dispatch({ type: 'ADD_ORDER', payload: order })
      })
    }
  }, [])

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem('cashier-orders', JSON.stringify(state.orders))
  }, [state.orders])

  const addOrder = (orderData) => {
    const newOrder = {
      id: `order-${Date.now()}`,
      items: orderData.items,
      total: orderData.total,
      status: 'pending',
      timestamp: new Date().toISOString(),
      tableNumber: orderData.tableNumber || 'Takeaway',
      customerName: orderData.customerName || 'Anonymous'
    }
    dispatch({ type: 'ADD_ORDER', payload: newOrder })
  }

  const updateOrderStatus = (orderId, status) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } })
  }

  const setCurrentOrder = (order) => {
    dispatch({ type: 'SET_CURRENT_ORDER', payload: order })
  }

  const clearCurrentOrder = () => {
    dispatch({ type: 'CLEAR_CURRENT_ORDER' })
  }

  const updateMenuItem = (category, itemId, updates) => {
    dispatch({ 
      type: 'UPDATE_MENU_ITEM', 
      payload: { category, itemId, updates } 
    })
  }

  const value = {
    orders: state.orders,
    currentOrder: state.currentOrder,
    menuItems: state.menuItems,
    addOrder,
    updateOrderStatus,
    setCurrentOrder,
    clearCurrentOrder,
    updateMenuItem
  }

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  )
}

export const useOrders = () => {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider')
  }
  return context
} 
// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Format time
export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Get order status color
export const getStatusColor = (status) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    preparing: 'bg-blue-100 text-blue-800 border-blue-200',
    ready: 'bg-green-100 text-green-800 border-green-200',
    completed: 'bg-gray-100 text-gray-800 border-gray-200',
  };
  return colors[status] || colors.pending;
};

// Get order status icon
export const getStatusIcon = (status) => {
  const icons = {
    pending: '⏳',
    preparing: '👨‍🍳',
    ready: '✅',
    completed: '🎉',
  };
  return icons[status] || '📋';
};

// Calculate order total
export const calculateOrderTotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// Generate order ID
export const generateOrderId = () => {
  return `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Validate payment amount
export const validatePaymentAmount = (amount, total) => {
  const numAmount = parseFloat(amount);
  const numTotal = parseFloat(total);
  
  if (isNaN(numAmount) || numAmount < 0) {
    return { valid: false, message: 'Please enter a valid amount' };
  }
  
  if (numAmount < numTotal) {
    return { valid: false, message: 'Amount received is less than order total' };
  }
  
  return { valid: true, change: numAmount - numTotal };
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Local storage helpers
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }
}; 
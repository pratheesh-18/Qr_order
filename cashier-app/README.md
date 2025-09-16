# QR Order - Cashier App

A modern, responsive cashier management system for restaurants and food service businesses. Built with React, Tailwind CSS, and designed for efficient order processing and management.

## Features

### 🏠 Dashboard
- Real-time order statistics and metrics
- Today's revenue and order count
- Recent orders overview
- Quick action buttons
- Order status distribution

### 📋 Order Management
- View all orders with filtering and search
- Update order status (Pending → Preparing → Ready → Completed)
- Detailed order information display
- Order history tracking
- Real-time status updates

### 🍽️ Menu Management
- View and edit menu items
- Update prices and item names
- Category-wise organization
- Menu statistics and analytics
- Search and filter functionality

### 💳 Payment Processing
- Process payments for ready orders
- Multiple payment methods (Cash, Card, UPI, Online)
- Automatic change calculation
- Payment validation
- Transaction history

## Tech Stack

- **Frontend**: React 19
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the cashier app directory:
```bash
cd cashier-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
cashier-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx      # App header with notifications
│   │   └── Sidebar.jsx     # Navigation sidebar
│   ├── context/            # React Context for state management
│   │   └── OrderContext.jsx # Order and menu state management
│   ├── pages/              # Main application pages
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── OrderManagement.jsx # Order management interface
│   │   ├── MenuManagement.jsx # Menu editing interface
│   │   └── Payment.jsx     # Payment processing
│   ├── utils/              # Utility functions
│   │   └── helpers.js      # Common helper functions
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Key Features Explained

### Order Status Flow
1. **Pending**: New order received
2. **Preparing**: Kitchen is preparing the order
3. **Ready**: Order is ready for pickup/delivery
4. **Completed**: Order has been delivered and paid for

### Payment Processing
- Select an order from the pending list
- Choose payment method
- Enter amount received
- System calculates change automatically
- Process payment to mark order as completed

### Menu Management
- Edit item names and prices in real-time
- View category-wise statistics
- Search and filter menu items
- Track menu value and average prices

## Data Persistence

The app uses localStorage to persist:
- Order history
- Menu items and prices
- Application state

## Customization

### Adding New Menu Categories
Edit the `OrderContext.jsx` file and add new categories to the `initialState.menuItems` object.

### Modifying Order Statuses
Update the status options in the relevant components and the `getStatusColor` and `getStatusIcon` functions in `utils/helpers.js`.

### Styling
The app uses Tailwind CSS. Custom styles can be added to `src/index.css`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Note**: This is a frontend-only application. In a production environment, you would want to integrate with a backend API for data persistence and real-time updates.

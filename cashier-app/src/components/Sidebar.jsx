import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/orders', label: 'Orders', icon: '📋' },
    { path: '/menu', label: 'Menu', icon: '🍽️' },
    { path: '/payment', label: 'Payment', icon: '💳' },
  ]

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col shadow-lg z-20">
      <div className="flex items-center gap-3 px-6 py-8 border-b border-gray-100">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">QR</div>
        <div>
          <h1 className="text-xl font-bold text-gray-800">QR Order</h1>
          <p className="text-xs text-gray-400">Cashier Panel</p>
        </div>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-base transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-semibold shadow'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto px-6 py-6 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">C</div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Cashier</p>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Online
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar 
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  Menu, 
  Search, 
  Settings, 
  User, 
  LogOut, 
  Moon, 
  Sun,
  ChevronDown,
  Home,
  Users,
  MessageCircle,
  Globe,
  DollarSign
} from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
  sidebarOpen: boolean;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen, sidebarOpen, currentPage }) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const breadcrumbs = {
    dashboard: [{ label: 'Overview', href: '#' }],
    users: [{ label: 'Overview', href: '#' }, { label: 'Users', href: '#' }],
    transactions: [{ label: 'Overview', href: '#' }, { label: 'Transactions', href: '#' }],
    wallet: [{ label: 'Overview', href: '#' }, { label: 'Wallets', href: '#' }],
    'exchange-rates': [{ label: 'Overview', href: '#' }, { label: 'Rates & Profits', href: '#' }],
    'system-settings': [{ label: 'Overview', href: '#' }, { label: 'Settings', href: '#' }],
  } as const;

  const notifications = [
    { id: 1, title: 'New user registration', message: 'John Doe has registered', time: '5 min ago', unread: true },
    { id: 2, title: 'Transaction completed', message: 'Payment of ₦50,000 processed', time: '10 min ago', unread: true },
    { id: 3, title: 'System update', message: 'Exchange rates updated', time: '1 hour ago', unread: false },
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white border-b border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700"
    >
      {/* Main Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center px-4 py-4 space-x-6 lg:px-6">
          {/* Search Bar */}
          <div className="relative hidden md:block">
            <Search size={20} className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="py-2 pl-10 pr-4 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent w-80 dark:bg-gray-700 dark:text-gray-100"
            />
          </div>
        </div>

        <div className="flex items-center px-4 py-4 space-x-2 lg:space-x-4 lg:px-6">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 text-gray-600 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.div>
          </motion.button>

          {/* Notifications */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
            <Bell size={20} />
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute w-2 h-2 bg-red-500 rounded-full top-1 right-1"
              />
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 z-50 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg w-80 dark:bg-gray-800 dark:border-gray-700"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Notifications</h3>
                  </div>
                  <div className="overflow-y-auto max-h-96">
                    {notifications.map((notification) => (
                      <motion.div
                        key={notification.id}
                        whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.5)' }}
                        className="p-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${notification.unread ? 'bg-brand-600' : 'bg-gray-300'}`} />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{notification.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{notification.message}</p>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">{notification.time}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="flex items-center p-2 space-x-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <div className="flex items-center justify-center w-8 h-8 bg-brand-600 rounded-full">
              <span className="text-sm font-medium text-white">AD</span>
            </div>
            <div className="hidden md:block">
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Admin User</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Administrator</div>
            </div>
              <ChevronDown size={16} className="text-gray-400 dark:text-gray-500" />
            </motion.button>

            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 z-50 w-48 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg dark:bg-gray-800 dark:border-gray-700"
                >
                  <div className="py-1">
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.5)' }}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <User size={16} className="mr-3" />
                      Profile
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.5)' }}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <Settings size={16} className="mr-3" />
                      Settings
                    </motion.button>
                    <hr className="my-1 border-gray-200 dark:border-gray-700" />
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.5)' }}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400"
                    >
                      <LogOut size={16} className="mr-3" />
                      Sign out
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Breadcrumb Navigation */}
      <div className="px-6 py-2 border-t border-gray-200 bg-gray-50 dark:bg-gray-900 dark:border-gray-700">
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            {breadcrumbs[currentPage as keyof typeof breadcrumbs]?.map((crumb, index) => (
              <li key={index} className="flex items-center">
                {index > 0 && <span className="mx-2 text-gray-400 dark:text-gray-500">/</span>}
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  href={crumb.href}
                  className={`text-sm ${
                    index === breadcrumbs[currentPage as keyof typeof breadcrumbs].length - 1
                      ? 'text-gray-900 dark:text-gray-100 font-medium'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  {crumb.label}
                </motion.a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Users,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CreditCard,
  X,
  Menu,
  Shield,
  ArrowDownRight,
  ArrowUpRight,
  TrendingUp,
  Wallet,
  Settings,
} from "lucide-react";

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  setCurrentPage,
  isOpen,
  setIsOpen,
}) => {
  const [openSubMenuId, setOpenSubMenuId] = React.useState<string | null>(null);
  const menuItems = [
    {
      id: "dashboard",
      label: "Overview",
      icon: Home,
      description: "Overview & Analytics",
    },
    {
      id: "users",
      label: "Users",
      icon: Users,
      description: "User Management",
    },
    {
      id: "transactions",
      label: "Transactions",
      icon: CreditCard,
      description: "Transaction History",
      children: [
        { id: 'sell-transactions', label: 'Sell Transactions', icon: ArrowDownRight },
        { id: 'buy-transactions', label: 'Buy Transactions', icon: ArrowUpRight },
      ],
    },
    {
      id: "wallet",
      label: "Wallets",
      icon: Wallet,
      description: "Wallet Balance & Transfers",
    },
    {
      id: "exchange-rates",
      label: "Exchange Rates",
      icon: TrendingUp,
      description: "Rate Management",
    },
    {
      id: "admin",
      label: "Admin",
      icon: Shield,
      description: "Admin Operations",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      description: "System Configuration",
    },
  ];

  const handleLogout = () => {
    // Add logout logic here
    console.log("Logging out...");
    // You can add actual logout functionality like:
    // - Clear localStorage/sessionStorage
    // - Redirect to login page
    // - Clear user state
  };

  const sidebarVariants = {
    open: {
      width: 280,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      width: 80,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const logoVariants = {
    open: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1,
        duration: 0.3,
      },
    },
    closed: {
      opacity: 0,
      x: -20,
      transition: {
        duration: 0.2,
      },
    },
  };

  const menuItemVariants = {
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      x: -10,
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        variants={sidebarVariants as any}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        exit="closed"
        className="fixed top-0 left-0 z-50 h-full text-white border-r border-gray-700 shadow-2xl bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                variants={logoVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="flex items-center space-x-3"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="flex items-center justify-center w-10 h-10 shadow-lg bg-gradient-to-br from-brand-600 to-brand-700 rounded-xl"
                >
                  <span className="text-lg font-bold text-white">UA</span>
                </motion.div>
                <div>
                  <span className="text-xl font-bold text-transparent bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text">
                    usdt.africa
                  </span>
                  <p className="text-xs text-gray-400">Admin Console</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{
              scale: 1.1,
              backgroundColor: "rgba(55, 65, 81, 0.8)",
            }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="hidden p-2 transition-colors duration-200 rounded-lg hover:bg-gray-700 lg:block"
          >
            <motion.div
              animate={{ rotate: isOpen ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </motion.div>
          </motion.button>

          {/* Mobile Close Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(false)}
            className="p-2 transition-colors duration-200 rounded-lg hover:bg-gray-700 lg:hidden"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Navigation */}
        <nav className="px-3 mt-6 space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <motion.button
                  whileHover={{
                    x: isOpen ? 8 : 4,
                    backgroundColor: isActive
                      ? "rgba(124, 58, 237, 0.2)"
                      : "rgba(55, 65, 81, 0.5)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (item.children) {
                      setOpenSubMenuId(openSubMenuId === item.id ? null : item.id);
                    } else {
                      setCurrentPage(item.id);
                      if (window.innerWidth < 1024) {
                        setIsOpen(false);
                      }
                    }
                  }}
                  className={`w-full flex items-center px-4 py-3 rounded-xl text-left transition-all duration-200 group relative overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-r from-brand-600/20 to-brand-700/20 border border-brand-600/30 shadow-lg"
                      : "hover:bg-gray-700/50"
                  }`}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-gradient-to-b from-brand-400 to-brand-700"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`flex-shrink-0 ${
                      isActive
                        ? "text-brand-400"
                        : "text-gray-400 group-hover:text-white"
                    }`}
                  >
                    <Icon size={22} />
                  </motion.div>

                  {/* Label and Description */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        variants={menuItemVariants as any}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="flex-1 min-w-0 ml-4"
                      >
                        <div
                          className={`font-medium text-sm ${
                            isActive
                              ? "text-white"
                              : "text-gray-300 group-hover:text-white"
                          }`}
                        >
                          {item.label}
                        </div>
                        <div className="text-xs text-gray-500 truncate group-hover:text-gray-400">
                          {item.description}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Chevron for submenu */}
                  {item.children && isOpen && (
                    <motion.div
                      animate={{ rotate: openSubMenuId === item.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-2 text-gray-400 group-hover:text-white"
                    >
                      <ChevronDown size={16} />
                    </motion.div>
                  )}

                  {/* Hover Effect */}
                  <motion.div
                    className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-r from-brand-600/10 to-transparent group-hover:opacity-100 rounded-xl"
                    initial={false}
                  />
                </motion.button>
                {item.children && openSubMenuId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="ml-14 mt-2 space-y-1"
                  >
                    {item.children.map((child) => {
                      const SubIcon = (child as any).icon || ArrowDownRight;
                      const isChildActive = currentPage === child.id;
                      return (
                      <button
                        key={child.id}
                        onClick={() => {
                          setCurrentPage(child.id);
                          if (window.innerWidth < 1024) setIsOpen(false);
                        }}
                        className={`flex items-center gap-2 w-full text-left text-sm rounded-lg px-3 py-2 ${
                          isChildActive
                            ? 'bg-brand-600/20 text-white font-medium'
                            : 'text-gray-300 hover:text-white hover:bg-gray-700/40'
                        }`}
                      >
                        <SubIcon size={14} className="text-brand-400" />
                        {child.label}
                      </button>
                      );
                    })}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute left-0 right-0 px-3 bottom-16">
          <motion.button
            whileHover={{
              x: isOpen ? 8 : 4,
              backgroundColor: "rgba(239, 68, 68, 0.2)",
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="relative flex items-center w-full px-4 py-3 overflow-hidden text-left transition-all duration-200 rounded-xl group hover:bg-red-500/10"
          >
            {/* Icon */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="flex-shrink-0 text-red-400 group-hover:text-red-300"
            >
              <X size={22} />
            </motion.div>

            {/* Label and Description */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  variants={menuItemVariants as any}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="flex-1 min-w-0 ml-4"
                >
                  <div className="text-sm font-medium text-red-300 group-hover:text-white">
                    Logout
                  </div>
                  <div className="text-xs text-red-500 truncate group-hover:text-red-200">
                    Sign out of admin console
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hover Effect */}
            <motion.div
              className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-r from-red-500/10 to-transparent group-hover:opacity-100 rounded-xl"
              initial={false}
            />
          </motion.button>
        </div>
      </motion.div>

      {/* Mobile Menu Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed z-30 p-3 text-white bg-gray-900 border border-gray-700 shadow-lg top-4 left-4 lg:hidden rounded-xl"
      >
        <Menu size={20} />
      </motion.button>
    </>
  );
};

export default Sidebar;

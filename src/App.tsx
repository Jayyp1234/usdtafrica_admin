import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Transactions from './pages/Transactions';
import SellTransactions from './pages/SellTransactions';
import BuyTransactions from './pages/BuyTransactions';
import ContactUs from './pages/ContactUs';
import Countries from './pages/Countries';
import ExchangeRates from './pages/ExchangeRates';
import SystemSettings from './pages/SystemSettings';
import Admin from './pages/Admin';
import AdminProfile from './pages/AdminProfile';
import Wallet from './pages/Wallet';
import KYC from './pages/KYC';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'users':
        return <Users />;
      case 'wallet':
        return <Wallet />;
      case 'kyc':
        return <KYC />;
      case 'transactions':
        return <Transactions />;
      case 'sell-transactions':
        return <SellTransactions />;
      case 'buy-transactions':
        return <BuyTransactions />;
      case 'contact-us':
        return <ContactUs />;
      case 'countries':
        return <Countries />;
      case 'exchange-rates':
        return <ExchangeRates />;
      case 'admin':
        return <Admin />;
      case 'settings':
        return <SystemSettings />;
      case 'admin-profile':
        return <AdminProfile />;
      default:
        return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-80' : 'lg:ml-20'}`}>
        <Header
          setSidebarOpen={setSidebarOpen}
          sidebarOpen={sidebarOpen}
          currentPage={currentPage}
        />
        
        <main className="p-4 lg:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--toast-bg)',
            color: 'var(--toast-color)',
          },
        }}
      />
    </div>
  );
};

export default App;

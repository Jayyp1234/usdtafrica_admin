import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Wallet as WalletIcon, 
  Search, 
  Eye, 
  ExternalLink, 
  ArrowUpRight, 
  FileText,
  ChevronRight,
  RefreshCw
} from 'lucide-react';

interface WalletHolder {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  totalValue: number;
  ledgerBalance: number;
}

interface WalletAsset {
  symbol: string;
  name: string;
  balance: number;
  ngnValue: number;
  icon: string;
  color: string;
}

interface VirtualAccount {
  name: string;
  accountNumber: string;
  allCredits: number;
  latestCredit: number;
  latestCreditDate: string;
}

const Wallet: React.FC = () => {
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedWallet, setSelectedWallet] = useState<WalletHolder | null>(null);
  const [activeTab, setActiveTab] = useState<'usdt' | 'ngn'>('usdt');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeRange, setTimeRange] = useState('Last 30 days');

  // Mock data for wallet holders
  const walletHolders: WalletHolder[] = [
    {
      id: '2794c756-96dc-4fef-bba0-ff7c4fd4943c',
      name: 'Abiodunbabs Imran',
      email: 'babs@gmail.com',
      createdAt: 'Oct 18, 2025 5:55:12 PM',
      totalValue: 26628.3,
      ledgerBalance: 432000
    },
    {
      id: 'bc7450bf-ab86-4a19-8788-5c4b2549e382',
      name: 'Tayo Bhadmus',
      email: 'imran@usdt.africa',
      createdAt: 'Oct 18, 2025 5:06:51 PM',
      totalValue: 15628.3,
      ledgerBalance: 232000
    },
    {
      id: '26183991-f7c2-4117-ac5d-616cbd9cf287',
      name: 'Adepoju Jubril',
      email: 'habnarmtech@cardify.co',
      createdAt: 'Oct 18, 2025 11:51:45 AM',
      totalValue: 36628.3,
      ledgerBalance: 532000
    },
    {
      id: '4001ad79-fbd3-470c-99ec-cfe7041f36a7',
      name: 'Ayade Sekoni',
      email: 'support@nurquest.com',
      createdAt: 'Oct 18, 2025 10:18:06 AM',
      totalValue: 46628.3,
      ledgerBalance: 632000
    },
    {
      id: '844e17b2-9819-4546-9348-1a2eb66f0d06',
      name: 'Mallam Haisa',
      email: 'habnarmtech@gmail.com',
      createdAt: 'Oct 18, 2025 9:32:23 AM',
      totalValue: 16628.3,
      ledgerBalance: 132000
    }
  ];

  // Mock data for USDT wallets
  const usdtAssets: WalletAsset[] = [
    { symbol: 'USDT', name: 'Tether', balance: 18.00, ngnValue: 26628.3, icon: 'T', color: 'bg-green-500' },
    { symbol: 'USD', name: 'US Dollar', balance: 0.00, ngnValue: 0.00, icon: '$', color: 'bg-blue-500' },
    { symbol: 'BTC', name: 'Bitcoin', balance: 0.00, ngnValue: 0.00, icon: 'B', color: 'bg-yellow-500' },
    { symbol: 'ETH', name: 'Ethereum', balance: 0.00, ngnValue: 0.00, icon: 'Ξ', color: 'bg-indigo-500' },
    { symbol: 'QDX', name: 'Quidax Token', balance: 0.00, ngnValue: 0.00, icon: 'Q', color: 'bg-purple-500' }
  ];

  // Mock data for NGN wallets
  const ngnAssets: WalletAsset[] = [
    { symbol: 'NGN', name: 'Nigerian Naira', balance: 0.00, ngnValue: 0.00, icon: '₦', color: 'bg-green-500' }
  ];

  // Mock data for virtual accounts
  const virtualAccounts: VirtualAccount[] = [
    {
      name: 'PALMPAY',
      accountNumber: '0067645656',
      allCredits: 543000,
      latestCredit: 50000,
      latestCreditDate: '25 OCTOBER, 2025'
    },
    {
      name: 'WEMA',
      accountNumber: '0067645656',
      allCredits: 543000,
      latestCredit: 50000,
      latestCreditDate: '25 OCTOBER, 2025'
    }
  ];

  const filteredHolders = walletHolders.filter(holder =>
    holder.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    holder.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    holder.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewWallet = (holder: WalletHolder) => {
    setSelectedWallet(holder);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedWallet(null);
  };

  if (currentView === 'detail' && selectedWallet) {
    return (
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span className="cursor-pointer hover:text-brand-600" onClick={handleBackToList}>Wallets</span>
          <ChevronRight size={16} />
          <span className="text-gray-900">Wallets View</span>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('usdt')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'usdt'
                ? 'bg-white text-brand-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            USDT Wallets
          </button>
          <button
            onClick={() => setActiveTab('ngn')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'ngn'
                ? 'bg-white text-brand-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            NGN Wallets
          </button>
        </div>

        {/* API Doc Link */}
        <div className="flex justify-end">
          <button className="flex items-center space-x-2 text-brand-600 hover:text-brand-700 text-sm">
            <FileText size={16} />
            <span>View API Doc</span>
            <ExternalLink size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Section - Wallets */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wallets Overview */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Wallets</h2>
              
              {/* Total Value Card */}
              <div className="bg-gradient-to-r from-brand-50 to-purple-50 border border-brand-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">TOTAL VALUE</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ~{activeTab === 'usdt' ? '26,628.3 USDT' : '266,628.3 NGN'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      LEDGER BALANCE: {selectedWallet?.ledgerBalance.toLocaleString()}NGN
                    </p>
                  </div>
                  {activeTab === 'ngn' && (
                    <button className="text-pink-600 hover:text-pink-700 text-sm font-medium">
                      MOVE LEDGER TO MAIN BALANCE
                    </button>
                  )}
                </div>
              </div>

              {/* Search */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search Assets..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>

              {/* Wallets List */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Wallets</h3>
                <div className="space-y-3">
                  {(activeTab === 'usdt' ? usdtAssets : ngnAssets).map((asset, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full ${asset.color} flex items-center justify-center text-white font-bold`}>
                          {asset.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{asset.symbol}</p>
                          <p className="text-sm text-gray-600">{asset.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{asset.symbol} {asset.balance.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">~NGN {asset.ngnValue.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Virtual Accounts (only for NGN) */}
              {activeTab === 'ngn' && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Virtual Accounts</h3>
                  <div className="space-y-3">
                    {virtualAccounts.map((account, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
                            ₦
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{account.name}</p>
                            <p className="text-sm text-gray-600">{account.accountNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">ALL CREDITS: {account.allCredits.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">
                            LATEST CREDIT: N{account.latestCredit.toLocaleString()} | {account.latestCreditDate}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* API History Link */}
              <div className="mt-4 text-right">
                <button className="text-brand-600 hover:text-brand-700 text-sm">
                  Goto API HISTORY
                </button>
              </div>
            </div>
          </div>

          {/* Right Section - Wallet Information */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Wallet Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <p className="text-gray-900">{selectedWallet.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <p className="text-gray-900">{selectedWallet.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Created at</label>
                  <p className="text-gray-900">{selectedWallet.createdAt}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Wallet Holders</h1>
        <p className="text-gray-600">Manage and view all wallet holders</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Wallet Holders</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{walletHolders.length}</p>
            </div>
            <div className="p-3 bg-gradient-to-r from-brand-500 to-purple-500 rounded-full">
              <Users size={24} className="text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">New Wallets</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{walletHolders.length}</p>
              <div className="flex items-center mt-2">
                <ArrowUpRight size={16} className="text-green-500" />
                <span className="text-green-500 font-semibold ml-1">100%</span>
                <span className="text-gray-600 ml-2">Change in wallets added every 30 days</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              >
                <option>Last 30 days</option>
                <option>Last 7 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Holders List */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Wallet Holders</h2>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-200">
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">Keyword</label>
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search sub accounts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">View</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredHolders.map((holder) => (
                <motion.tr
                  key={holder.id}
                  className="hover:bg-gray-50 transition-colors"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                    {holder.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {holder.createdAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {holder.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {holder.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleViewWallet(holder)}
                      className="text-brand-600 hover:text-brand-700 font-medium flex items-center space-x-1"
                    >
                      <Eye size={16} />
                      <span>View</span>
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Wallet;

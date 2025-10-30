import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Hash,
  Wallet,
  Search,
  Filter,
  Download,
  Eye,
  X,
  CheckCircle,
  Clock,
  XCircle,
  Copy
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import { format } from 'date-fns';

interface BuyTransactionDetail {
  orderId: string;
  orderHash: string;
  orderDateTime: string;
  transactionType: 'buy';
  username: string;
  buyAmountNGN: number;
  buyRate: number;
  usdtBought: number;
  cashback: number;
  orderWallet: string;
  walletToPay: string;
  walletCoin: string;
  walletNetwork: string;
  amountSent: number;
  walletSentTo: string;
  transactionHash: string;
  confirmations: number;
  userType: string;
  userRank: string;
  status: 'pending' | 'in_wallet' | 'external_wallet_credited' | 'cancelled';
}

const BuyTransactions: React.FC = () => {
  const [dateFilter, setDateFilter] = useState('all_time');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState<BuyTransactionDetail | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Sample transactions data
  const [transactions] = useState<BuyTransactionDetail[]>([
    {
      orderId: 'BUSDT21041',
      orderHash: 'h3ejke2y39y3e083ey0e3gd3o3uhd3jbcc',
      orderDateTime: '2025-10-06T18:34:00Z',
      transactionType: 'buy',
      username: 'johndoe',
      buyAmountNGN: 700000,
      buyRate: 1500,
      usdtBought: 466.67,
      cashback: 100,
      orderWallet: 'System Wallet #WW23',
      walletToPay: 'TTEJGJWHJW62982792NH',
      walletCoin: 'USDT',
      walletNetwork: 'TRX',
      amountSent: 466.67,
      walletSentTo: 'TTEJGJWHJW62982792NH',
      transactionHash: 'ydjkhddjdodjdkdh739370398303309383038939902',
      confirmations: 100,
      userType: 'Individual User',
      userRank: 'Gold User',
      status: 'external_wallet_credited'
    },
    {
      orderId: 'BUSDT21042',
      orderHash: 'i4fjke2y39y3e083ey0e3gd3o3uhd3jbdd',
      orderDateTime: '2025-10-07T14:20:00Z',
      transactionType: 'buy',
      username: 'janesmith',
      buyAmountNGN: 1500000,
      buyRate: 1500,
      usdtBought: 1000,
      cashback: 100,
      orderWallet: 'System Wallet #WW24',
      walletToPay: 'TTEJGJWHJW62982792NH',
      walletCoin: 'USDT',
      walletNetwork: 'TRX',
      amountSent: 1000,
      walletSentTo: 'TTEJGJWHJW62982792NH',
      transactionHash: 'abc123def456ghi789jkl012mno345pqr678stu901',
      confirmations: 150,
      userType: 'Business User',
      userRank: 'Gold User',
      status: 'in_wallet'
    },
    {
      orderId: 'BUSDT21043',
      orderHash: 'j5gkje2y39y3e083ey0e3gd3o3uhd3jbee',
      orderDateTime: '2025-10-08T10:15:00Z',
      transactionType: 'buy',
      username: 'mikejohnson',
      buyAmountNGN: 450000,
      buyRate: 1500,
      usdtBought: 300,
      cashback: 50,
      orderWallet: 'System Wallet #WW25',
      walletToPay: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
      walletCoin: 'USDT',
      walletNetwork: 'TRX',
      amountSent: 0,
      walletSentTo: '',
      transactionHash: '',
      confirmations: 0,
      userType: 'Basic User',
      userRank: 'Silver User',
      status: 'pending'
    },
  ]);

  // Calculate stats
  const stats = [
    {
      title: 'All Buy USDT Transactions',
      subtitle: 'Amount (NGN)',
      value: `₦${transactions.reduce((sum, tx) => sum + tx.buyAmountNGN, 0).toLocaleString()}`,
      change: '+15%',
      icon: DollarSign,
      color: 'bg-blue-500',
      trend: 'up' as const,
    },
    {
      title: 'All Buy USDT Transactions',
      subtitle: 'Number',
      value: transactions.length.toLocaleString(),
      change: '+10%',
      icon: Hash,
      color: 'bg-green-500',
      trend: 'up' as const,
    },
    {
      title: 'All Buy Cashback Given',
      subtitle: 'Amount',
      value: `₦${transactions.reduce((sum, tx) => sum + tx.cashback, 0).toLocaleString()}`,
      change: '+18%',
      icon: TrendingUp,
      color: 'bg-purple-500',
      trend: 'up' as const,
    },
    {
      title: 'All Buy Ledger Balance',
      subtitle: 'Amount',
      value: `${transactions.reduce((sum, tx) => sum + tx.usdtBought, 0).toFixed(2)} USDT`,
      change: '+12%',
      icon: Wallet,
      color: 'bg-orange-500',
      trend: 'up' as const,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'in_wallet':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'external_wallet_credited':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'in_wallet':
        return 'In Wallet';
      case 'external_wallet_credited':
        return 'External Wallet Credited';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const columns = [
    {
      key: 'username',
      label: 'Username',
      render: (value: string, row: BuyTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
            @{value}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {row.userType}
          </span>
          <span className={`inline-flex px-2 py-0.5 text-xs font-semibold rounded-full w-fit ${
            row.userRank.includes('Gold') ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
            row.userRank.includes('Silver') ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400' :
            'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
          }`}>
            {row.userRank}
          </span>
        </div>
      )
    },
    {
      key: 'transactionDetails',
      label: 'Transaction Details',
      render: (_: unknown, row: BuyTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <div className="flex items-center space-x-2">
            <DollarSign size={14} className="text-green-500" />
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              ₦{row.buyAmountNGN.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Wallet size={14} className="text-blue-500" />
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {row.usdtBought.toLocaleString()} USDT
            </span>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-500">
            Rate: ₦{row.buyRate.toLocaleString()}/USDT
          </span>
        </div>
      )
    },
    {
      key: 'walletInfo',
      label: 'Wallet Info',
      render: (_: unknown, row: BuyTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            {row.orderWallet}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {row.walletCoin} ({row.walletNetwork})
          </span>
        </div>
      )
    },
    {
      key: 'orderInfo',
      label: 'Order Info',
      render: (_: unknown, row: BuyTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <span className="font-mono text-xs font-medium text-gray-900 dark:text-gray-100">
            {row.orderId}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {format(new Date(row.orderDateTime), 'MMM dd, HH:mm')}
          </span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <div className="py-2">
          <span className={`inline-flex px-3 py-1.5 text-xs font-semibold rounded-full capitalize ${getStatusColor(value)}`}>
            {getStatusLabel(value)}
          </span>
        </div>
      )
    },
    {
      key: 'hash',
      label: 'Hash',
      render: (_: unknown, row: BuyTransactionDetail) => (
        <div className="py-2">
          {row.transactionHash ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-3 py-1.5 text-xs font-medium text-white bg-gray-600 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-1"
            >
              <Hash size={12} />
              <span>Hash</span>
            </motion.button>
          ) : (
            <span className="text-xs text-gray-400">N/A</span>
          )}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: BuyTransactionDetail) => (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setSelectedTransaction(row);
            setShowDetailModal(true);
          }}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <div className="flex items-center space-x-1">
            <Eye size={16} />
            <span>View</span>
          </div>
        </motion.button>
      )
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Buy Transactions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and monitor all USDT buy transactions
        </p>
      </div>

      {/* Stats Grid - 4 Columns */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
                    {stat.subtitle}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-1">
                    <TrendIcon
                      size={16}
                      className={
                        stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                      }
                    />
                    <span
                      className={`text-sm ml-1 ${
                        stat.trend === 'up'
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">
                      vs last month
                    </span>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`p-3 rounded-lg ${stat.color}`}
                >
                  <Icon size={24} className="text-white" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
      >
        <div className="space-y-4">
          {/* Date Filter */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="all_time">All Time</option>
              <option value="today">Today</option>
              <option value="this_month">This Month</option>
              <option value="last_month">Last Month</option>
              <option value="custom_date">Custom Date</option>
            </select>

            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center px-4 py-2 text-gray-700 border border-gray-300 rounded-lg dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300"
              >
                <Filter size={16} className="mr-2" />
                Filter
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center px-4 py-2 text-white bg-brand-600 rounded-lg hover:bg-brand-700"
              >
                <Download size={16} className="mr-2" />
                Export CSV
              </motion.button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by Order ID, Username, Wallet Address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            />
          </div>
        </div>
      </motion.div>

      {/* Transactions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <DataTable
          data={transactions}
          columns={columns}
          searchable={true}
          filterable={true}
          exportable={true}
          itemsPerPage={15}
        />
      </motion.div>

      {/* Transaction Detail Modal */}
      {showDetailModal && selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Transaction Details
                </h2>
                <p className="text-blue-100 text-sm">
                  Order #{selectedTransaction.orderId}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X size={24} className="text-white" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto p-6 space-y-6">
              {/* Status Banner */}
              <div className={`rounded-xl p-4 ${
                selectedTransaction.status === 'external_wallet_credited' ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800' :
                selectedTransaction.status === 'in_wallet' ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800' :
                selectedTransaction.status === 'pending' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800' :
                'bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      selectedTransaction.status === 'external_wallet_credited' ? 'bg-green-500' :
                      selectedTransaction.status === 'in_wallet' ? 'bg-blue-500' :
                      selectedTransaction.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}>
                      {selectedTransaction.status === 'external_wallet_credited' ? <CheckCircle size={24} className="text-white" /> :
                       selectedTransaction.status === 'in_wallet' ? <Wallet size={24} className="text-white" /> :
                       selectedTransaction.status === 'pending' ? <Clock size={24} className="text-white" /> :
                       <XCircle size={24} className="text-white" />}
                    </div>
                    <div>
                      <p className={`text-lg font-bold ${
                        selectedTransaction.status === 'external_wallet_credited' ? 'text-green-700 dark:text-green-400' :
                        selectedTransaction.status === 'in_wallet' ? 'text-blue-700 dark:text-blue-400' :
                        selectedTransaction.status === 'pending' ? 'text-yellow-700 dark:text-yellow-400' :
                        'text-red-700 dark:text-red-400'
                      }`}>
                        {getStatusLabel(selectedTransaction.status)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {format(new Date(selectedTransaction.orderDateTime), 'MMMM dd, yyyy • h:mm a')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Username</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">@{selectedTransaction.username}</p>
                    <span className={`inline-flex px-2 py-0.5 text-xs font-semibold rounded-full mt-1 ${
                      selectedTransaction.userRank.includes('Gold') ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                      selectedTransaction.userRank.includes('Silver') ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400' :
                      'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                    }`}>
                      {selectedTransaction.userRank}
                    </span>
                  </div>
                </div>
              </div>

              {/* Transaction Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">Amount Paid (NGN)</p>
                    <DollarSign size={20} className="text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-green-900 dark:text-green-300">
                    ₦{selectedTransaction.buyAmountNGN.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                    Rate: ₦{selectedTransaction.buyRate.toLocaleString()}/USDT
                  </p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-400">USDT Bought</p>
                    <Wallet size={20} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">
                    {selectedTransaction.usdtBought.toLocaleString()} USDT
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">
                    Total due amount
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-400">Cashback Earned</p>
                    <TrendingUp size={20} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <p className="text-2xl font-bold text-purple-900 dark:text-purple-300">
                    ₦{selectedTransaction.cashback.toLocaleString()}
                  </p>
                  <p className="text-xs text-purple-600 dark:text-purple-500 mt-1">
                    Reward credited to user
                  </p>
                </div>
              </div>

              {/* Order Information */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Hash size={20} className="mr-2 text-blue-500" />
                  Order Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Order ID</p>
                    <p className="text-sm font-mono font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.orderId}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Transaction Type</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      Buy USDT
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Order Wallet</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.orderWallet}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Order Date/Time</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {format(new Date(selectedTransaction.orderDateTime), 'MMM dd, yyyy • h:mm a')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Wallet Information */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Wallet size={20} className="mr-2 text-blue-500" />
                  Wallet Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800 md:col-span-2">
                    <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">Wallet to Pay To</p>
                    <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded border border-blue-300 dark:border-blue-700">
                      <p className="text-xs font-mono font-semibold text-blue-900 dark:text-blue-300 break-all">
                        {selectedTransaction.walletToPay}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="ml-2 p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded"
                      >
                        <Copy size={16} className="text-blue-600 dark:text-blue-400" />
                      </motion.button>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Wallet Coin</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.walletCoin}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Wallet Network</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.walletNetwork}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Status */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <DollarSign size={20} className="mr-2 text-green-500" />
                  Payment Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Amount Sent</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.amountSent > 0 ? `${selectedTransaction.amountSent.toLocaleString()} USDT` : 'Pending'}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Confirmations</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.confirmations > 0 ? selectedTransaction.confirmations : 'N/A'}
                    </p>
                  </div>
                  {selectedTransaction.walletSentTo && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 md:col-span-2">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Wallet Sent To</p>
                      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all">
                          {selectedTransaction.walletSentTo}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="ml-2 p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
                        >
                          <Copy size={16} className="text-gray-600 dark:text-gray-400" />
                        </motion.button>
                      </div>
                    </div>
                  )}
                  {selectedTransaction.transactionHash && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 md:col-span-2">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Transaction Hash</p>
                      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all">
                          {selectedTransaction.transactionHash}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="ml-2 p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
                        >
                          <Copy size={16} className="text-gray-600 dark:text-gray-400" />
                        </motion.button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4 flex justify-end space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowDetailModal(false)}
                className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Close
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Download size={16} />
                <span>Export Details</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default BuyTransactions;

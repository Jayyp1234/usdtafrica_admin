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
  AlertTriangle,
  XCircle,
  Shield,
  Building
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import { Transaction } from '../types';
import { format } from 'date-fns';

interface SellTransactionDetail {
  orderId: string;
  orderHash: string;
  orderDateTime: string;
  transactionType: 'sell';
  sellAmount: number;
  sellRate: number;
  totalDue: number;
  cashback: number;
  paymentBank: string;
  accountNumber: string;
  accountName: string;
  payRef: string;
  amountPaid: number;
  accountPaidTo: string;
  paymentTime: string;
  sessionId: string;
  userType: string;
  userRank: string;
  status: 'pending' | 'in_wallet' | 'autowithdrawal_successful' | 'cancelled';
}

const SellTransactions: React.FC = () => {
  const [dateFilter, setDateFilter] = useState('all_time');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState<SellTransactionDetail | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Sample transactions data
  const [transactions] = useState<SellTransactionDetail[]>([
    {
      orderId: 'SUSDT21041',
      orderHash: 'g2djke2y39y3e083ey0e3gd3o3uhd3jbdd',
      orderDateTime: '2025-10-06T18:34:00Z',
      transactionType: 'sell',
      sellAmount: 100,
      sellRate: 1400,
      totalDue: 140000,
      cashback: 100,
      paymentBank: 'GTB',
      accountNumber: '6286383387',
      accountName: 'Tunde Buremo',
      payRef: 'PR6283793733',
      amountPaid: 56000,
      accountPaidTo: 'GTB/62863837338',
      paymentTime: '2025-04-22T00:32:00Z',
      sessionId: '63876383739873392382',
      userType: 'Basic User',
      userRank: 'Bronze User',
      status: 'pending'
    },
    {
      orderId: 'SUSDT21042',
      orderHash: 'a1djke2y39y3e083ey0e3gd3o3uhd3jbaa',
      orderDateTime: '2025-10-07T14:20:00Z',
      transactionType: 'sell',
      sellAmount: 500,
      sellRate: 1400,
      totalDue: 700000,
      cashback: 500,
      paymentBank: 'Access Bank',
      accountNumber: '0123456789',
      accountName: 'John Doe',
      payRef: 'PR6283793734',
      amountPaid: 700000,
      accountPaidTo: 'Access Bank/0123456789',
      paymentTime: '2025-10-07T14:25:00Z',
      sessionId: '63876383739873392383',
      userType: 'Individual User',
      userRank: 'Gold User',
      status: 'autowithdrawal_successful'
    },
    {
      orderId: 'SUSDT21043',
      orderHash: 'b2djke2y39y3e083ey0e3gd3o3uhd3jbbb',
      orderDateTime: '2025-10-08T10:15:00Z',
      transactionType: 'sell',
      sellAmount: 200,
      sellRate: 1400,
      totalDue: 280000,
      cashback: 200,
      paymentBank: 'First Bank',
      accountNumber: '9876543210',
      accountName: 'Jane Smith',
      payRef: 'PR6283793735',
      amountPaid: 280000,
      accountPaidTo: 'First Bank/9876543210',
      paymentTime: '2025-10-08T10:20:00Z',
      sessionId: '63876383739873392384',
      userType: 'Business User',
      userRank: 'Silver User',
      status: 'in_wallet'
    },
  ]);

  // Calculate stats
  const stats = [
    {
      title: 'All Sell USDT Transactions',
      subtitle: 'Amount',
      value: `$${transactions.reduce((sum, tx) => sum + tx.sellAmount, 0).toLocaleString()}`,
      change: '+12%',
      icon: DollarSign,
      color: 'bg-blue-500',
      trend: 'up' as const,
    },
    {
      title: 'All Sell USDT Transactions',
      subtitle: 'Number',
      value: transactions.length.toLocaleString(),
      change: '+8%',
      icon: Hash,
      color: 'bg-green-500',
      trend: 'up' as const,
    },
    {
      title: 'All Sell Cashback Given',
      subtitle: 'Amount',
      value: `₦${transactions.reduce((sum, tx) => sum + tx.cashback, 0).toLocaleString()}`,
      change: '+15%',
      icon: TrendingUp,
      color: 'bg-purple-500',
      trend: 'up' as const,
    },
    {
      title: 'All Sell Ledger Balance',
      subtitle: 'Amount',
      value: `₦${transactions.reduce((sum, tx) => sum + tx.totalDue, 0).toLocaleString()}`,
      change: '+10%',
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
      case 'autowithdrawal_successful':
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
      case 'autowithdrawal_successful':
        return 'Autowithdrawal Successful';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const columns = [
    {
      key: 'userInfo',
      label: 'User Info',
      render: (_: unknown, row: SellTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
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
      render: (_: unknown, row: SellTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <div className="flex items-center space-x-2">
            <Wallet size={14} className="text-blue-500" />
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {row.sellAmount.toLocaleString()} USDT
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <DollarSign size={14} className="text-green-500" />
            <span className="text-xs text-gray-600 dark:text-gray-400">
              ₦{row.totalDue.toLocaleString()}
            </span>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-500">
            Rate: ₦{row.sellRate.toLocaleString()}/USDT
          </span>
        </div>
      )
    },
    {
      key: 'bankInfo',
      label: 'Bank Info',
      render: (_: unknown, row: SellTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <div className="flex items-center gap-1.5">
            <Building size={14} className="text-blue-500" />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {row.bankName}
            </span>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {row.accountName}
          </span>
          <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
            {row.accountNumber}
          </span>
        </div>
      )
    },
    {
      key: 'orderInfo',
      label: 'Order Info',
      render: (_: unknown, row: SellTransactionDetail) => (
        <div className="flex flex-col space-y-1 py-2">
          <span className="font-mono text-xs font-medium text-gray-900 dark:text-gray-100">
            {row.orderId}
          </span>
          <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
            {row.orderHash.substring(0, 12)}...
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
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: SellTransactionDetail) => (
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
          Sell Transactions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and monitor all USDT sell transactions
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
              placeholder="Search by Order ID, Hash, User, Account Number..."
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
            <div className="sticky top-0 bg-gradient-to-r from-orange-600 to-orange-700 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Transaction Details
                </h2>
                <p className="text-orange-100 text-sm">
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
                selectedTransaction.status === 'autowithdrawal_successful' ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800' :
                selectedTransaction.status === 'in_wallet' ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800' :
                selectedTransaction.status === 'pending' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800' :
                'bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      selectedTransaction.status === 'autowithdrawal_successful' ? 'bg-green-500' :
                      selectedTransaction.status === 'in_wallet' ? 'bg-blue-500' :
                      selectedTransaction.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}>
                      {selectedTransaction.status === 'autowithdrawal_successful' ? <CheckCircle size={24} className="text-white" /> :
                       selectedTransaction.status === 'in_wallet' ? <Wallet size={24} className="text-white" /> :
                       selectedTransaction.status === 'pending' ? <Clock size={24} className="text-white" /> :
                       <XCircle size={24} className="text-white" />}
                    </div>
                    <div>
                      <p className={`text-lg font-bold ${
                        selectedTransaction.status === 'autowithdrawal_successful' ? 'text-green-700 dark:text-green-400' :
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
                    <p className="text-sm text-gray-600 dark:text-gray-400">User Type</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{selectedTransaction.userType}</p>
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
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-400">USDT Sold</p>
                    <Wallet size={20} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">
                    {selectedTransaction.sellAmount.toLocaleString()} USDT
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">
                    Rate: ₦{selectedTransaction.sellRate.toLocaleString()}/USDT
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">Total Due</p>
                    <DollarSign size={20} className="text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-green-900 dark:text-green-300">
                    ₦{selectedTransaction.totalDue.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                    Amount in Naira
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-400">Cashback</p>
                    <TrendingUp size={20} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <p className="text-2xl font-bold text-purple-900 dark:text-purple-300">
                    ₦{selectedTransaction.cashback.toLocaleString()}
                  </p>
                  <p className="text-xs text-purple-600 dark:text-purple-500 mt-1">
                    Reward earned
                  </p>
                </div>
              </div>

              {/* Order Information */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Hash size={20} className="mr-2 text-orange-500" />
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
                      Sell USDT
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 md:col-span-2">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Transaction Hash</p>
                    <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all">
                      {selectedTransaction.orderHash}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bank Information */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Building size={20} className="mr-2 text-blue-500" />
                  Bank Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Payment Bank</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.paymentBank}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Account Number</p>
                    <p className="text-sm font-mono font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.accountNumber}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 md:col-span-2">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Account Name</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.accountName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <DollarSign size={20} className="mr-2 text-green-500" />
                  Payment Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Payment Reference</p>
                    <p className="text-sm font-mono font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.payRef}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Amount Paid</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      ₦{selectedTransaction.amountPaid.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Account Paid To</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.accountPaidTo}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Payment Time</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {format(new Date(selectedTransaction.paymentTime), 'EEEE, MMM dd, yyyy')}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {format(new Date(selectedTransaction.paymentTime), 'h:mm:ss a')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Session Information */}
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Shield size={20} className="mr-2 text-purple-500" />
                  Session Information
                </h3>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Session ID</p>
                  <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all bg-gray-50 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700">
                    {selectedTransaction.sessionId}
                  </p>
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
                className="px-6 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center space-x-2"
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

export default SellTransactions;

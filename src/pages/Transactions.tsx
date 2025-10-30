import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  Filter,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import { Transaction } from '../types';
import { format } from 'date-fns';

const Transactions: React.FC = () => {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [dateFilter, setDateFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Sample transaction data
  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      user_id: 1,
      type: 'deposit',
      amount: 50000,
      currency: 'NGN',
      status: 'completed',
      description: 'Wallet funding via bank transfer',
      payment_method: 'Bank Transfer',
      reference: 'REF123456789',
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:35:00Z'
    },
    {
      id: 'TXN002',
      user_id: 2,
      type: 'withdrawal',
      amount: 25000,
      currency: 'NGN',
      status: 'pending',
      description: 'Withdrawal to bank account',
      payment_method: 'Bank Transfer',
      reference: 'REF123456790',
      created_at: '2024-01-15T14:22:00Z',
      updated_at: '2024-01-15T14:22:00Z'
    },
    {
      id: 'TXN003',
      user_id: 3,
      type: 'exchange',
      amount: 100,
      currency: 'USD',
      status: 'completed',
      description: 'USD to NGN exchange',
      payment_method: 'Wallet Balance',
      reference: 'REF123456791',
      created_at: '2024-01-15T16:45:00Z',
      updated_at: '2024-01-15T16:50:00Z'
    },
    // Add more sample transactions...
  ];

  const stats = [
    {
      title: "All NGN Funding Wallet ",
      value: "₦2,450,000",
      change: "+12.5%",
      icon: CreditCard,
      color: "bg-blue-500",
      trend: "up",
    },
    {
      title: "All CNY Bought",
      value: "1,234",
      change: "+8.2%",
      icon: CheckCircle,
      color: "bg-green-500",
      trend: "up",
    },
    {
      title: "Number of NGN Funding",
      value: "45",
      change: "-5.1%",
      icon: Clock,
      color: "bg-yellow-500",
      trend: "down",
    },
    {
      title: "Number of CNY Bought",
      value: "12",
      change: "-15.3%",
      icon: XCircle,
      color: "bg-red-500",
      trend: "down",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-green-500" />;
      case "pending":
        return <Clock size={16} className="text-yellow-500" />;
      case "failed":
        return <XCircle size={16} className="text-red-500" />;
      case "cancelled":
        return <AlertCircle size={16} className="text-gray-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      case "cancelled":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "deposit":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "withdrawal":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      case "transfer":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      case "exchange":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  const columns = [
    {
      key: "id",
      label: "Transaction ID",
      sortable: true,
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">
          {value}
        </div>
      ),
    },
    {
      key: "created_at",
      label: "Date & Time",
      sortable: true,
      render: (value: string) => (
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {format(new Date(value), "MMM dd, yyyy")}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {format(new Date(value), "HH:mm:ss")}
          </div>
        </div>
      ),
    },
    {
      key: "type",
      label: "Type",
      sortable: true,
      render: (value: string) => (
        <span
          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getTypeColor(
            value
          )}`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "description",
      label: "Description",
      render: (value: string) => (
        <div
          className="max-w-xs text-sm text-gray-900 truncate dark:text-gray-100"
          title={value}
        >
          {value}
        </div>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      sortable: true,
      render: (value: number, row: Transaction) => (
        <div className="text-right">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {row.currency === "NGN" ? "₦" : row.currency === "USD" ? "$" : "¥"}
            {value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {row.currency}
          </div>
        </div>
      ),
      className: "text-right",
    },
    // {
    //   key: "payment_method",
    //   label: "Payment Method",
    //   render: (value: string) => (
    //     <div className="text-sm text-gray-900 dark:text-gray-100">{value}</div>
    //   ),
    // },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(value)}
          <span
            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(
              value
            )}`}
          >
            {value}
          </span>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, row: Transaction) => (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            setSelectedTransaction(row);
            setShowTransactionModal(true);
          }}
          className="inline-flex items-center px-3 py-1 text-sm text-gray-700 bg-white border border-gray-300 rounded-md dark:border-gray-600 dark:text-gray-300 dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <Eye size={14} className="mr-1" />
          View
        </motion.button>
      ),
      className: "text-right",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Transactions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor and manage all financial transactions
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;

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
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-1">
                    <TrendIcon
                      size={16}
                      className={
                        stat.trend === "up" ? "text-green-500" : "text-red-500"
                      }
                    />
                    <span
                      className={`text-sm ml-1 ${
                        stat.trend === "up" ? "text-green-600" : "text-red-600"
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

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Date Range
            </label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Type
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposit</option>
              <option value="withdrawal">Withdrawal</option>
              <option value="transfer">Transfer</option>
              <option value="exchange">Exchange</option>
            </select>
          </div>

          <div className="flex items-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center w-full px-4 py-2 text-white bg-brand-600 rounded-lg hover:bg-brand-700"
            >
              <Filter size={16} className="mr-2" />
              Apply Filters
            </motion.button>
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
          onRowClick={(transaction) => {
            setSelectedTransaction(transaction);
            setShowTransactionModal(true);
          }}
          itemsPerPage={15}
        />
      </motion.div>

      {/* Transaction Details Modal */}
      {showTransactionModal && selectedTransaction && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
          onClick={() => setShowTransactionModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Transaction Details
              </h2>
              <button
                onClick={() => setShowTransactionModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Transaction ID
                    </label>
                    <p className="font-mono text-lg text-gray-900 dark:text-gray-100">
                      {selectedTransaction.id}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Type
                    </label>
                    <p className="text-lg text-gray-900 capitalize dark:text-gray-100">
                      {selectedTransaction.type}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Amount
                    </label>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {selectedTransaction.currency === "NGN"
                        ? "₦"
                        : selectedTransaction.currency === "USD"
                        ? "$"
                        : "¥"}
                      {selectedTransaction.amount.toLocaleString()}{" "}
                      {selectedTransaction.currency}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Status
                    </label>
                    <div className="flex items-center mt-1 space-x-2">
                      {getStatusIcon(selectedTransaction.status)}
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(
                          selectedTransaction.status
                        )}`}
                      >
                        {selectedTransaction.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Payment Method
                    </label>
                    <p className="text-lg text-gray-900 dark:text-gray-100">
                      {selectedTransaction.payment_method}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Reference
                    </label>
                    <p className="font-mono text-lg text-gray-900 dark:text-gray-100">
                      {selectedTransaction.reference}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Created
                    </label>
                    <p className="text-lg text-gray-900 dark:text-gray-100">
                      {format(new Date(selectedTransaction.created_at), "PPpp")}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Last Updated
                    </label>
                    <p className="text-lg text-gray-900 dark:text-gray-100">
                      {format(new Date(selectedTransaction.updated_at), "PPpp")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Description
                </label>
                <p className="mt-1 text-gray-900 dark:text-gray-100">
                  {selectedTransaction.description}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Transactions;
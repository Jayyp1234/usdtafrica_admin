import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCcw,
  Wallet,
  X,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

interface DashboardProps {
  setCurrentPage?: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setCurrentPage }) => {
  const [dateRange, setDateRange] = React.useState<'all' | 'today' | 'this_month' | 'last_month' | 'custom'>('all');
  const [customFrom, setCustomFrom] = React.useState<string>('');
  const [customTo, setCustomTo] = React.useState<string>('');

  const onGoToTransactions = (sortKey: string) => {
    // TODO: wire sortKey to Transactions filters when available
    // sessionStorage can be used to pass context
    try { sessionStorage.setItem('tx_sort_key', sortKey); } catch {}
    setCurrentPage && setCurrentPage('transactions');
  };

  const stats = [
    {
      title: "Total Users",
      value: "12,345",
      change: "+12%",
      icon: Users,
      color: "bg-brand-600",
      link: "users",
    },
    {
      title: "Total Casual Users",
      value: "4,321",
      change: "+2%",
      icon: Users,
      color: "bg-brand-600",
      link: "users",
    },
    {
      title: "Total Basic Users",
      value: "5,678",
      change: "+4%",
      icon: Users,
      color: "bg-brand-600",
      link: "users",
    },
    {
      title: "Total Individual Users",
      value: "2,346",
      change: "+1%",
      icon: Users,
      color: "bg-brand-600",
      link: "users",
    },
  ];

  // Mock data for overview tables
  
  const makeDetailedTxItems = (prefix: string) =>
    Array.from({ length: 20 }).map((_, i) => ({
      id: i + 1,
      user: `${prefix} user ${i + 1}`,
      email: `user${i + 1}@example.com`,
      amount: i % 2 === 0 ? `₦${(50000 + i * 137).toLocaleString()}` : `${(120 + i).toLocaleString()} USDT`,
      rate: i % 2 === 0 ? `₦${(1440 + i * 5).toLocaleString()}` : `${(0.69 + i * 0.01).toFixed(2)} USDT`,
      status: i % 4 === 0 ? 'Awaiting confirmation' : i % 4 === 1 ? 'Pending review' : i % 4 === 2 ? 'Processing' : 'Queued',
      priority: i % 3 === 0 ? 'High' : i % 3 === 1 ? 'Medium' : 'Low',
      created: `${i + 1} hours ago`,
      paymentMethod: i % 3 === 0 ? 'Bank Transfer' : i % 3 === 1 ? 'Card' : 'Wallet',
      reference: `REF${String(i + 1).padStart(6, '0')}`,
    }));
  const detailedPendingSell = makeDetailedTxItems('Sell');
  const detailedPendingBuy = makeDetailedTxItems('Buy');
  const detailedPendingKyc = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    name: `KYC applicant ${i + 1}`,
    email: `applicant${i + 1}@example.com`,
    type: i % 2 === 0 ? 'Passport' : 'ID Card',
    status: i % 4 === 0 ? 'Documents uploaded' : i % 4 === 1 ? 'Awaiting selfie' : i % 4 === 2 ? 'Under review' : 'Manual review',
    priority: i % 3 === 0 ? 'High' : i % 3 === 1 ? 'Medium' : 'Low',
    submitted: `${i + 1} days ago`,
    documents: i % 2 === 0 ? '2/3 uploaded' : '3/3 uploaded',
    verificationLevel: i % 3 === 0 ? 'Level 1' : i % 3 === 1 ? 'Level 2' : 'Level 3',
  }));

  const [p1, setP1] = React.useState(1);
  const [p2, setP2] = React.useState(1);
  const [p3, setP3] = React.useState(1);
  const pageSize = 5;
  const slice = (arr: any[], page: number) => arr.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = (arr: any[]) => Math.ceil(arr.length / pageSize);

  // Rate system states
  const [sellApiRate, setSellApiRate] = React.useState<number>(1490);
  const [sellMarkup, setSellMarkup] = React.useState<number>(30);
  const [sellRate, setSellRate] = React.useState<number>(1460);
  const [buyMarkup, setBuyMarkup] = React.useState<number>(40);
  const [buyRate, setBuyRate] = React.useState<number>(1500);

  // Refresh states
  const [isRefreshingSell, setIsRefreshingSell] = React.useState<boolean>(false);
  const [isRefreshingBuy, setIsRefreshingBuy] = React.useState<boolean>(false);

  // Toast state
  const [toast, setToast] = React.useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 2500);
  };

  // Generic change modal state
  const [changeModal, setChangeModal] = React.useState<{
    open: boolean;
    title: string;
    value: string;
    onConfirm: (newVal: string) => void;
    description?: string;
  }>({ open: false, title: '', value: '', onConfirm: () => {}, description: '' });

  const openChangeModal = (title: string, current: string, onConfirm: (v: string) => void, description?: string) => {
    setChangeModal({ open: true, title, value: current, onConfirm, description });
  };

  const closeChangeModal = () => setChangeModal((m) => ({ ...m, open: false }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Quick glance at your user metrics
        </p>
      </div>

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="fixed z-50 px-4 py-3 text-sm rounded-md shadow-lg bottom-6 right-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center gap-2"
        >
          {toast.type === 'success' ? (
            <CheckCircle2 size={18} className="text-green-600" />
          ) : (
            <AlertCircle size={18} className="text-red-600" />
          )}
          <span className="text-gray-900 dark:text-gray-100">{toast.message}</span>
        </motion.div>
      )}

      {/* Change Modal */}
      {changeModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeChangeModal} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-md p-6 bg-white rounded-xl shadow-xl border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{changeModal.title}</h4>
                {changeModal.description ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400">{changeModal.description}</p>
                ) : null}
              </div>
              <button type="button" onClick={closeChangeModal} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-gray-600 dark:text-gray-300">New value</label>
                <input
                  type="number"
                  value={changeModal.value}
                  onChange={(e) => setChangeModal((m) => ({ ...m, value: e.target.value }))}
                  className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-md dark:text-gray-100 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={closeChangeModal} className="px-3 py-2 text-sm border rounded-md text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
                <button
                  type="button"
                  onClick={() => {
                    changeModal.onConfirm(changeModal.value);
                    closeChangeModal();
                    showToast('success', 'Value updated successfully');
                  }}
                  className="px-3 py-2 text-sm rounded-md text-white bg-brand-600 hover:bg-brand-700"
                >
                  Save changes
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
            >
              <button
                key={index}
                className="flex items-center justify-between w-full"
                type="button"
                onClick={() => setCurrentPage && setCurrentPage(stat.link)}
              >
                <div className="text-start">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    {stat.change} from last month
                  </p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`p-3 rounded-lg ${stat.color}`}
                >
                  <Icon size={24} className="text-white" />
                </motion.div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Red Separator Line before the 8 transaction metrics */}
      <div className="h-0.5 w-full bg-red-500 rounded" />

      {/* Time Range Filters */}
      <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All time' },
              { id: 'today', label: 'Today' },
              { id: 'this_month', label: 'This month' },
              { id: 'last_month', label: 'Last month' },
              { id: 'custom', label: 'Custom Date' },
            ].map((opt) => (
            <button
                key={opt.id}
              type="button"
                onClick={() => setDateRange(opt.id as any)}
                className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
                  dateRange === opt.id
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {opt.label}
            </button>
            ))}
          </div>
          {dateRange === 'custom' && (
            <div className="flex items-center gap-2 text-sm">
              <label className="text-gray-600 dark:text-gray-300">From</label>
              <input type="date" value={customFrom} onChange={(e)=>setCustomFrom(e.target.value)} className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" />
              <label className="text-gray-600 dark:text-gray-300 ml-2">To</label>
              <input type="date" value={customTo} onChange={(e)=>setCustomTo(e.target.value)} className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" />
            </div>
          )}
        </div>
      </div>

      

      {/* 8 Columns: Sell and Buy stats */}
      <div className="space-y-6">
        {/* SELL */}
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Sell</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Total USDT Sold (Amount)', value: '₦120,000,000', change: '+4%', key: 'sell_volume' },
              { title: 'Total USDT Sold (Count)', value: '8,532', change: '+2%', key: 'sell_count' },
              { title: 'Total Sell Unpaid/Ledger Balance (NGN)', value: '₦3,420,000', change: '-1%', key: 'sell_unpaid_ngn' },
              { title: 'Total Users with Sell Unpaid/Ledger', value: '213', change: '+0.3%', key: 'sell_unpaid_users' },
            ].map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm cursor-pointer dark:bg-gray-800 dark:border-gray-700"
                onClick={() => onGoToTransactions(stat.key)}
              >
                <div className="text-start">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
                  <p className="text-sm text-green-600 dark:text-green-400">{stat.change} from selected range</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* BUY */}
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Buy</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Total USDT Bought (Amount)', value: '120,500 USDT', change: '+6%', key: 'buy_volume' },
              { title: 'Total USDT Bought (Count)', value: '7,214', change: '+3%', key: 'buy_count' },
              { title: 'Total Buy Unpaid/Ledger Balance (USDT)', value: '2,410 USDT', change: '-2%', key: 'buy_unpaid_usdt' },
              { title: 'Total Users with Buy Unpaid/Ledger', value: '145', change: '+1%', key: 'buy_unpaid_users' },
            ].map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm cursor-pointer dark:bg-gray-800 dark:border-gray-700"
                onClick={() => onGoToTransactions(stat.key)}
              >
                <div className="text-start">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
                  <p className="text-sm text-green-600 dark:text-green-400">{stat.change} from selected range</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Rate Systems - 2 columns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Sell Rate System */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="relative flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow">
                <DollarSign size={18} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Sell Rate System</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Realtime sell pricing and processor balance</p>
              </div>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-100 dark:bg-brand-900/20 dark:text-brand-300 dark:border-brand-900">USDT Africa</span>
          </div>
          <div className="p-6">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              <div className="flex items-center justify-between pb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sell Payment Processor Balance</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">₦4,000,000</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">API Rate</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">₦{sellApiRate.toLocaleString()}</span>
                  <button type="button" onClick={() => openChangeModal('Change API Rate (Sell)', String(sellApiRate), (v) => setSellApiRate(Number(v)), 'Update upstream provider rate') } className="inline-flex items-center gap-1 px-2 py-1 text-xs border rounded-md text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-brand-50 hover:border-brand-200 dark:hover:bg-brand-900/20">
                    <TrendingUp size={12} /> Change
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Markup</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{sellMarkup}</span>
                  <button type="button" onClick={() => openChangeModal('Change Markup (Sell)', String(sellMarkup), (v) => setSellMarkup(Number(v)), 'Adjust platform margin') } className="inline-flex items-center gap-1 px-2 py-1 text-xs border rounded-md text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-brand-50 hover:border-brand-200 dark:hover:bg-brand-900/20">
                    <TrendingUp size={12} /> Change
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sell Rate</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">₦{sellRate.toLocaleString()}</span>
                  <button type="button"
                    onClick={() => {
                      if (isRefreshingSell) return;
                      setIsRefreshingSell(true);
                      window.setTimeout(() => {
                        const delta = Math.round((Math.random() * 10 - 5));
                        setSellRate((r) => Math.max(1, r + delta));
                        setIsRefreshingSell(false);
                        showToast('success', 'Sell rate refreshed');
                      }, 1200);
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md border ${isRefreshingSell ? 'opacity-70 cursor-not-allowed' : ''} border-brand-600 text-brand-700 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900/20`}
                  >
                    <motion.span animate={isRefreshingSell ? { rotate: 360 } : { rotate: 0 }} transition={isRefreshingSell ? { repeat: Infinity, duration: 1, ease: 'linear' } : {}} className="inline-flex">
                      <RefreshCcw size={12} />
                    </motion.span>
                    Refresh
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sell System Indicator</span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full" /> System Capable
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Buy Rate System */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="relative flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow">
                <Wallet size={18} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Buy Rate System</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Realtime buy pricing and wallet balance</p>
              </div>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-100 dark:bg-brand-900/20 dark:text-brand-300 dark:border-brand-900">USDT Africa</span>
          </div>
          <div className="p-6">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              <div className="flex items-center justify-between pb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Buy Wallet Balance</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">5,000 USDT</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sell Rate</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">₦{sellRate.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Markup</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{buyMarkup}</span>
                  <button type="button" onClick={() => openChangeModal('Change Markup (Buy)', String(buyMarkup), (v) => setBuyMarkup(Number(v)), 'Adjust platform margin') } className="inline-flex items-center gap-1 px-2 py-1 text-xs border rounded-md text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-brand-50 hover:border-brand-200 dark:hover:bg-brand-900/20">
                    <TrendingUp size={12} /> Change
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Buy Rate</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">₦{buyRate.toLocaleString()}</span>
                  <button type="button"
                    onClick={() => {
                      if (isRefreshingBuy) return;
                      setIsRefreshingBuy(true);
                      window.setTimeout(() => {
                        const delta = Math.round((Math.random() * 10 - 5));
                        setBuyRate((r) => Math.max(1, r + delta));
                        setIsRefreshingBuy(false);
                        showToast('success', 'Buy rate refreshed');
                      }, 1200);
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md border ${isRefreshingBuy ? 'opacity-70 cursor-not-allowed' : ''} border-brand-600 text-brand-700 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900/20`}
                  >
                    <motion.span animate={isRefreshingBuy ? { rotate: 360 } : { rotate: 0 }} transition={isRefreshingBuy ? { repeat: Infinity, duration: 1, ease: 'linear' } : {}} className="inline-flex">
                      <RefreshCcw size={12} />
                    </motion.span>
                    Refresh
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Buy System Indicator</span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full" /> System Capable
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Four detailed tables (Pending Sell, Pending Buy, Pending KYC, System Status) - 2 per row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Pending Sell Transactions */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/10 dark:to-orange-900/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/20">
                <TrendingDown className="text-red-600 dark:text-red-400" size={18} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Pending Sell Transactions</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{detailedPendingSell.length} transactions awaiting processing</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                try { sessionStorage.setItem('tx_sort_key', 'pending_sell'); } catch {}
                setCurrentPage && setCurrentPage('transactions');
              }}
              className="px-3 py-1.5 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 dark:bg-brand-900/20 dark:text-brand-400 dark:hover:bg-brand-900/30 rounded-lg transition-colors"
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Rate</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Priority</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Ref</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y dark:bg-gray-800 divide-gray-200 dark:divide-gray-700">
                {slice(detailedPendingSell, p1).map((row) => (
                  <motion.tr 
                    key={row.id} 
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <td className="px-4 py-4 text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center text-white text-xs font-semibold">
                            {row.user.charAt(0)}
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-gray-900 dark:text-gray-100 truncate">{row.user}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{row.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <div className="font-semibold text-gray-900 dark:text-gray-100">{row.amount}</div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400 font-mono">{row.rate}</td>
                    <td className="px-4 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.status === 'Awaiting confirmation' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        row.status === 'Pending review' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                        row.status === 'Processing' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                        row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      }`}>
                        {row.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">{row.paymentMethod}</td>
                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 font-mono text-xs">{row.reference}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200 dark:border-gray-700 dark:bg-gray-900/50">
            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
                onClick={() => setP1(Math.max(1, p1 - 1))} 
                disabled={p1 <= 1}
              >
                Previous
              </button>
              <button 
                type="button" 
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
                onClick={() => setP1(Math.min(totalPages(detailedPendingSell), p1 + 1))} 
                disabled={p1 >= totalPages(detailedPendingSell)}
              >
                Next
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Page {p1} of {totalPages(detailedPendingSell)}
              </span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-xs text-gray-500 dark:text-gray-400">Sell</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Buy Transactions */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20">
                <TrendingUp className="text-green-600 dark:text-green-400" size={18} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Pending Buy Transactions</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{detailedPendingBuy.length} transactions awaiting processing</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                try { sessionStorage.setItem('tx_sort_key', 'pending_buy'); } catch {}
                setCurrentPage && setCurrentPage('transactions');
              }}
              className="px-3 py-1.5 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 dark:bg-brand-900/20 dark:text-brand-400 dark:hover:bg-brand-900/30 rounded-lg transition-colors"
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Rate</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Priority</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Ref</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y dark:bg-gray-800 divide-gray-200 dark:divide-gray-700">
                {slice(detailedPendingBuy, p2).map((row) => (
                  <motion.tr 
                    key={row.id} 
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <td className="px-4 py-4 text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white text-xs font-semibold">
                            {row.user.charAt(0)}
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-gray-900 dark:text-gray-100 truncate">{row.user}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{row.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <div className="font-semibold text-gray-900 dark:text-gray-100">{row.amount}</div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400 font-mono">{row.rate}</td>
                    <td className="px-4 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.status === 'Awaiting confirmation' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        row.status === 'Pending review' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                        row.status === 'Processing' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                        row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      }`}>
                        {row.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">{row.paymentMethod}</td>
                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 font-mono text-xs">{row.reference}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200 dark:border-gray-700 dark:bg-gray-900/50">
            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
                onClick={() => setP2(Math.max(1, p2 - 1))} 
                disabled={p2 <= 1}
              >
                Previous
              </button>
              <button 
                type="button" 
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
                onClick={() => setP2(Math.min(totalPages(detailedPendingBuy), p2 + 1))} 
                disabled={p2 >= totalPages(detailedPendingBuy)}
              >
                Next
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Page {p2} of {totalPages(detailedPendingBuy)}
              </span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-500 dark:text-gray-400">Buy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pending KYC */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                <Users className="text-blue-600 dark:text-blue-400" size={18} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Pending KYC Applications</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{detailedPendingKyc.length} applications awaiting verification</p>
              </div>
            </div>
            <button 
              type="button" 
              onClick={() => setCurrentPage && setCurrentPage('kyc')} 
              className="px-3 py-1.5 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 dark:bg-brand-900/20 dark:text-brand-400 dark:hover:bg-brand-900/30 rounded-lg transition-colors"
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Applicant</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Priority</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Documents</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Level</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Submitted</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y dark:bg-gray-800 divide-gray-200 dark:divide-gray-700">
                {slice(detailedPendingKyc, p3).map((row) => (
                  <motion.tr 
                    key={row.id} 
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <td className="px-4 py-4 text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-semibold">
                            {row.name.charAt(0)}
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-gray-900 dark:text-gray-100 truncate">{row.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{row.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 font-medium">{row.type}</td>
                    <td className="px-4 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.status === 'Documents uploaded' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        row.status === 'Awaiting selfie' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        row.status === 'Under review' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                        row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      }`}>
                        {row.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">{row.documents}</td>
                    <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">{row.verificationLevel}</td>
                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">{row.submitted}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200 dark:border-gray-700 dark:bg-gray-900/50">
            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
                onClick={() => setP3(Math.max(1, p3 - 1))} 
                disabled={p3 <= 1}
              >
                Previous
              </button>
              <button 
                type="button" 
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
                onClick={() => setP3(Math.min(totalPages(detailedPendingKyc), p3 + 1))} 
                disabled={p3 >= totalPages(detailedPendingKyc)}
              >
                Next
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Page {p3} of {totalPages(detailedPendingKyc)}
              </span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-500 dark:text-gray-400">KYC</span>
              </div>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-900/10 dark:to-violet-900/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20">
                <CheckCircle2 className="text-purple-600 dark:text-purple-400" size={18} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">System Status</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Real-time system health monitoring</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-500 dark:text-gray-400">All Systems Operational</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {[
              { 
                label: 'SMS System Balance', 
                value: 'NGN 67,000', 
                level: 'green',
                description: 'SMS notifications and alerts',
                lastUsed: '2 hours ago',
                usage: '85% capacity',
                icon: '📱'
              },
              { 
                label: 'Email System Balance', 
                value: 'NGN 100,000', 
                level: 'green',
                description: 'Transactional emails and notifications',
                lastUsed: '30 minutes ago',
                usage: '45% capacity',
                icon: '📧'
              },
              { 
                label: 'OTP System Balance', 
                value: 'NGN 100,000', 
                level: 'yellow',
                description: 'One-time password generation',
                lastUsed: '1 hour ago',
                usage: '92% capacity',
                icon: '🔐'
              },
              { 
                label: 'Bulk SMS System Balance', 
                value: 'NGN 100,000', 
                level: 'green',
                description: 'Mass messaging and campaigns',
                lastUsed: '4 hours ago',
                usage: '60% capacity',
                icon: '📢'
              },
              { 
                label: 'KYC System Balance', 
                value: 'NGN 53,000 / NGN 100,000', 
                level: 'red',
                description: 'Identity verification services',
                lastUsed: '6 hours ago',
                usage: '53% capacity',
                icon: '🆔'
              },
            ].map((s, index) => (
              <motion.div 
                key={s.label} 
                className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/30 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="text-lg">{s.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${s.level === 'green' ? 'bg-green-500' : s.level === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                        <span className="text-sm font-semibold text-gray-900 truncate dark:text-gray-100">{s.label}</span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{s.value}</span>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.usage}</div>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                  <span>Last used: {s.lastUsed}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${
                          s.level === 'green' ? 'bg-green-500' : 
                          s.level === 'yellow' ? 'bg-yellow-500' : 
                          'bg-red-500'
                        }`}
                        style={{ width: s.usage }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium">{s.level === 'green' ? 'Healthy' : s.level === 'yellow' ? 'Warning' : 'Critical'}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      
    </motion.div>
  );
};

export default Dashboard;

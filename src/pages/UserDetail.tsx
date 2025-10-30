import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  User,
  CreditCard,
  Users,
  Bell,
  Trash2,
  FileText,
  Building,
  Activity,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  Edit,
  Ban,
  Download,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Wallet,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  ShoppingBag,
  Repeat,
  Gift
} from 'lucide-react';
import { User as UserType, Transaction, Beneficiary, UserNotification, VirtualAccount, KYCDocument, UserActivity, Cashback, SwapTransaction } from '../types';
import DataTable from '../components/ui/DataTable';
import { format } from 'date-fns';

interface UserDetailProps {
  userId: number;
  onBack: () => void;
}

const UserDetail: React.FC<UserDetailProps> = ({ userId, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserType | null>(null);

  // Sample user data - in real app, fetch from API
  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setUser({
          id: userId,
          fname: 'Abidemi',
          lname: 'Sherifat',
          username: 'abidemi_sherifat',
          email: 'abidemi.sherifat@example.com',
          phone_number: '+234-803-123-4567',
          avatar: undefined,
          userlevel: 2,
          email_verified_at: '2024-01-15T10:30:00Z',
          phone_verified_at: '2024-01-15T10:30:00Z',
          pin: '****',
          referral_code: 'AS12345',
          hear_about_us: 'Social Media',
          registration_status: 'completed',
          referred_by: 'REF98765',
          country_id: 1,
          prevent_usage: 0,
          created_at: '2024-01-15T10:30:00Z',
          updated_at: '2024-01-20T14:22:00Z',
          last_login: '2024-01-20T09:15:00Z',
          kyc_status: 'verified',
          wallet_balance_ngn: 125000,
          wallet_balance_cyn: 850,
          total_transactions: 47,
          total_volume: 2450000,
          risk_score: 25,
          account_tier: 'premium',
          is_suspended: false,
          is_frozen: false,
          is_banned: false,
          user_rank: 'gold',
          total_sell_volume: 4000,
          total_sell_count: 24,
          sell_usdt_wallet_balance: 100,
          sell_usdt_ledger_balance_ngn: 40000,
          total_buy_volume: 400000,
          total_buy_count: 20,
          buy_usdt_wallet_balance_ngn: 400000,
          buy_usdt_ledger_balance_ngn: 100000,
          cashback_wallet_balance: 8000,
          total_cashback_earned: 15000,
          notes: 'High-value customer with excellent transaction history.',
          account_type: 'individual',
          business_verification_status: 'not_submitted'
        });
        setLoading(false);
      }, 1000);
    };

    fetchUser();
  }, [userId]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'sell-desk', label: 'Sell Desk', icon: ShoppingCart },
    { id: 'buy-desk', label: 'Buy Desk', icon: ShoppingBag },
    { id: 'swap-desk', label: 'Instant Swap Desk', icon: Repeat },
    { id: 'transactions', label: 'All Transactions', icon: CreditCard },
    { id: 'cashbacks', label: 'Cashbacks', icon: Gift },
    { id: 'beneficiaries', label: 'Beneficiaries', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'activity', label: 'Activity Log', icon: Activity },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <UserOverview user={user} />;
      case 'sell-desk':
        return <UserSellDesk userId={userId} />;
      case 'buy-desk':
        return <UserBuyDesk userId={userId} />;
      case 'swap-desk':
        return <UserSwapDesk userId={userId} />;
      case 'transactions':
        return <UserTransactions userId={userId} />;
      case 'cashbacks':
        return <UserCashbacks userId={userId} />;
      case 'beneficiaries':
        return <UserBeneficiaries userId={userId} />;
      case 'notifications':
        return <UserNotifications userId={userId} />;
      case 'activity':
        return <UserActivityLog userId={userId} />;
      default:
        return <UserOverview user={user} />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">User not found</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {user.fname} {user.lname}
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <p className="text-gray-600 dark:text-gray-400">@{user.username} • User ID: {user.id}</p>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                user.account_type === 'business' 
                  ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
                  : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
              }`}>
                {user.account_type}
              </span>
              {user.is_suspended && (
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                  SUSPENDED
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Edit size={16} className="mr-2" />
            Edit User
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            <Trash2 size={16} className="mr-2" />
            Suspend
          </motion.button>
        </div>
      </div>

      {/* User Summary Cards - 6 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex flex-col">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Total Sell Volume & Number</p>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
              ${user.total_sell_volume?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {user.total_sell_count || 0} Transactions
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex flex-col">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Sell USDT Wallet Balance</p>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
              ${user.sell_usdt_wallet_balance?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">USDT</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex flex-col">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Sell USDT Ledger Balance</p>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
              ₦{user.sell_usdt_ledger_balance_ngn?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">NGN</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex flex-col">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Buy USDT Wallet Balance</p>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
              ₦{user.buy_usdt_wallet_balance_ngn?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">NGN</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex flex-col space-y-1">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Buy USDT Ledger Balance</p>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
              ₦{user.buy_usdt_ledger_balance_ngn?.toLocaleString() || 0}
            </p>
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Refund to decline
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Approve Fund
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex flex-col">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Cashback Wallet Balance</p>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
              ₦{user.cashback_wallet_balance?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">NGN</p>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex -mb-px overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-brand-600 text-brand-700 dark:text-brand-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Icon size={16} className="mr-2" />
                  {tab.label}
                </motion.button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

// User Overview Component
const UserOverview: React.FC<{ user: UserType | null }> = ({ user }) => {
  if (!user) return null;

  const getKYCStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'vip':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'premium':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* User Profile Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-lg p-6 text-white">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">
                  {user.fname.charAt(0)}{user.lname.charAt(0)}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{user.fname} {user.lname}</h2>
                <p className="text-brand-100">@{user.username}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTierColor(user.account_tier)}`}>
                    {user.account_tier}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getKYCStatusColor(user.kyc_status)}`}>
                    KYC {user.kyc_status || 'PENDING'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Risk Score</span>
                <span className={`text-sm font-medium ${user.risk_score < 30 ? 'text-green-600' : user.risk_score < 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {user.risk_score}/100
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">User Level</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Level {user.userlevel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Last Login</span>
                <span className="text-sm text-gray-900 dark:text-gray-100">
                  {user.last_login ? format(new Date(user.last_login), 'MMM dd, HH:mm') : 'Never'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Mail size={16} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.email}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user.email_verified_at ? 'Verified' : 'Not verified'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone size={16} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {user.phone_number || 'Not provided'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user.phone_verified_at ? 'Verified' : 'Not verified'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar size={16} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {format(new Date(user.created_at), 'PPP')}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Member since</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Account Details</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Shield size={16} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.referral_code}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Referral Code</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users size={16} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {user.referred_by || 'Direct signup'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Referred by</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin size={16} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.hear_about_us}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">How they heard about us</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Information (if business account) */}
      {user.account_type === 'business' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Business Information</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Name</p>
                <p className="text-gray-900 dark:text-gray-100">{user.business_name || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Registration Number</p>
                <p className="text-gray-900 dark:text-gray-100">{user.business_registration_number || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Email</p>
                <p className="text-gray-900 dark:text-gray-100">{user.business_email || 'Not provided'}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Phone</p>
                <p className="text-gray-900 dark:text-gray-100">{user.business_phone || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Tax ID</p>
                <p className="text-gray-900 dark:text-gray-100">{user.tax_identification_number || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Verification Status</p>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  user.business_verification_status === 'verified' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                  user.business_verification_status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                  user.business_verification_status === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                }`}>
                  {user.business_verification_status}
                </span>
              </div>
            </div>
          </div>
          {user.business_address && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Address</p>
              <p className="text-gray-900 dark:text-gray-100">{user.business_address}</p>
            </div>
          )}
        </div>
      )}

      {/* Notes Section */}
      {user.notes && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Admin Notes</h3>
          <p className="text-gray-700 dark:text-gray-300">{user.notes}</p>
        </div>
      )}
    </div>
  );
};

// User Business Info Component
const UserBusinessInfo: React.FC<{ user: UserType | null }> = ({ user }) => {
  if (!user) return null;

  if (user.account_type === 'individual') {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <Building size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">Individual Account</h3>
        <p className="text-gray-500 dark:text-gray-400">This user has an individual account. Business information is not applicable.</p>
      </div>
    );
  }

  const getBusinessVerificationColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Business Overview Card */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{user.business_name || 'Business Name Not Set'}</h2>
            <p className="text-purple-100 mt-1">Registration: {user.business_registration_number || 'Not provided'}</p>
            <div className="flex items-center space-x-4 mt-3">
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getBusinessVerificationColor(user.business_verification_status)}`}>
                {user.business_verification_status || 'NOT SUBMITTED'}
              </span>
            </div>
          </div>
          <div className="text-right">
            <Building size={48} className="text-purple-200" />
          </div>
        </div>
      </div>

      {/* Business Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Email</p>
              <p className="text-gray-900 dark:text-gray-100">{user.business_email || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Phone</p>
              <p className="text-gray-900 dark:text-gray-100">{user.business_phone || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Website</p>
              <p className="text-gray-900 dark:text-gray-100">
                {user.business_website ? (
                  <a href={user.business_website} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:text-brand-700">
                    {user.business_website}
                  </a>
                ) : (
                  'Not provided'
                )}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Address</p>
              <p className="text-gray-900 dark:text-gray-100">{user.business_address || 'Not provided'}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Legal Information</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Registration Number</p>
              <p className="text-gray-900 dark:text-gray-100 font-mono">{user.business_registration_number || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Tax Identification Number</p>
              <p className="text-gray-900 dark:text-gray-100 font-mono">{user.tax_identification_number || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Business License</p>
              <p className="text-gray-900 dark:text-gray-100 font-mono">{user.business_license_number || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Verification Status</p>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getBusinessVerificationColor(user.business_verification_status)}`}>
                {user.business_verification_status?.replace('_', ' ').toUpperCase() || 'NOT SUBMITTED'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Business Description */}
      {user.business_description && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Business Description</h3>
          <p className="text-gray-700 dark:text-gray-300">{user.business_description}</p>
        </div>
      )}

      {/* Business Documents */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Business Documents</h3>
        {user.business_documents && user.business_documents.length > 0 ? (
          <div className="space-y-3">
            {user.business_documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">{doc.document_name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                    {doc.document_type.replace('_', ' ')}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    doc.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                    doc.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                    'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                  }`}>
                    {doc.status.toUpperCase()}
                  </span>
                  <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <FileText size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No business documents uploaded</p>
          </div>
        )}
      </div>
    </div>
  );
};

// User Transactions Component
const UserTransactions: React.FC<{ userId: number }> = ({ userId }) => {
  const [transactions] = useState<Transaction[]>([
    {
      id: 'TXN001',
      user_id: userId,
      type: 'deposit',
      amount: 50000,
      currency: 'NGN',
      status: 'completed',
      description: 'Wallet funding via bank transfer',
      payment_method: 'Bank Transfer',
      reference: 'REF123456789',
      fee: 500,
      approval_status: 'auto_approved',
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:35:00Z'
    },
    // Add more sample transactions...
  ]);

  const columns = [
    {
      key: 'id',
      label: 'Transaction ID',
      sortable: true,
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Date & Time',
      sortable: true,
      render: (value: string) => (
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {format(new Date(value), 'MMM dd, yyyy')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {format(new Date(value), 'HH:mm:ss')}
          </div>
        </div>
      )
    },
    {
      key: 'type',
      label: 'Type',
      sortable: true,
      render: (value: string) => (
        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
          {value}
        </span>
      )
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (value: number, row: Transaction) => (
        <div className="text-right">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {row.currency === 'NGN' ? '₦' : row.currency === 'USD' ? '$' : '¥'}
            {value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{row.currency}</div>
        </div>
      ),
      className: 'text-right'
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {value}
        </span>
      )
    }
  ];

  return (
    <DataTable
      data={transactions}
      columns={columns}
      searchable={true}
      filterable={true}
      exportable={true}
      itemsPerPage={10}
    />
  );
};

// User Beneficiaries Component
const UserBeneficiaries: React.FC<{ userId: number }> = ({ userId }) => {
  const [beneficiaries] = useState<Beneficiary[]>([
    {
      id: 1,
      user_id: userId,
      name: 'Jane Smith',
      account_number: '1234567890',
      bank_name: 'First Bank',
      bank_code: '011',
      account_type: 'savings',
      currency: 'NGN',
      is_verified: true,
      is_active: true,
      created_at: '2024-01-10T10:30:00Z',
      updated_at: '2024-01-10T10:30:00Z'
    },
    // Add more sample beneficiaries...
  ]);

  const columns = [
    {
      key: 'name',
      label: 'Beneficiary Name',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'account_number',
      label: 'Account Number',
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'bank_name',
      label: 'Bank',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'currency',
      label: 'Currency',
      render: (value: string) => (
        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">
          {value}
        </span>
      )
    },
    {
      key: 'is_verified',
      label: 'Status',
      render: (value: boolean, row: Beneficiary) => (
        <div className="flex items-center space-x-2">
          {value ? <CheckCircle size={16} className="text-green-500" /> : <Clock size={16} className="text-yellow-500" />}
          <span className={`text-xs ${value ? 'text-green-600' : 'text-yellow-600'}`}>
            {value ? 'Verified' : 'Pending'}
          </span>
        </div>
      )
    }
  ];

  return (
    <DataTable
      data={beneficiaries}
      columns={columns}
      searchable={true}
      exportable={true}
      itemsPerPage={10}
    />
  );
};

// User Notifications Component
const UserNotifications: React.FC<{ userId: number }> = ({ userId }) => {
  const [notifications] = useState<UserNotification[]>([
    {
      id: 1,
      user_id: userId,
      title: 'Transaction Completed',
      message: 'Your deposit of ₦50,000 has been successfully processed.',
      type: 'success',
      is_read: false,
      created_at: '2024-01-15T10:30:00Z'
    },
    // Add more sample notifications...
  ]);

  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (value: string, row: UserNotification) => (
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${row.is_read ? 'bg-gray-300' : 'bg-brand-600'}`} />
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}</span>
        </div>
      )
    },
    {
      key: 'message',
      label: 'Message',
      render: (value: string) => (
        <div className="text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">{value}</div>
      )
    },
    {
      key: 'type',
      label: 'Type',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'warning' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          value === 'error' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
          'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'created_at',
      label: 'Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {format(new Date(value), 'MMM dd, yyyy HH:mm')}
        </div>
      )
    }
  ];

  return (
    <DataTable
      data={notifications}
      columns={columns}
      searchable={true}
      itemsPerPage={10}
    />
  );
};

// User KYC Component
const UserKYC: React.FC<{ userId: number }> = ({ userId }) => {
  const [documents] = useState<KYCDocument[]>([
    {
      id: 1,
      user_id: userId,
      document_type: 'passport',
      document_url: '/documents/passport.jpg',
      status: 'approved',
      verified_by: 'Admin User',
      verified_at: '2024-01-15T10:30:00Z',
      created_at: '2024-01-15T09:00:00Z'
    },
    // Add more sample documents...
  ]);

  const columns = [
    {
      key: 'document_type',
      label: 'Document Type',
      render: (value: string) => (
        <span className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">
          {value.replace('_', ' ')}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'verified_by',
      label: 'Verified By',
      render: (value: string) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">{value || 'N/A'}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Uploaded',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {format(new Date(value), 'MMM dd, yyyy')}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value: any, row: KYCDocument) => (
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-1 text-blue-600 hover:text-blue-800"
          >
            <Eye size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-1 text-green-600 hover:text-green-800"
          >
            <Download size={16} />
          </motion.button>
        </div>
      )
    }
  ];

  return (
    <DataTable
      data={documents}
      columns={columns}
      searchable={true}
      itemsPerPage={10}
    />
  );
};

// User Virtual Accounts Component
const UserVirtualAccounts: React.FC<{ userId: number }> = ({ userId }) => {
  const [accounts] = useState<VirtualAccount[]>([
    {
      id: 1,
      user_id: userId,
      account_number: '9876543210',
      account_name: 'John Doe',
      bank_name: 'Providus Bank',
      currency: 'NGN',
      is_active: true,
      created_at: '2024-01-15T10:30:00Z'
    },
    // Add more sample accounts...
  ]);

  const columns = [
    {
      key: 'account_number',
      label: 'Account Number',
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'account_name',
      label: 'Account Name',
      render: (value: string) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'bank_name',
      label: 'Bank',
      render: (value: string) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'currency',
      label: 'Currency',
      render: (value: string) => (
        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">
          {value}
        </span>
      )
    },
    {
      key: 'is_active',
      label: 'Status',
      render: (value: boolean) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  return (
    <DataTable
      data={accounts}
      columns={columns}
      searchable={true}
      itemsPerPage={10}
    />
  );
};

// User Activity Log Component
const UserActivityLog: React.FC<{ userId: number }> = ({ userId }) => {
  const [activities] = useState<UserActivity[]>([
    {
      id: 1,
      user_id: userId,
      action: 'login',
      description: 'User logged in successfully',
      ip_address: '192.168.1.1',
      user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Lagos, Nigeria',
      created_at: '2024-01-15T10:30:00Z'
    },
    // Add more sample activities...
  ]);

  const columns = [
    {
      key: 'action',
      label: 'Action',
      render: (value: string) => (
        <span className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">{value}</span>
      )
    },
    {
      key: 'description',
      label: 'Description',
      render: (value: string) => (
        <div className="text-sm text-gray-600 dark:text-gray-400">{value}</div>
      )
    },
    {
      key: 'ip_address',
      label: 'IP Address',
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'location',
      label: 'Location',
      render: (value: string) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">{value || 'Unknown'}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Timestamp',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {format(new Date(value), 'MMM dd, yyyy HH:mm:ss')}
        </div>
      )
    }
  ];

  return (
    <DataTable
      data={activities}
      columns={columns}
      searchable={true}
      itemsPerPage={15}
    />
  );
};

// User Sell Desk Component
const UserSellDesk: React.FC<{ userId: number }> = ({ userId }) => {
  const [transactions] = useState<Transaction[]>([
    {
      id: 'SELL001',
      user_id: userId,
      type: 'sell',
      amount: 500,
      currency: 'USDT',
      status: 'completed',
      description: 'Sell USDT for NGN',
      payment_method: 'Bank Transfer',
      reference: 'SELL-REF123456',
      fee: 5,
      exchange_rate: 800,
      recipient_name: 'John Doe',
      recipient_account: '1234567890',
      bank_name: 'First Bank',
      approval_status: 'approved',
      created_at: '2024-01-20T10:30:00Z',
      updated_at: '2024-01-20T10:35:00Z'
    },
    {
      id: 'SELL002',
      user_id: userId,
      type: 'sell',
      amount: 200,
      currency: 'USDT',
      status: 'pending',
      description: 'Sell USDT for NGN',
      payment_method: 'Bank Transfer',
      reference: 'SELL-REF123457',
      fee: 2,
      exchange_rate: 800,
      recipient_name: 'John Doe',
      recipient_account: '1234567890',
      bank_name: 'GTBank',
      approval_status: 'manual_review',
      created_at: '2024-01-21T14:22:00Z',
      updated_at: '2024-01-21T14:22:00Z'
    },
  ]);

  const columns = [
    {
      key: 'reference',
      label: 'Reference',
      sortable: true,
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Date & Time',
      sortable: true,
      render: (value: string) => (
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {format(new Date(value), 'MMM dd, yyyy')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {format(new Date(value), 'HH:mm:ss')}
          </div>
        </div>
      )
    },
    {
      key: 'amount',
      label: 'Amount (USDT)',
      sortable: true,
      render: (value: number) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          ${value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'exchange_rate',
      label: 'Rate',
      render: (value: number) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          ₦{value.toLocaleString()}/USDT
        </div>
      )
    },
    {
      key: 'total',
      label: 'Total (NGN)',
      render: (_: unknown, row: Transaction) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          ₦{((row.exchange_rate || 0) * row.amount).toLocaleString()}
        </div>
      )
    },
    {
      key: 'bank_name',
      label: 'Bank',
      render: (value: string) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">{value || 'N/A'}</div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          value === 'declined' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
          'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: Transaction) => (
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-1 text-blue-600 hover:text-blue-800"
          >
            <Eye size={16} />
          </motion.button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Sell Transactions</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total Volume: <span className="font-semibold text-gray-900 dark:text-gray-100">
              ${transactions.reduce((sum, tx) => sum + tx.amount, 0).toLocaleString()}
            </span>
          </span>
        </div>
      </div>
      <DataTable
        data={transactions}
        columns={columns}
        searchable={true}
        filterable={true}
        exportable={true}
        itemsPerPage={10}
      />
    </div>
  );
};

// User Buy Desk Component
const UserBuyDesk: React.FC<{ userId: number }> = ({ userId }) => {
  const [transactions] = useState<Transaction[]>([
    {
      id: 'BUY001',
      user_id: userId,
      type: 'buy',
      amount: 400000,
      currency: 'NGN',
      status: 'completed',
      description: 'Buy USDT with NGN',
      payment_method: 'Bank Transfer',
      reference: 'BUY-REF123456',
      fee: 5000,
      exchange_rate: 800,
      approval_status: 'approved',
      created_at: '2024-01-19T10:30:00Z',
      updated_at: '2024-01-19T10:35:00Z'
    },
    {
      id: 'BUY002',
      user_id: userId,
      type: 'buy',
      amount: 200000,
      currency: 'NGN',
      status: 'pending',
      description: 'Buy USDT with NGN',
      payment_method: 'Virtual Account',
      reference: 'BUY-REF123457',
      fee: 2500,
      exchange_rate: 800,
      approval_status: 'manual_review',
      created_at: '2024-01-20T14:22:00Z',
      updated_at: '2024-01-20T14:22:00Z'
    },
  ]);

  const [virtualAccounts] = useState<VirtualAccount[]>([
    {
      id: 1,
      user_id: userId,
      account_number: '9876543210',
      account_name: 'John Doe',
      bank_name: 'Providus Bank',
      currency: 'NGN',
      is_active: true,
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      user_id: userId,
      account_number: '1234567890',
      account_name: 'John Doe',
      bank_name: 'Wema Bank',
      currency: 'NGN',
      is_active: true,
      created_at: '2024-01-15T10:30:00Z'
    },
  ]);

  const transactionColumns = [
    {
      key: 'reference',
      label: 'Reference',
      sortable: true,
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Date & Time',
      sortable: true,
      render: (value: string) => (
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {format(new Date(value), 'MMM dd, yyyy')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {format(new Date(value), 'HH:mm:ss')}
          </div>
        </div>
      )
    },
    {
      key: 'amount',
      label: 'Amount (NGN)',
      sortable: true,
      render: (value: number) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          ₦{value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'exchange_rate',
      label: 'Rate',
      render: (value: number) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          ₦{value.toLocaleString()}/USDT
        </div>
      )
    },
    {
      key: 'usdt_amount',
      label: 'USDT Received',
      render: (_: unknown, row: Transaction) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          ${(row.amount / (row.exchange_rate || 1)).toFixed(2)}
        </div>
      )
    },
    {
      key: 'payment_method',
      label: 'Method',
      render: (value: string) => (
        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
          {value}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          value === 'declined' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
          'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: Transaction) => (
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-1 text-blue-600 hover:text-blue-800"
          >
            <Eye size={16} />
          </motion.button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Virtual Accounts Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Virtual Accounts for Deposits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {virtualAccounts.map((account) => (
            <div key={account.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{account.bank_name}</span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  account.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                  'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                }`}>
                  {account.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100 font-mono">{account.account_number}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{account.account_name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Buy Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Buy Transactions</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Total Volume: <span className="font-semibold text-gray-900 dark:text-gray-100">
                ₦{transactions.reduce((sum, tx) => sum + tx.amount, 0).toLocaleString()}
              </span>
            </span>
          </div>
        </div>
        <DataTable
          data={transactions}
          columns={transactionColumns}
          searchable={true}
          filterable={true}
          exportable={true}
          itemsPerPage={10}
        />
      </div>
    </div>
  );
};

// User Swap Desk Component
const UserSwapDesk: React.FC<{ userId: number }> = ({ userId }) => {
  const [swaps] = useState<SwapTransaction[]>([
    {
      id: 'SWAP001',
      user_id: userId,
      from_currency: 'NGN',
      to_currency: 'USDT',
      from_amount: 100000,
      to_amount: 125,
      exchange_rate: 800,
      fee: 1000,
      status: 'completed',
      reference: 'SWAP-REF123456',
      created_at: '2024-01-20T10:30:00Z',
      updated_at: '2024-01-20T10:31:00Z'
    },
    {
      id: 'SWAP002',
      user_id: userId,
      from_currency: 'USDT',
      to_currency: 'NGN',
      from_amount: 50,
      to_amount: 40000,
      exchange_rate: 800,
      fee: 500,
      status: 'completed',
      reference: 'SWAP-REF123457',
      created_at: '2024-01-21T14:22:00Z',
      updated_at: '2024-01-21T14:23:00Z'
    },
  ]);

  const columns = [
    {
      key: 'reference',
      label: 'Reference',
      sortable: true,
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Date & Time',
      sortable: true,
      render: (value: string) => (
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {format(new Date(value), 'MMM dd, yyyy')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {format(new Date(value), 'HH:mm:ss')}
          </div>
        </div>
      )
    },
    {
      key: 'from',
      label: 'From',
      render: (_: unknown, row: SwapTransaction) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          {row.from_amount.toLocaleString()} {row.from_currency}
        </div>
      )
    },
    {
      key: 'to',
      label: 'To',
      render: (_: unknown, row: SwapTransaction) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {row.to_amount.toLocaleString()} {row.to_currency}
        </div>
      )
    },
    {
      key: 'exchange_rate',
      label: 'Rate',
      render: (value: number, row: SwapTransaction) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          1 {row.from_currency} = {(value).toFixed(4)} {row.to_currency}
        </div>
      )
    },
    {
      key: 'fee',
      label: 'Fee',
      render: (value: number, row: SwapTransaction) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          {row.from_currency === 'NGN' ? '₦' : '$'}{value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          value === 'failed' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
          'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
        }`}>
          {value}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Instant Swap Transactions</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total Swaps: <span className="font-semibold text-gray-900 dark:text-gray-100">
              {swaps.length}
            </span>
          </span>
        </div>
      </div>
      <DataTable
        data={swaps}
        columns={columns}
        searchable={true}
        filterable={true}
        exportable={true}
        itemsPerPage={10}
      />
    </div>
  );
};

// User Cashbacks Component
const UserCashbacks: React.FC<{ userId: number }> = ({ userId }) => {
  const [cashbacks] = useState<Cashback[]>([
    {
      id: 1,
      user_id: userId,
      transaction_id: 'SELL001',
      amount: 2000,
      currency: 'NGN',
      cashback_percentage: 0.5,
      status: 'credited',
      source_transaction_type: 'sell',
      source_transaction_amount: 400000,
      credited_at: '2024-01-20T10:35:00Z',
      created_at: '2024-01-20T10:30:00Z'
    },
    {
      id: 2,
      user_id: userId,
      transaction_id: 'BUY001',
      amount: 1500,
      currency: 'NGN',
      cashback_percentage: 0.5,
      status: 'credited',
      source_transaction_type: 'buy',
      source_transaction_amount: 300000,
      credited_at: '2024-01-19T10:35:00Z',
      created_at: '2024-01-19T10:30:00Z'
    },
    {
      id: 3,
      user_id: userId,
      transaction_id: 'SWAP001',
      amount: 500,
      currency: 'NGN',
      cashback_percentage: 0.5,
      status: 'pending',
      source_transaction_type: 'swap',
      source_transaction_amount: 100000,
      created_at: '2024-01-21T14:22:00Z'
    },
  ]);

  const columns = [
    {
      key: 'transaction_id',
      label: 'Transaction ID',
      sortable: true,
      render: (value: string) => (
        <div className="font-mono text-sm text-gray-900 dark:text-gray-100">{value}</div>
      )
    },
    {
      key: 'created_at',
      label: 'Date & Time',
      sortable: true,
      render: (value: string) => (
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {format(new Date(value), 'MMM dd, yyyy')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {format(new Date(value), 'HH:mm:ss')}
          </div>
        </div>
      )
    },
    {
      key: 'source_transaction_type',
      label: 'Type',
      render: (value: string) => (
        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
          {value}
        </span>
      )
    },
    {
      key: 'source_transaction_amount',
      label: 'Transaction Amount',
      sortable: true,
      render: (value: number) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          ₦{value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'cashback_percentage',
      label: 'Cashback %',
      render: (value: number) => (
        <div className="text-sm text-gray-900 dark:text-gray-100">
          {value}%
        </div>
      )
    },
    {
      key: 'amount',
      label: 'Cashback Amount',
      sortable: true,
      render: (value: number) => (
        <div className="text-sm font-medium text-green-600 dark:text-green-400">
          ₦{value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          value === 'credited' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const totalCredited = cashbacks
    .filter(c => c.status === 'credited')
    .reduce((sum, c) => sum + c.amount, 0);

  const totalPending = cashbacks
    .filter(c => c.status === 'pending')
    .reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <p className="text-sm font-medium text-green-600 dark:text-green-400">Total Credited Cashback</p>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">
            ₦{totalCredited.toLocaleString()}
          </p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
          <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Pending Cashback</p>
          <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
            ₦{totalPending.toLocaleString()}
          </p>
        </div>
      </div>

      <DataTable
        data={cashbacks}
        columns={columns}
        searchable={true}
        filterable={true}
        exportable={true}
        itemsPerPage={10}
      />
    </div>
  );
};

export default UserDetail;
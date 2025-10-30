import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users as UsersIcon,
  UserCheck,
  TrendingUp,
  Search,
  Filter,
  Download,
  Plus,
} from "lucide-react";
import DataTable from "../components/ui/DataTable";
import UserModal from "../components/UserModal";
import UserActionsDropdown from "../components/UserActionsDropdown";
import FundWalletModal from "../components/FundWalletModal";
import EditUserModal from "../components/EditUserModal";
import DisableAccountModal from "../components/DisableAccountModal";
import UserDetail from "./UserDetail";
import { User } from "../types";

const Users: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showFundModal, setShowFundModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [showUserDetail, setShowUserDetail] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState("all");
  const [userUsageFilter, setUserUsageFilter] = useState("all");
  const [userActivityFilter, setUserActivityFilter] = useState("all");
  const [userRankFilter, setUserRankFilter] = useState("all");

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      fname: "John",
      lname: "Doe",
      username: "johndoe",
      email: "john.doe@example.com",
      phone_number: "+234-803-123-4567",
      avatar: undefined,
      userlevel: 1,
      email_verified_at: "2024-01-15",
      phone_verified_at: "2024-01-15",
      pin: "****",
      referral_code: "JD12345",
      hear_about_us: "Social Media",
      registration_status: "completed",
      referred_by: undefined,
      country_id: 1,
      prevent_usage: 0,
      created_at: "2024-01-15T10:30:00Z",
      updated_at: "2024-01-20T14:22:00Z",
      last_login: "2024-01-20T09:15:00Z",
      kyc_status: "verified",
      wallet_balance_ngn: 125000,
      wallet_balance_cyn: 850,
      total_transactions: 47,
      total_volume: 2450000,
      risk_score: 25,
      account_tier: "premium",
      is_suspended: false,
      notes: "High-value customer with excellent transaction history.",
      user_rank: "gold",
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
      is_frozen: false,
      is_banned: false,
      account_type: "business",
      business_name: "Doe Enterprises Ltd",
      business_registration_number: "RC123456789",
      business_email: "business@doeenterprises.com",
      business_phone: "+234-803-999-8888",
      business_address: "123 Business District, Victoria Island, Lagos",
      business_website: "https://doeenterprises.com",
      business_description:
        "Leading provider of digital solutions and consulting services",
      tax_identification_number: "TIN987654321",
      business_license_number: "BL456789123",
      business_verification_status: "verified",
      business_documents: [
        {
          id: 1,
          user_id: 1,
          document_type: "cac_certificate",
          document_name: "CAC Certificate.pdf",
          document_url: "/documents/cac-cert.pdf",
          status: "approved",
          verified_by: "Admin User",
          verified_at: "2024-01-16T10:00:00Z",
          created_at: "2024-01-15T14:00:00Z",
        },
      ],
    },
    {
      id: 2,
      fname: "Jane",
      lname: "Smith",
      username: "janesmith",
      email: "jane.smith@example.com",
      phone_number: "+234-803-234-5678",
      avatar: undefined,
      userlevel: 2,
      email_verified_at: "2024-01-14",
      phone_verified_at: undefined,
      pin: "****",
      referral_code: "JS67890",
      hear_about_us: "Google Search",
      registration_status: "completed",
      referred_by: "JD12345",
      country_id: 1,
      prevent_usage: 0,
      created_at: "2024-01-14T14:22:00Z",
      updated_at: "2024-01-19T16:45:00Z",
      last_login: "2024-01-19T11:30:00Z",
      kyc_status: "pending",
      wallet_balance_ngn: 75000,
      wallet_balance_cyn: 420,
      total_transactions: 23,
      total_volume: 890000,
      risk_score: 45,
      account_tier: "basic",
      is_suspended: false,
      notes: "Regular customer with good standing.",
      user_rank: "silver",
      total_sell_volume: 2500,
      total_sell_count: 15,
      sell_usdt_wallet_balance: 50,
      sell_usdt_ledger_balance_ngn: 25000,
      total_buy_volume: 200000,
      total_buy_count: 8,
      buy_usdt_wallet_balance_ngn: 200000,
      buy_usdt_ledger_balance_ngn: 50000,
      cashback_wallet_balance: 3500,
      total_cashback_earned: 5000,
      is_frozen: false,
      is_banned: false,
      account_type: "individual",
      business_verification_status: "not_submitted",
    },
    {
      id: 3,
      fname: "Mike",
      lname: "Johnson",
      username: "mikejohnson",
      email: "mike.johnson@example.com",
      phone_number: "+234-803-345-6789",
      avatar: undefined,
      userlevel: 3,
      email_verified_at: "2024-01-13",
      phone_verified_at: "2024-01-13",
      pin: "****",
      referral_code: "MJ11111",
      hear_about_us: "Friend Referral",
      registration_status: "completed",
      referred_by: "JS67890",
      country_id: 1,
      prevent_usage: 0,
      created_at: "2024-01-13T09:15:00Z",
      updated_at: "2024-01-18T12:00:00Z",
      last_login: "2024-01-18T08:45:00Z",
      kyc_status: "verified",
      wallet_balance_ngn: 350000,
      wallet_balance_cyn: 1250,
      total_transactions: 89,
      total_volume: 5670000,
      risk_score: 15,
      account_tier: "vip",
      is_suspended: false,
      notes: "VIP customer with excellent transaction history.",
      user_rank: "gold",
      total_sell_volume: 8000,
      total_sell_count: 45,
      sell_usdt_wallet_balance: 200,
      sell_usdt_ledger_balance_ngn: 80000,
      total_buy_volume: 800000,
      total_buy_count: 44,
      buy_usdt_wallet_balance_ngn: 800000,
      buy_usdt_ledger_balance_ngn: 200000,
      cashback_wallet_balance: 12000,
      total_cashback_earned: 25000,
      is_frozen: false,
      is_banned: false,
      account_type: "individual",
      business_verification_status: "not_submitted",
      business_documents: [],
    },
  ]);

  const stats = [
    {
      title: "All Users",
      value: users.length.toLocaleString(),
      change: "+12%",
      icon: UsersIcon,
      color: "bg-brand-600",
      trend: "up",
    },
    {
      title: "All Casual Users",
      value: users
        .filter((u) => u.account_tier === "basic" && u.total_transactions < 10)
        .length.toLocaleString(),
      change: "+8%",
      icon: UserCheck,
      color: "bg-green-500",
      trend: "up",
    },
    {
      title: "All Basic Users",
      value: users
        .filter((u) => u.account_tier === "basic")
        .length.toLocaleString(),
      change: "+4%",
      icon: UserCheck,
      color: "bg-blue-500",
      trend: "up",
    },
    {
      title: "All Individual Users",
      value: users
        .filter((u) => u.account_type === "individual")
        .length.toLocaleString(),
      change: "+6%",
      icon: UserCheck,
      color: "bg-purple-500",
      trend: "up",
    },
    {
      title: "All Business Users",
      value: users
        .filter((u) => u.account_type === "business")
        .length.toLocaleString(),
      change: "+15%",
      icon: UserCheck,
      color: "bg-orange-500",
      trend: "up",
    },
  ];

  // Filter users based on selected filters
  let filteredUsers = users.filter((user) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const searchFields = [
        user.username,
        user.email,
        user.phone_number,
        user.fname,
        user.lname,
        user.referral_code,
        user.wallet_balance_ngn?.toString(),
        user.wallet_balance_cyn?.toString(),
      ];
      if (!searchFields.some(field => field?.toLowerCase().includes(query))) {
        return false;
      }
    }

    // User Type filter
    if (userTypeFilter !== "all") {
      if (userTypeFilter === "casual" && !(user.account_tier === "basic" && user.total_transactions < 10)) return false;
      if (userTypeFilter === "basic" && user.account_tier !== "basic") return false;
      if (userTypeFilter === "individual" && user.account_type !== "individual") return false;
      if (userTypeFilter === "business" && user.account_type !== "business") return false;
    }

    // User Activity filter
    if (userActivityFilter !== "all") {
      const now = new Date();
      const lastLogin = user.last_login ? new Date(user.last_login) : null;
      
      if (userActivityFilter === "inactive") {
        if (lastLogin && lastLogin > new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)) return false;
      } else if (lastLogin) {
        const daysDiff = Math.floor((now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24));
        
        switch (userActivityFilter) {
          case "24h":
            if (daysDiff > 1) return false;
            break;
          case "30d":
            if (daysDiff > 30) return false;
            break;
          case "90d":
            if (daysDiff > 90) return false;
            break;
          case "180d":
            if (daysDiff > 180) return false;
            break;
          case "year":
            if (daysDiff > 365) return false;
            break;
        }
      } else {
        return false; // No last login data
      }
    }

    // User Rank filter (based on account_tier and transaction volume)
    if (userRankFilter !== "all") {
      const isGold = user.account_tier === "vip" || user.total_volume > 1000000;
      const isSilver = user.account_tier === "premium" || (user.total_volume > 100000 && user.total_volume <= 1000000);
      const isBronze = user.account_tier === "basic" || user.total_volume <= 100000;
      
      if (userRankFilter === "gold" && !isGold) return false;
      if (userRankFilter === "silver" && !isSilver) return false;
      if (userRankFilter === "bronze" && !isBronze) return false;
    }

    return true;
  });

  // Sort users based on usage filter
  if (userUsageFilter !== "all") {
    filteredUsers.sort((a, b) => {
      switch (userUsageFilter) {
        case "highest_sales_count":
          return (b.total_transactions || 0) - (a.total_transactions || 0);
        case "highest_sales_volume":
          return (b.total_volume || 0) - (a.total_volume || 0);
        case "highest_buy_count":
          // Assuming buy transactions are half of total transactions
          const aBuyCount = Math.floor((a.total_transactions || 0) / 2);
          const bBuyCount = Math.floor((b.total_transactions || 0) / 2);
          return bBuyCount - aBuyCount;
        case "highest_buy_volume":
          // Assuming buy volume is half of total volume
          const aBuyVolume = Math.floor((a.total_volume || 0) / 2);
          const bBuyVolume = Math.floor((b.total_volume || 0) / 2);
          return bBuyVolume - aBuyVolume;
        default:
          return 0;
      }
    });
  }


  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setShowUserDetail(true);
  };

  const handleSaveUser = (userData: Partial<User>) => {
    if (selectedUser) {
      setUsers(
        users.map((user) =>
          user.id === selectedUser.id
            ? { ...user, ...userData, updated_at: new Date().toISOString() }
            : user
        )
      );
      setShowEditModal(false);
      setSelectedUser(null);
    }
  };

  const handleDisableAccount = (reason: string) => {
    if (selectedUser) {
      setUsers(
        users.map((user) =>
          user.id === selectedUser.id
            ? {
                ...user,
                is_suspended: !user.is_suspended,
                suspension_reason: !user.is_suspended ? reason : undefined,
                updated_at: new Date().toISOString(),
              }
            : user
        )
      );
      setShowDisableModal(false);
      setSelectedUser(null);
    }
  };


  const columns = [
    {
      key: "name",
      label: "User Name",
      render: (_: unknown, user: User) => (
        <span>
          {user.fname} {user.lname}
        </span>
      ),
    },
    {
      key: "email",
      label: "Email",
      render: (_: unknown, user: User) => <span>{user.email}</span>,
    },
    {
      key: "phone_number",
      label: "Phone Number",
      render: (_: unknown, user: User) => (
        <span>{user.phone_number || "Not provided"}</span>
      ),
    },
    {
      key: "user_type",
      label: "User Type",
      render: (_: unknown, user: User) => {
        if (user.account_type === "business") return <span className="capitalize">Business</span>;
        return <span className="capitalize">{user.account_tier}</span>;
      },
    },
    {
      key: "user_rank",
      label: "User Rank",
      render: (_: unknown, user: User) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${
          user.user_rank === 'gold' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          user.user_rank === 'silver' ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400' :
          'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
        }`}>
          {user.user_rank}
        </span>
      ),
    },
    {
      key: "total_sell",
      label: "Total Sold",
      render: (_: unknown, user: User) => (
        <div>
          <div className="text-sm font-medium">${user.total_sell_volume.toLocaleString()}</div>
          <div className="text-xs text-gray-500">{user.total_sell_count} txns</div>
        </div>
      ),
    },
    {
      key: "total_buy",
      label: "Total Bought",
      render: (_: unknown, user: User) => (
        <div>
          <div className="text-sm font-medium">₦{user.total_buy_volume.toLocaleString()}</div>
          <div className="text-xs text-gray-500">{user.total_buy_count} txns</div>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (_: unknown, user: User) => (
        <UserActionsDropdown
          user={user}
          isOpen={activeDropdown === user.id}
          onToggle={() =>
            setActiveDropdown(activeDropdown === user.id ? null : user.id)
          }
          actions={[
            { id: "view", label: "View" },
            { id: "freeze", label: user.is_frozen ? "Unfreeze user" : "Freeze user" },
            { id: "ban", label: user.is_banned ? "Unban user" : "Ban user" },
            { id: "edit", label: "Edit User" },
            { id: "sell-desk", label: "User Sell Desk" },
            { id: "buy-desk", label: "User Buy Desk" },
            { id: "transactions", label: "View Transactions" },
          ]}
          onActionClick={(actionId: string, user: User) => {
            setActiveDropdown(null);
            switch (actionId) {
              case "view":
                setSelectedUser(user);
                setShowUserDetail(true);
                break;
              case "freeze":
                setSelectedUser(user);
                setShowDisableModal(true);
                break;
              case "ban":
                setSelectedUser(user);
                /* Implement ban user logic here */
                break;
              case "edit":
                setSelectedUser(user);
                setShowEditModal(true);
                break;
              case "sell-desk":
                setSelectedUser(user);
                setShowUserDetail(true);
                break;
              case "buy-desk":
                setSelectedUser(user);
                setShowUserDetail(true);
                break;
              case "transactions":
                setSelectedUser(user);
                setShowUserDetail(true);
                break;
              default:
                break;
            }
          }}
        />
      ),
    },
  ];

  if (showUserDetail && selectedUser) {
    return (
      <UserDetail
        userId={selectedUser.id}
        onBack={() => {
          setShowUserDetail(false);
          setSelectedUser(null);
        }}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Users Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and monitor all users in the system
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingUp;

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
                        stat.trend === "up"
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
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
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by username, email, phone number, wallet, hash"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            />
          </div>

          {/* Filter Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Sort by User Types */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Sort by User Types
              </label>
              <select
                value={userTypeFilter}
                onChange={(e) => setUserTypeFilter(e.target.value)}
                className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="all">All User Types</option>
                <option value="casual">Casual Users Only</option>
                <option value="basic">Basic Users Only</option>
                <option value="individual">Individual Users Only</option>
                <option value="business">Business Users Only</option>
              </select>
            </div>

            {/* Sort by User Usage */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Sort by User Usage
              </label>
              <select
                value={userUsageFilter}
                onChange={(e) => setUserUsageFilter(e.target.value)}
                className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="all">All Users</option>
                <option value="highest_sales_count">Users with highest sales count</option>
                <option value="highest_sales_volume">Users with highest sales volume</option>
                <option value="highest_buy_count">Users with highest buy count</option>
                <option value="highest_buy_volume">Users with highest buy volume</option>
              </select>
            </div>

            {/* User Activity */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                User Activity
              </label>
              <select
                value={userActivityFilter}
                onChange={(e) => setUserActivityFilter(e.target.value)}
                className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="all">All Active</option>
                <option value="24h">Active in last 24 hours</option>
                <option value="30d">Active in last 30 days</option>
                <option value="90d">Active in last 90 days (quarter)</option>
                <option value="180d">Active in last 180 days (half)</option>
                <option value="year">Active this year</option>
                <option value="inactive">All Inactive</option>
              </select>
            </div>

            {/* Sort by User Rank */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Sort by User Rank
              </label>
              <select
                value={userRankFilter}
                onChange={(e) => setUserRankFilter(e.target.value)}
                className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="all">All Ranks</option>
                <option value="gold">Gold Users</option>
                <option value="silver">Silver Users</option>
                <option value="bronze">Bronze Users</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center px-4 py-2 text-gray-700 border border-gray-300 rounded-lg dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300"
              >
                <Filter size={16} className="mr-2" />
                Advanced Filter
              </motion.button>
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center px-4 py-2 text-white bg-brand-600 rounded-lg hover:bg-brand-700"
              >
                <Download size={16} className="mr-2" />
                Export
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center px-4 py-2 text-white bg-brand-600 rounded-lg hover:bg-brand-700"
              >
                <Plus size={16} className="mr-2" />
                Add User
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <DataTable
          data={filteredUsers}
          columns={columns}
          searchable={true}
          filterable={true}
          exportable={true}
          onRowClick={handleUserClick}
          itemsPerPage={15}
        />
      </motion.div>

      {/* Modals */}
      {showUserModal && selectedUser && (
        <UserModal
          user={selectedUser}
          onClose={() => setShowUserModal(false)}
        />
      )}

      {showFundModal && selectedUser && (
        <FundWalletModal
          user={selectedUser}
          walletType="NGN"
          onClose={() => setShowFundModal(false)}
        />
      )}

      {showEditModal && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveUser}
        />
      )}

      {showDisableModal && selectedUser && (
        <DisableAccountModal
          user={selectedUser}
          onClose={() => setShowDisableModal(false)}
          onConfirm={handleDisableAccount}
        />
      )}
    </motion.div>
  );
};

export default Users;

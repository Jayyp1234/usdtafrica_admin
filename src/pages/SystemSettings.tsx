import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Save, 
  Settings, 
  TrendingUp, 
  TrendingDown, 
  Gift, 
  Wallet
} from 'lucide-react';

const SystemSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState("system");
  const [isLoading, setIsLoading] = useState(false);

  // System Settings State
  const [systemSettings, setSystemSettings] = useState({
    siteName: 'usdt.africa',
    siteDescription: 'Seamless USDT exchange platform for Africa',
    maintenanceMode: false,
    allowRegistration: true,
    twoFactorRequired: false,
    sessionTimeout: '60',
    maxLoginAttempts: '5',
    passwordMinLength: '8',
  });

  // Sell Settings State
  const [sellSettings, setSellSettings] = useState({
    sellEnabled: true,
    minSellAmount: '100',
    maxSellAmount: '1000000',
    sellFeePercentage: '1.5',
    sellProcessingTime: '24',
    autoApproveLimit: '50000',
    sellRateMarkup: '30',
    sellPaymentMethods: ['bank_transfer', 'card', 'wallet'],
  });

  // Buy Settings State
  const [buySettings, setBuySettings] = useState({
    buyEnabled: true,
    minBuyAmount: '50',
    maxBuyAmount: '500000',
    buyFeePercentage: '2.0',
    buyProcessingTime: '12',
    buyRateMarkup: '40',
    buyPaymentMethods: ['bank_transfer', 'card'],
    buyWalletBalance: '5000',
  });

  // Cashback Settings State
  const [cashbackSettings, setCashbackSettings] = useState({
    cashbackEnabled: true,
    cashbackPercentage: '0.5',
    minTransactionForCashback: '1000',
    maxCashbackAmount: '5000',
    cashbackValidityDays: '30',
    tieredCashback: true,
    goldTierPercentage: '1.0',
    silverTierPercentage: '0.7',
    bronzeTierPercentage: '0.5',
  });

  // Ledger Balance Settings State
  const [ledgerSettings, setLedgerSettings] = useState({
    ledgerEnabled: true,
    maxLedgerBalance: '100000',
    ledgerInterestRate: '0.1',
    ledgerInterestPeriod: '30',
    autoSettlement: true,
    settlementThreshold: '10000',
    ledgerFeePercentage: '0.2',
    ledgerWithdrawalLimit: '50000',
  });

  const handleSystemChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setSystemSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSellChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setSellSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleBuyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setBuySettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleCashbackChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setCashbackSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleLedgerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setLedgerSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Show success message
    }, 2000);
  };

  const tabs = [
    { 
      id: "system", 
      label: "System Settings", 
      icon: Settings, 
      description: "General system configuration",
      color: "bg-blue-500"
    },
    { 
      id: "sell", 
      label: "Sell Settings", 
      icon: TrendingDown, 
      description: "USDT selling configuration",
      color: "bg-red-500"
    },
    { 
      id: "buy", 
      label: "Buy Settings", 
      icon: TrendingUp, 
      description: "USDT buying configuration",
      color: "bg-green-500"
    },
    { 
      id: "cashback", 
      label: "Cashback Settings", 
      icon: Gift, 
      description: "Reward and cashback system",
      color: "bg-purple-500"
    },
    { 
      id: "ledger", 
      label: "Ledger Balance Settings", 
      icon: Wallet, 
      description: "Ledger and balance management",
      color: "bg-orange-500"
    },
  ];

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Site Name
          </label>
          <input
            type="text"
            name="siteName"
            value={systemSettings.siteName}
            onChange={handleSystemChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Session Timeout (minutes)
          </label>
          <input
            type="number"
            name="sessionTimeout"
            value={systemSettings.sessionTimeout}
            onChange={handleSystemChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Site Description
        </label>
        <textarea
          name="siteDescription"
          value={systemSettings.siteDescription}
          onChange={handleSystemChange}
          rows={3}
          className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Max Login Attempts
          </label>
          <input
            type="number"
            name="maxLoginAttempts"
            value={systemSettings.maxLoginAttempts}
            onChange={handleSystemChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Password Min Length
          </label>
          <input
            type="number"
            name="passwordMinLength"
            value={systemSettings.passwordMinLength}
            onChange={handleSystemChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            name="maintenanceMode"
            checked={systemSettings.maintenanceMode}
            onChange={handleSystemChange}
            className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
          />
          <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Maintenance Mode
          </label>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            name="allowRegistration"
            checked={systemSettings.allowRegistration}
            onChange={handleSystemChange}
            className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
          />
          <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Allow New Registrations
          </label>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            name="twoFactorRequired"
            checked={systemSettings.twoFactorRequired}
            onChange={handleSystemChange}
            className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
          />
          <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Require Two-Factor Authentication
          </label>
        </div>
      </div>
    </div>
  );

  const renderSellSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <input
          type="checkbox"
          name="sellEnabled"
          checked={sellSettings.sellEnabled}
          onChange={handleSellChange}
          className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
        />
        <label className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Enable USDT Selling
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Minimum Sell Amount (NGN)
          </label>
          <input
            type="number"
            name="minSellAmount"
            value={sellSettings.minSellAmount}
            onChange={handleSellChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Maximum Sell Amount (NGN)
          </label>
          <input
            type="number"
            name="maxSellAmount"
            value={sellSettings.maxSellAmount}
            onChange={handleSellChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Sell Fee Percentage (%)
          </label>
          <input
            type="number"
            step="0.1"
            name="sellFeePercentage"
            value={sellSettings.sellFeePercentage}
            onChange={handleSellChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Processing Time (hours)
          </label>
          <input
            type="number"
            name="sellProcessingTime"
            value={sellSettings.sellProcessingTime}
            onChange={handleSellChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Auto Approve Limit (NGN)
          </label>
          <input
            type="number"
            name="autoApproveLimit"
            value={sellSettings.autoApproveLimit}
            onChange={handleSellChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Rate Markup (NGN)
          </label>
          <input
            type="number"
            name="sellRateMarkup"
            value={sellSettings.sellRateMarkup}
            onChange={handleSellChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>
    </div>
  );

  const renderBuySettings = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <input
          type="checkbox"
          name="buyEnabled"
          checked={buySettings.buyEnabled}
          onChange={handleBuyChange}
          className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
        />
        <label className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Enable USDT Buying
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Minimum Buy Amount (USDT)
          </label>
          <input
            type="number"
            name="minBuyAmount"
            value={buySettings.minBuyAmount}
            onChange={handleBuyChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Maximum Buy Amount (USDT)
          </label>
          <input
            type="number"
            name="maxBuyAmount"
            value={buySettings.maxBuyAmount}
            onChange={handleBuyChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Buy Fee Percentage (%)
          </label>
          <input
            type="number"
            step="0.1"
            name="buyFeePercentage"
            value={buySettings.buyFeePercentage}
            onChange={handleBuyChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Processing Time (hours)
          </label>
          <input
            type="number"
            name="buyProcessingTime"
            value={buySettings.buyProcessingTime}
            onChange={handleBuyChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Rate Markup (NGN)
          </label>
          <input
            type="number"
            name="buyRateMarkup"
            value={buySettings.buyRateMarkup}
            onChange={handleBuyChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Buy Wallet Balance (USDT)
          </label>
          <input
            type="number"
            name="buyWalletBalance"
            value={buySettings.buyWalletBalance}
            onChange={handleBuyChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>
    </div>
  );

  const renderCashbackSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <input
          type="checkbox"
          name="cashbackEnabled"
          checked={cashbackSettings.cashbackEnabled}
          onChange={handleCashbackChange}
          className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
        />
        <label className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Enable Cashback System
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Cashback Percentage (%)
          </label>
          <input
            type="number"
            step="0.1"
            name="cashbackPercentage"
            value={cashbackSettings.cashbackPercentage}
            onChange={handleCashbackChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Min Transaction for Cashback (NGN)
          </label>
          <input
            type="number"
            name="minTransactionForCashback"
            value={cashbackSettings.minTransactionForCashback}
            onChange={handleCashbackChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Max Cashback Amount (NGN)
          </label>
          <input
            type="number"
            name="maxCashbackAmount"
            value={cashbackSettings.maxCashbackAmount}
            onChange={handleCashbackChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Cashback Validity (days)
          </label>
          <input
            type="number"
            name="cashbackValidityDays"
            value={cashbackSettings.cashbackValidityDays}
            onChange={handleCashbackChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          name="tieredCashback"
          checked={cashbackSettings.tieredCashback}
          onChange={handleCashbackChange}
          className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
        />
        <label className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Enable Tiered Cashback
        </label>
      </div>

      {cashbackSettings.tieredCashback && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Gold Tier (%)
            </label>
            <input
              type="number"
              step="0.1"
              name="goldTierPercentage"
              value={cashbackSettings.goldTierPercentage}
              onChange={handleCashbackChange}
              className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Silver Tier (%)
            </label>
            <input
              type="number"
              step="0.1"
              name="silverTierPercentage"
              value={cashbackSettings.silverTierPercentage}
              onChange={handleCashbackChange}
              className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Bronze Tier (%)
            </label>
            <input
              type="number"
              step="0.1"
              name="bronzeTierPercentage"
              value={cashbackSettings.bronzeTierPercentage}
              onChange={handleCashbackChange}
              className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            />
          </div>
        </div>
      )}
    </div>
  );

  const renderLedgerSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <input
          type="checkbox"
          name="ledgerEnabled"
          checked={ledgerSettings.ledgerEnabled}
          onChange={handleLedgerChange}
          className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
        />
        <label className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Enable Ledger Balance System
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Max Ledger Balance (NGN)
          </label>
          <input
            type="number"
            name="maxLedgerBalance"
            value={ledgerSettings.maxLedgerBalance}
            onChange={handleLedgerChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Interest Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            name="ledgerInterestRate"
            value={ledgerSettings.ledgerInterestRate}
            onChange={handleLedgerChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Interest Period (days)
          </label>
          <input
            type="number"
            name="ledgerInterestPeriod"
            value={ledgerSettings.ledgerInterestPeriod}
            onChange={handleLedgerChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Settlement Threshold (NGN)
          </label>
          <input
            type="number"
            name="settlementThreshold"
            value={ledgerSettings.settlementThreshold}
            onChange={handleLedgerChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Ledger Fee Percentage (%)
          </label>
          <input
            type="number"
            step="0.1"
            name="ledgerFeePercentage"
            value={ledgerSettings.ledgerFeePercentage}
            onChange={handleLedgerChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Withdrawal Limit (NGN)
          </label>
          <input
            type="number"
            name="ledgerWithdrawalLimit"
            value={ledgerSettings.ledgerWithdrawalLimit}
            onChange={handleLedgerChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          name="autoSettlement"
          checked={ledgerSettings.autoSettlement}
          onChange={handleLedgerChange}
          className="text-brand-600 border-gray-300 rounded focus:ring-brand-600"
        />
        <label className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Enable Auto Settlement
        </label>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "system":
        return renderSystemSettings();
      case "sell":
        return renderSellSettings();
      case "buy":
        return renderBuySettings();
      case "cashback":
        return renderCashbackSettings();
      case "ledger":
        return renderLedgerSettings();
      default:
        return renderSystemSettings();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configure system settings and preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    isActive
                      ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`p-1 rounded-lg ${isActive ? tab.color : 'bg-gray-100 dark:bg-gray-700'}`}>
                    <Icon size={16} className={isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'} />
                  </div>
                  <div className="text-left">
                    <div>{tab.label}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{tab.description}</div>
                  </div>
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <motion.button
          onClick={handleSubmit}
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-6 py-3 text-white bg-brand-600 rounded-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Settings size={20} />
            </motion.div>
          ) : (
            <Save size={20} />
          )}
          {isLoading ? 'Saving...' : 'Save Settings'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SystemSettings;
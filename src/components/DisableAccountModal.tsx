import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, AlertTriangle, Ban, CheckCircle } from 'lucide-react';
import { User } from '../types';

interface DisableAccountModalProps {
  user: User;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

const DisableAccountModal: React.FC<DisableAccountModalProps> = ({ user, onClose, onConfirm }) => {
  const [reason, setReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert('Please provide a reason for disabling this account');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onConfirm(reason);
      setIsLoading(false);
    }, 1500);
  };

  const isCurrentlyDisabled = user.is_suspended;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            {isCurrentlyDisabled ? (
              <CheckCircle className="text-green-500" size={24} />
            ) : (
              <AlertTriangle className="text-red-500" size={24} />
            )}
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {isCurrentlyDisabled ? 'Enable Account' : 'Disable Account'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* User Info */}
          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {user.fname.charAt(0)}{user.lname.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {user.fname} {user.lname}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Current Status: {isCurrentlyDisabled ? 'Disabled' : 'Active'}
                </p>
              </div>
            </div>
          </div>

          {/* Warning Message */}
          <div className={`mb-6 p-4 rounded-lg border ${
            isCurrentlyDisabled 
              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
              : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
          }`}>
            <div className="flex items-start space-x-2">
              {isCurrentlyDisabled ? (
                <CheckCircle size={16} className="text-green-600 dark:text-green-400 mt-0.5" />
              ) : (
                <AlertTriangle size={16} className="text-red-600 dark:text-red-400 mt-0.5" />
              )}
              <div className={`text-sm ${
                isCurrentlyDisabled 
                  ? 'text-green-800 dark:text-green-200'
                  : 'text-red-800 dark:text-red-200'
              }`}>
                <p className="font-medium">
                  {isCurrentlyDisabled ? 'Enable Account' : 'Disable Account Warning'}
                </p>
                <p>
                  {isCurrentlyDisabled 
                    ? 'This will restore the user\'s access to all platform features and services.'
                    : 'This action will prevent the user from accessing their account and performing any transactions. The user will be logged out immediately.'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Current Suspension Reason (if applicable) */}
          {isCurrentlyDisabled && user.suspension_reason && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Current Suspension Reason
              </label>
              <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-800 dark:text-gray-200">{user.suspension_reason}</p>
              </div>
            </div>
          )}

          {/* Reason Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {isCurrentlyDisabled ? 'Reason for Enabling' : 'Reason for Disabling'} <span className="text-red-500">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={isCurrentlyDisabled 
                ? "Explain why you're enabling this account..."
                : "Explain why you're disabling this account..."
              }
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading || !reason.trim()}
              className={`flex-1 flex items-center justify-center px-4 py-2 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed ${
                isCurrentlyDisabled 
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {isCurrentlyDisabled ? (
                <CheckCircle size={16} className="mr-2" />
              ) : (
                <Ban size={16} className="mr-2" />
              )}
              {isLoading 
                ? 'Processing...' 
                : isCurrentlyDisabled 
                  ? 'Enable Account' 
                  : 'Disable Account'
              }
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default DisableAccountModal;
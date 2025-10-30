import React from 'react';
import { X, Mail, Phone, Calendar, MapPin, User, Shield, CreditCard } from 'lucide-react';

interface UserModalProps {
  user: any;
  onClose: () => void;
}

const UserModal: React.FC<UserModalProps> = ({ user, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* User Avatar and Basic Info */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">
                {user.fname.charAt(0)}{user.lname.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {user.fname} {user.lname}
              </h3>
              <p className="text-gray-600">@{user.username}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  user.registration_status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {user.registration_status}
                </span>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                  Level {user.userlevel}
                </span>
              </div>
            </div>
          </div>

          {/* User Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 border-b pb-2">Contact Information</h4>
              
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.email}</p>
                  <p className="text-xs text-gray-500">
                    {user.email_verified_at ? 'Verified' : 'Not verified'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {user.phone_number || 'Not provided'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user.phone_verified_at ? 'Verified' : 'Not verified'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar size={16} className="text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(user.created_at).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-500">Member since</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 border-b pb-2">Account Details</h4>
              
              <div className="flex items-center space-x-3">
                <User size={16} className="text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.referral_code}</p>
                  <p className="text-xs text-gray-500">Referral Code</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Shield size={16} className="text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {user.referred_by || 'Direct signup'}
                  </p>
                  <p className="text-xs text-gray-500">Referred by</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.hear_about_us}</p>
                  <p className="text-xs text-gray-500">How they heard about us</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-4">Account Status</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900">Email</p>
                <p className={`text-xs ${user.email_verified_at ? 'text-green-600' : 'text-red-600'}`}>
                  {user.email_verified_at ? 'Verified' : 'Unverified'}
                </p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900">Phone</p>
                <p className={`text-xs ${user.phone_verified_at ? 'text-green-600' : 'text-red-600'}`}>
                  {user.phone_verified_at ? 'Verified' : 'Unverified'}
                </p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900">Registration</p>
                <p className={`text-xs ${user.registration_status === 'completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                  {user.registration_status}
                </p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900">Account</p>
                <p className={`text-xs ${user.prevent_usage ? 'text-red-600' : 'text-green-600'}`}>
                  {user.prevent_usage ? 'Restricted' : 'Active'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileCheck,
  Clock,
  Star,
  TrendingUp,
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Shield,
  Settings,
  MoreVertical,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Flag,
  User,
  Calendar,
  TrendingDown,
  BarChart3,
  PieChart,
  RefreshCw,
  Edit,
  Trash2,
  Send,
  AlertTriangle,
  CheckCircle2,
  X,
  Plus,
  Minus
} from 'lucide-react';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState('kyc-verification');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const tabs = [
    { 
      id: 'kyc-verification', 
      label: 'KYC Verification', 
      icon: FileCheck,
      description: 'Review and verify user identity documents',
      color: 'bg-blue-500',
      count: 1247
    },
    { 
      id: 'pending-kyc', 
      label: 'Pending KYC', 
      icon: Clock,
      description: 'Applications awaiting review',
      color: 'bg-yellow-500',
      count: 89
    },
    { 
      id: 'user-reviews', 
      label: 'User Reviews', 
      icon: Star,
      description: 'Monitor user feedback and ratings',
      color: 'bg-purple-500',
      count: 3456
    },
    { 
      id: 'exchange-rates', 
      label: 'Exchange Rates', 
      icon: TrendingUp,
      description: 'Manage buy/sell rates and margins',
      color: 'bg-green-500',
      count: 12
    },
    { 
      id: 'system-reporter', 
      label: 'System Reporter', 
      icon: FileText,
      description: 'Analytics, reports and system monitoring',
      color: 'bg-gray-500',
      count: 156
    },
  ];

  // Mock data for User Reviews
  const reviewsData = [
    {
      id: 'REV001',
      user: {
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        avatar: 'SJ',
        verified: true,
        tier: 'Gold'
      },
      rating: 5,
      title: 'Excellent service and fast transactions',
      content: 'I have been using usdt.africa for over 6 months now and I must say the service is exceptional. Transactions are processed quickly and the rates are very competitive. Customer support is also very responsive.',
      category: 'Transaction',
      status: 'published',
      helpful: 23,
      notHelpful: 2,
      reported: false,
      response: {
        admin: 'Admin User',
        content: 'Thank you for your positive feedback! We appreciate your trust in our platform.',
        date: '2024-01-14T10:30:00Z'
      },
      submittedAt: '2024-01-13T15:45:00Z',
      transactionId: 'TXN123456789',
      sentiment: 'positive'
    },
    {
      id: 'REV002',
      user: {
        name: 'Michael Chen',
        email: 'm.chen@email.com',
        avatar: 'MC',
        verified: true,
        tier: 'Silver'
      },
      rating: 4,
      title: 'Good platform but could improve verification process',
      content: 'Overall good experience but the KYC verification took longer than expected. Once approved, everything works smoothly. Rates are fair and transactions are secure.',
      category: 'KYC',
      status: 'published',
      helpful: 15,
      notHelpful: 3,
      reported: false,
      response: null,
      submittedAt: '2024-01-12T09:20:00Z',
      transactionId: 'TXN123456790',
      sentiment: 'neutral'
    },
    {
      id: 'REV003',
      user: {
        name: 'Aisha Okafor',
        email: 'aisha.o@email.com',
        avatar: 'AO',
        verified: false,
        tier: 'Bronze'
      },
      rating: 1,
      title: 'Very poor customer service experience',
      content: 'Had issues with my transaction and customer service was unhelpful. Took days to get a response and the issue is still not resolved. Very disappointed.',
      category: 'Support',
      status: 'pending',
      helpful: 2,
      notHelpful: 8,
      reported: true,
      response: null,
      submittedAt: '2024-01-11T14:30:00Z',
      transactionId: 'TXN123456791',
      sentiment: 'negative'
    },
    {
      id: 'REV004',
      user: {
        name: 'David Wilson',
        email: 'd.wilson@email.com',
        avatar: 'DW',
        verified: true,
        tier: 'Gold'
      },
      rating: 5,
      title: 'Best USDT exchange platform in Africa',
      content: 'Outstanding platform! Fast, secure, and reliable. The mobile app is user-friendly and the rates are always competitive. Highly recommended to anyone looking for USDT exchange services.',
      category: 'Platform',
      status: 'published',
      helpful: 45,
      notHelpful: 1,
      reported: false,
      response: {
        admin: 'Admin User',
        content: 'We are thrilled to hear about your positive experience! Thank you for choosing us.',
        date: '2024-01-10T16:15:00Z'
      },
      submittedAt: '2024-01-09T11:10:00Z',
      transactionId: 'TXN123456792',
      sentiment: 'positive'
    },
    {
      id: 'REV005',
      user: {
        name: 'Grace Mwangi',
        email: 'grace.m@email.com',
        avatar: 'GM',
        verified: true,
        tier: 'Silver'
      },
      rating: 3,
      title: 'Average experience, room for improvement',
      content: 'Platform works but there are some bugs in the mobile app. Sometimes transactions get stuck and you have to contact support. Rates are okay but not the best.',
      category: 'Technical',
      status: 'published',
      helpful: 8,
      notHelpful: 5,
      reported: false,
      response: {
        admin: 'Admin User',
        content: 'Thank you for your feedback. We are working on improving the mobile app experience.',
        date: '2024-01-08T13:45:00Z'
      },
      submittedAt: '2024-01-07T16:20:00Z',
      transactionId: 'TXN123456793',
      sentiment: 'neutral'
    }
  ];

  // Mock data for KYC Verification
  const kycData = [
    {
      id: 'KYC001',
      user: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+234 801 234 5678',
        avatar: 'JD'
      },
      documents: {
        idCard: 'uploaded',
        passport: 'uploaded',
        utilityBill: 'uploaded',
        bankStatement: 'pending'
      },
      status: 'pending',
      priority: 'high',
      submittedAt: '2024-01-15T10:30:00Z',
      reviewedBy: null,
      reviewNotes: '',
      verificationLevel: 'Individual',
      riskScore: 75,
      country: 'Nigeria',
      address: '123 Victoria Island, Lagos'
    },
    {
      id: 'KYC002',
      user: {
        name: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+234 802 345 6789',
        avatar: 'JS'
      },
      documents: {
        idCard: 'uploaded',
        passport: 'uploaded',
        utilityBill: 'uploaded',
        bankStatement: 'uploaded'
      },
      status: 'approved',
      priority: 'medium',
      submittedAt: '2024-01-14T14:20:00Z',
      reviewedBy: 'Admin User',
      reviewNotes: 'All documents verified successfully',
      verificationLevel: 'Business',
      riskScore: 25,
      country: 'Nigeria',
      address: '456 Ikoyi, Lagos'
    },
    {
      id: 'KYC003',
      user: {
        name: 'Michael Johnson',
        email: 'michael.j@email.com',
        phone: '+234 803 456 7890',
        avatar: 'MJ'
      },
      documents: {
        idCard: 'uploaded',
        passport: 'rejected',
        utilityBill: 'uploaded',
        bankStatement: 'uploaded'
      },
      status: 'rejected',
      priority: 'low',
      submittedAt: '2024-01-13T09:15:00Z',
      reviewedBy: 'Admin User',
      reviewNotes: 'Passport image quality insufficient',
      verificationLevel: 'Individual',
      riskScore: 90,
      country: 'Nigeria',
      address: '789 Lekki, Lagos'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'kyc-verification':
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">KYC Verification</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Review and verify user identity documents with advanced verification tools
                </p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center gap-2">
                  <Download size={16} />
                  Export
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                  <Settings size={16} />
                  Settings
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Total Submissions</p>
                    <p className="text-3xl font-bold text-blue-900 dark:text-blue-300 mt-2">1,247</p>
                    <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">+12% from last month</p>
                  </div>
                  <FileCheck className="text-blue-600 dark:text-blue-400" size={32} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">Approved</p>
                    <p className="text-3xl font-bold text-green-900 dark:text-green-300 mt-2">987</p>
                    <p className="text-xs text-green-600 dark:text-green-500 mt-1">79.2% approval rate</p>
                  </div>
                  <CheckCircle className="text-green-600 dark:text-green-400" size={32} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg p-6 border border-red-200 dark:border-red-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700 dark:text-red-400">Rejected</p>
                    <p className="text-3xl font-bold text-red-900 dark:text-red-300 mt-2">123</p>
                    <p className="text-xs text-red-600 dark:text-red-500 mt-1">9.9% rejection rate</p>
                  </div>
                  <XCircle className="text-red-600 dark:text-red-400" size={32} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-6 border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-yellow-700 dark:text-yellow-400">Pending Review</p>
                    <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-300 mt-2">137</p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-500 mt-1">Avg 2.3 days</p>
                  </div>
                  <Clock className="text-yellow-600 dark:text-yellow-400" size={32} />
                </div>
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="under_review">Under Review</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Priority</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Verification Level</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Levels</option>
                    <option value="individual">Individual</option>
                    <option value="business">Business</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Risk Score</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Scores</option>
                    <option value="low">Low (0-30)</option>
                    <option value="medium">Medium (31-70)</option>
                    <option value="high">High (71-100)</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center justify-center gap-2">
                    <Filter size={16} />
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>

            {/* KYC Data Table */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Documents</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Risk Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Submitted</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {kycData.map((kyc) => (
                      <tr key={kyc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-medium">
                                {kyc.user.avatar}
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{kyc.user.name}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{kyc.user.email}</div>
                              <div className="text-xs text-gray-400 dark:text-gray-500">{kyc.user.phone}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex space-x-2">
                            {Object.entries(kyc.documents).map(([doc, status]) => (
                              <span
                                key={doc}
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  status === 'uploaded'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                    : status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                    : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                }`}
                              >
                                {doc.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              kyc.status === 'approved'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                : kyc.status === 'rejected'
                                ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                            }`}
                          >
                            {kyc.status.charAt(0).toUpperCase() + kyc.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              kyc.priority === 'high'
                                ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                : kyc.priority === 'medium'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                            }`}
                          >
                            {kyc.priority.charAt(0).toUpperCase() + kyc.priority.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                              <div
                                className={`h-2 rounded-full ${
                                  kyc.riskScore <= 30
                                    ? 'bg-green-500'
                                    : kyc.riskScore <= 70
                                    ? 'bg-yellow-500'
                                    : 'bg-red-500'
                                }`}
                                style={{ width: `${kyc.riskScore}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-900 dark:text-gray-100">{kyc.riskScore}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {new Date(kyc.submittedAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-brand-600 hover:text-brand-900 dark:text-brand-400 dark:hover:text-brand-300">
                              <Eye size={16} />
                            </button>
                            <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                              <CheckCircle size={16} />
                            </button>
                            <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                              <XCircle size={16} />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">
                              <MoreVertical size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                Showing 1 to 3 of 1,247 results
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Previous
                </button>
                <button className="px-3 py-2 bg-brand-600 text-white rounded-lg">1</button>
                <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">2</button>
                <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">3</button>
                <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Next
                </button>
              </div>
            </div>
          </div>
        );
      case 'pending-kyc':
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Pending KYC Applications</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Review and process pending KYC applications requiring immediate attention
                </p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center gap-2">
                  <Clock size={16} />
                  Process All
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                  <Download size={16} />
                  Export
                </button>
              </div>
            </div>

            {/* Priority Alert */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-6 border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                    <Clock className="text-yellow-600 dark:text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-yellow-900 dark:text-yellow-300">89 Pending Applications</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-500">
                      12 high priority, 45 medium priority, 32 low priority
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-300">2.3 days</div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-500">Average processing time</div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg p-4 border border-red-200 dark:border-red-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700 dark:text-red-400">High Priority</p>
                    <p className="text-2xl font-bold text-red-900 dark:text-red-300">12</p>
                    <p className="text-xs text-red-600 dark:text-red-500">Overdue: 3</p>
                  </div>
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">!</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-yellow-700 dark:text-yellow-400">Medium Priority</p>
                    <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-300">45</p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-500">Due today: 8</p>
                  </div>
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">!</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">Low Priority</p>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-300">32</p>
                    <p className="text-xs text-green-600 dark:text-green-500">Due this week: 15</p>
                  </div>
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Processing Rate</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">85%</p>
                    <p className="text-xs text-blue-600 dark:text-blue-500">This month</p>
                  </div>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Priority</option>
                    <option value="high">High Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="low">Low Priority</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Verification Level</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Levels</option>
                    <option value="individual">Individual</option>
                    <option value="business">Business</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Days Pending</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Time</option>
                    <option value="1">1 day</option>
                    <option value="3">3 days</option>
                    <option value="7">1 week</option>
                    <option value="30">1 month</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Risk Score</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Scores</option>
                    <option value="low">Low (0-30)</option>
                    <option value="medium">Medium (31-70)</option>
                    <option value="high">High (71-100)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Country</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Countries</option>
                    <option value="nigeria">Nigeria</option>
                    <option value="ghana">Ghana</option>
                    <option value="kenya">Kenya</option>
                    <option value="south_africa">South Africa</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center justify-center gap-2">
                    <Filter size={16} />
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Pending KYC Table */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Days Pending</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Risk Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Documents</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Submitted</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {kycData.filter(kyc => kyc.status === 'pending').map((kyc) => {
                      const daysPending = Math.floor((Date.now() - new Date(kyc.submittedAt).getTime()) / (1000 * 60 * 60 * 24));
                      return (
                        <tr key={kyc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-medium">
                                  {kyc.user.avatar}
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{kyc.user.name}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">{kyc.user.email}</div>
                                <div className="text-xs text-gray-400 dark:text-gray-500">{kyc.country}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                kyc.priority === 'high'
                                  ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                  : kyc.priority === 'medium'
                                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                  : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                              }`}
                            >
                              {kyc.priority.charAt(0).toUpperCase() + kyc.priority.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <span className={`text-sm font-medium ${
                                daysPending > 7 ? 'text-red-600 dark:text-red-400' : 
                                daysPending > 3 ? 'text-yellow-600 dark:text-yellow-400' : 
                                'text-green-600 dark:text-green-400'
                              }`}>
                                {daysPending} days
                              </span>
                              {daysPending > 7 && (
                                <span className="ml-2 text-red-500">
                                  <Clock size={14} />
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    kyc.riskScore <= 30
                                      ? 'bg-green-500'
                                      : kyc.riskScore <= 70
                                      ? 'bg-yellow-500'
                                      : 'bg-red-500'
                                  }`}
                                  style={{ width: `${kyc.riskScore}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-900 dark:text-gray-100">{kyc.riskScore}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex space-x-1">
                              {Object.entries(kyc.documents).map(([doc, status]) => (
                                <span
                                  key={doc}
                                  className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium ${
                                    status === 'uploaded'
                                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                      : status === 'pending'
                                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                      : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                  }`}
                                >
                                  {doc.charAt(0).toUpperCase()}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {new Date(kyc.submittedAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button className="text-brand-600 hover:text-brand-900 dark:text-brand-400 dark:hover:text-brand-300" title="View Details">
                                <Eye size={16} />
                              </button>
                              <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300" title="Approve">
                                <CheckCircle size={16} />
                              </button>
                              <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300" title="Reject">
                                <XCircle size={16} />
                              </button>
                              <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300" title="More Options">
                                <MoreVertical size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bulk Actions */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <input type="checkbox" className="rounded border-gray-300 text-brand-600 focus:ring-brand-600" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Select all pending applications</span>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                    <CheckCircle size={16} />
                    Approve Selected
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                    <XCircle size={16} />
                    Reject Selected
                  </button>
                  <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                    <Download size={16} />
                    Export Selected
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'user-reviews':
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">User Reviews & Feedback</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Monitor, moderate, and respond to user reviews and feedback across the platform
                </p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2">
                  <MessageSquare size={16} />
                  Respond to All
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                  <Download size={16} />
                  Export
                </button>
              </div>
            </div>

            {/* Overall Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-400">Average Rating</p>
                    <p className="text-3xl font-bold text-purple-900 dark:text-purple-300 mt-2">4.2/5.0</p>
                    <p className="text-xs text-purple-600 dark:text-purple-500 mt-1">+0.3 from last month</p>
                  </div>
                  <Star className="text-purple-600 dark:text-purple-400" size={32} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Total Reviews</p>
                    <p className="text-3xl font-bold text-blue-900 dark:text-blue-300 mt-2">3,456</p>
                    <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">+127 this week</p>
                  </div>
                  <MessageSquare className="text-blue-600 dark:text-blue-400" size={32} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">Response Rate</p>
                    <p className="text-3xl font-bold text-green-900 dark:text-green-300 mt-2">78%</p>
                    <p className="text-xs text-green-600 dark:text-green-500 mt-1">Admin responses</p>
                  </div>
                  <Send className="text-green-600 dark:text-green-400" size={32} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg p-6 border border-red-200 dark:border-red-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700 dark:text-red-400">Reported Reviews</p>
                    <p className="text-3xl font-bold text-red-900 dark:text-red-300 mt-2">23</p>
                    <p className="text-xs text-red-600 dark:text-red-500 mt-1">Need attention</p>
                  </div>
                  <Flag className="text-red-600 dark:text-red-400" size={32} />
                </div>
              </div>
            </div>

            {/* Rating Distribution */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Rating Distribution</h3>
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = rating === 5 ? 1856 : rating === 4 ? 987 : rating === 3 ? 456 : rating === 2 ? 123 : 34;
                  const percentage = (count / 3456) * 100;
                  return (
                    <div key={rating} className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1 w-8">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{rating}</span>
                        <Star className="text-yellow-400" size={16} />
                      </div>
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 w-16 text-right">
                        {count} ({percentage.toFixed(1)}%)
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Status</option>
                    <option value="published">Published</option>
                    <option value="pending">Pending</option>
                    <option value="hidden">Hidden</option>
                    <option value="reported">Reported</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rating</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Ratings</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Categories</option>
                    <option value="transaction">Transaction</option>
                    <option value="kyc">KYC</option>
                    <option value="support">Support</option>
                    <option value="platform">Platform</option>
                    <option value="technical">Technical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sentiment</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Sentiments</option>
                    <option value="positive">Positive</option>
                    <option value="neutral">Neutral</option>
                    <option value="negative">Negative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">User Tier</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:bg-gray-700 dark:text-gray-100">
                    <option value="all">All Tiers</option>
                    <option value="gold">Gold</option>
                    <option value="silver">Silver</option>
                    <option value="bronze">Bronze</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center justify-center gap-2">
                    <Filter size={16} />
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Reviews Table */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User & Review</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rating</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Engagement</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {reviewsData.map((review) => (
                      <tr key={review.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4">
                          <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-medium">
                                {review.user.avatar}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{review.user.name}</p>
                                {review.user.verified && (
                                  <CheckCircle2 className="text-green-500" size={14} />
                                )}
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                  review.user.tier === 'Gold' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                                  review.user.tier === 'Silver' ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400' :
                                  'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                                }`}>
                                  {review.user.tier}
                                </span>
                                {review.reported && (
                                  <Flag className="text-red-500" size={14} />
                                )}
                              </div>
                              <p className="text-sm text-gray-900 dark:text-gray-100 font-medium mt-1">{review.title}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{review.content}</p>
                              {review.response && (
                                <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-xs">
                                  <p className="text-blue-800 dark:text-blue-300 font-medium">Admin Response:</p>
                                  <p className="text-blue-700 dark:text-blue-400">{review.response.content}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300 dark:text-gray-600'
                                }`}
                              />
                            ))}
                            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{review.rating}/5</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                            {review.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              review.status === 'published'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                : review.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                            }`}
                          >
                            {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <ThumbsUp size={14} />
                              <span>{review.helpful}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <ThumbsDown size={14} />
                              <span>{review.notHelpful}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {new Date(review.submittedAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-brand-600 hover:text-brand-900 dark:text-brand-400 dark:hover:text-brand-300" title="View Details">
                              <Eye size={16} />
                            </button>
                            <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300" title="Approve">
                              <CheckCircle size={16} />
                            </button>
                            <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300" title="Hide">
                              <XCircle size={16} />
                            </button>
                            <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300" title="Respond">
                              <Send size={16} />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300" title="More Options">
                              <MoreVertical size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bulk Actions */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <input type="checkbox" className="rounded border-gray-300 text-brand-600 focus:ring-brand-600" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Select all reviews</span>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                    <CheckCircle size={16} />
                    Approve Selected
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                    <XCircle size={16} />
                    Hide Selected
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <Send size={16} />
                    Respond to Selected
                  </button>
                  <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                    <Download size={16} />
                    Export Selected
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'exchange-rates':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Exchange Rates</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Configure and monitor exchange rates for buy and sell transactions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg p-6 border border-orange-200 dark:border-orange-800">
                <p className="text-sm font-medium text-orange-700 dark:text-orange-400">Sell Rate (USDT)</p>
                <p className="text-3xl font-bold text-orange-900 dark:text-orange-300 mt-2">₦1,520</p>
                <p className="text-xs text-orange-600 dark:text-orange-500 mt-1">Per USDT</p>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 rounded-lg p-6 border border-teal-200 dark:border-teal-800">
                <p className="text-sm font-medium text-teal-700 dark:text-teal-400">Buy Rate (USDT)</p>
                <p className="text-3xl font-bold text-teal-900 dark:text-teal-300 mt-2">₦1,500</p>
                <p className="text-xs text-teal-600 dark:text-teal-500 mt-1">Per USDT</p>
              </div>
            </div>
          </div>
        );
      case 'system-reporter':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">System Reporter</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Generate and view system reports, analytics, and performance metrics.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-400">Daily Reports</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-300 mt-2">45</p>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-400">Weekly Reports</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-300 mt-2">12</p>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-400">Monthly Reports</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-300 mt-2">3</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Console</h1>
            <p className="text-brand-100 mt-2">
              Advanced administrative operations and management tools
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold">1,247</div>
              <div className="text-brand-100 text-sm">Total Operations</div>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Shield size={32} />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <motion.div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                isActive
                  ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-brand-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${tab.color} text-white`}>
                  <Icon size={20} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {tab.count.toLocaleString()}
                </div>
              </div>
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {tab.label}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {tab.description}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search across all admin sections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="date">Sort by Date</option>
              <option value="name">Sort by Name</option>
              <option value="status">Sort by Status</option>
              <option value="priority">Sort by Priority</option>
            </select>
            <button className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center gap-2">
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors relative ${
                    isActive
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>

                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600 dark:bg-brand-400"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-6"
        >
          {renderTabContent()}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Admin;

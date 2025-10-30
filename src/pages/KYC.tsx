import React, { useState } from 'react';
import { User, Shield, CheckCircle, XCircle } from 'lucide-react';

const initialBasicUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    status: 'Pending',
    submittedAt: '2025-08-10T09:15:00Z',
    documentType: 'Passport',
    documentNumber: 'A1234567',
  },
];

const initialIndividualUsers = [
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    status: 'Approved',
    submittedAt: '2025-08-08T14:22:00Z',
    documentType: 'National ID',
    documentNumber: 'NID87654321',
  },
];

const initialBusinessUsers = [
  {
    id: 3,
    name: 'Michael Lee',
    email: 'michael@example.com',
    status: 'Rejected',
    submittedAt: '2025-08-05T10:30:00Z',
    documentType: 'Business License',
    documentNumber: 'BL998877',
  },
];

const KYC: React.FC = () => {
  const [activeTab, setActiveTab] = useState('basic');
  const [basicUsers] = useState(initialBasicUsers);
  const [individualUsers] = useState(initialIndividualUsers);
  const [businessUsers] = useState(initialBusinessUsers);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">KYC Management</h1>
        <p className="text-gray-600">Review and manage user KYC submissions</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">KYC Submissions</h3>
          <Shield size={20} className="text-brand-600" />
        </div>
        {/* Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button
            className={`px-6 py-3 text-sm font-medium focus:outline-none ${activeTab === 'basic' ? 'border-b-2 border-brand-600 text-brand-700' : 'text-gray-500'}`}
            onClick={() => setActiveTab('basic')}
          >
            Basic Users
          </button>
          <button
            className={`px-6 py-3 text-sm font-medium focus:outline-none ${activeTab === 'individual' ? 'border-b-2 border-brand-600 text-brand-700' : 'text-gray-500'}`}
            onClick={() => setActiveTab('individual')}
          >
            Individual Users
          </button>
          <button
            className={`px-6 py-3 text-sm font-medium focus:outline-none ${activeTab === 'business' ? 'border-b-2 border-brand-600 text-brand-700' : 'text-gray-500'}`}
            onClick={() => setActiveTab('business')}
          >
            Business Users
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Document Type</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Document Number</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Submitted At</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(activeTab === 'basic' ? basicUsers : activeTab === 'individual' ? individualUsers : businessUsers).map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 flex items-center">
                    <User size={18} className="mr-2 text-gray-400" />
                    {user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.documentType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.documentNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(user.submittedAt).toLocaleDateString()} {new Date(user.submittedAt).toLocaleTimeString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                    {user.status === 'Approved' ? (
                      <span className="flex items-center text-green-600"><CheckCircle size={16} className="mr-1" /> Approved</span>
                    ) : user.status === 'Rejected' ? (
                      <span className="flex items-center text-red-600"><XCircle size={16} className="mr-1" /> Rejected</span>
                    ) : (
                      <span className="flex items-center text-yellow-600"><Shield size={16} className="mr-1" /> Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default KYC;

import React, { useState } from 'react';
import { X, Mail, Phone, Calendar, Flag } from 'lucide-react';

interface ContactMessageModalProps {
  message: any;
  onClose: () => void;
}

const ContactMessageModal: React.FC<ContactMessageModalProps> = ({ message, onClose }) => {
  const [status, setStatus] = useState(message.status);
  const [priority, setPriority] = useState(message.priority);
  const [response, setResponse] = useState('');

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
    // Here you would typically make an API call to update the status
  };

  const handleSendResponse = () => {
    // Handle sending response
    console.log('Sending response:', response);
    onClose();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-brand-100 text-brand-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Contact Message Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* Sender Information */}
          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-medium">
                  {message.name.split(' ').map((n: string) => n.charAt(0)).join('')}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{message.name}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Mail size={14} className="mr-1" />
                    {message.email}
                  </div>
                  {message.phone && (
                    <div className="flex items-center">
                      <Phone size={14} className="mr-1" />
                      {message.phone}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Message Details */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium text-gray-900">{message.subject}</h4>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(status)}`}>
                  {status.replace('-', ' ')}
                </span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(priority)}`}>
                  {priority} priority
                </span>
              </div>
            </div>
            
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <Calendar size={14} className="mr-1" />
              {new Date(message.created_at).toLocaleString()}
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-800 whitespace-pre-wrap">{message.message}</p>
            </div>
          </div>

          {/* Status and Priority Controls */}
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
                >
                  <option value="new">New</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
          </div>

          {/* Response Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Response</label>
            <textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Type your response here..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
            />
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
          <div className="flex space-x-3">
            <button
              onClick={handleSendResponse}
              disabled={!response.trim()}
              className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send Response
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMessageModal;
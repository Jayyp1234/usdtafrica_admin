import React, { useState } from 'react';
import { DollarSign, Edit, TrendingUp, Calendar, History } from 'lucide-react';
import ExchangeRateModal from '../components/ExchangeRateModal';

const ExchangeRates: React.FC = () => {
  const [showRateModal, setShowRateModal] = useState(false);
  const [currentRates, setCurrentRates] = useState({ low: 221, high: 222 });

  // Sample exchange rate history
  const rateHistory = [
    {
      id: 1,
      from_currency: "YUAN",
      to_currency: "NGN",
      rate: 850.5,
      previous_rate: 845.3,
      changed_by: "Admin User",
      created_at: "2024-01-15T10:30:00Z",
    },
    {
      id: 2,
      from_currency: "YUAN",
      to_currency: "NGN",
      rate: 845.3,
      previous_rate: 840.0,
      changed_by: "Admin User",
      created_at: "2024-01-14T14:22:00Z",
    },
    {
      id: 3,
      from_currency: "YUAN",
      to_currency: "NGN",
      rate: 840.0,
      previous_rate: 838.75,
      changed_by: "System",
      created_at: "2024-01-13T09:15:00Z",
    },
    {
      id: 4,
      from_currency: "YUAN",
      to_currency: "NGN",
      rate: 845.3,
      previous_rate: 840.0,
      changed_by: "Admin User",
      created_at: "2024-01-14T14:22:00Z",
    },
    {
      id: 5,
      from_currency: "YUAN",
      to_currency: "NGN",
      rate: 840.0,
      previous_rate: 838.75,
      changed_by: "System",
      created_at: "2024-01-13T09:15:00Z",
    },
  ];

  const handleUpdateRates = (
    newRates: { low: number; high: number },
    reason: string
  ) => {
    setCurrentRates(newRates);
    setShowRateModal(false);
    // Here you would typically make an API call to update the rates
  };

  const getRateChangeColor = (current: number, previous: number) => {
    if (current > previous) return "text-green-600";
    if (current < previous) return "text-red-600";
    return "text-gray-600";
  };

  const getRateChangeIcon = (current: number, previous: number) => {
    if (current > previous) return "↗️";
    if (current < previous) return "↘️";
    return "➡️";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Exchange Rate Management
        </h1>
        <p className="text-gray-600">
          Manage currency exchange rates and view history
        </p>
      </div>

      {/* Current Rate Card - Two Exchange Rates */}
      <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-brand-100 rounded-lg">
              <DollarSign size={32} className="text-brand-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Current Exchange Rates
              </h3>
              <div className="">
                <p className="text-sm text-gray-900">
                  500RMB - 19,999RMB:
                  <span className="ml-2 text-2xl font-bold">
                    ₦{currentRates.low}
                  </span>
                  <span className="ml-2 text-base font-bold text-gray-500">
                    per YUAN
                  </span>
                </p>
                <p className="text-sm text-gray-900">
                  20,000RMB and above:
                  <span className="ml-2 text-2xl font-bold">
                    ₦{currentRates.high}
                  </span>
                  <span className="ml-2 text-base font-bold text-gray-500">
                    per YUAN
                  </span>
                </p>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Last updated: {new Date().toLocaleString()}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowRateModal(true)}
            className="flex items-center px-4 py-2 text-white bg-brand-600 rounded-lg hover:bg-brand-700"
          >
            <Edit size={16} className="mr-2" />
            Update Rates
          </button>
        </div>
      </div>

      {/* Rate Statistics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">24h Change</p>
              <p className="text-2xl font-bold text-green-600">+5.20</p>
              <p className="text-sm text-gray-500">+0.61%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp size={24} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">7-Day High</p>
              <p className="text-2xl font-bold text-gray-900">₦852.75</p>
              <p className="text-sm text-gray-500">Highest this week</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">7-Day Low</p>
              <p className="text-2xl font-bold text-gray-900">₦838.75</p>
              <p className="text-sm text-gray-500">Lowest this week</p>
            </div>
            <div className="p-3 bg-brand-100 rounded-lg">
              <History size={24} className="text-brand-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Rate History */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Exchange Rate History
          </h3>
          <p className="text-sm text-gray-600">
            Track all rate changes and adjustments
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Rate Change
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Previous Rate
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Changed By
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Date & Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rateHistory.slice(0, 5).map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="mr-2 text-2xl">
                        {getRateChangeIcon(record.rate, record.previous_rate)}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          ₦{record.rate.toLocaleString()}
                        </div>
                        <div
                          className={`text-sm ${getRateChangeColor(
                            record.rate,
                            record.previous_rate
                          )}`}
                        >
                          {record.rate > record.previous_rate ? "+" : ""}
                          {(record.rate - record.previous_rate).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ₦{record.previous_rate.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {record.changed_by}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(record.created_at).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(record.created_at).toLocaleTimeString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exchange Rate Modal */}
      {showRateModal && (
        <ExchangeRateModal
          currentRates={currentRates}
          onClose={() => setShowRateModal(false)}
          onSave={handleUpdateRates}
        />
      )}
    </div>
  );
};

export default ExchangeRates;
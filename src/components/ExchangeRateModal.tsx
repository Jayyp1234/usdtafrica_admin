import React, { useState } from 'react';
import { X, DollarSign, AlertTriangle } from 'lucide-react';

interface ExchangeRateModalProps {
  currentRates: {
    low: number; // 500RMB - 19,999RMB
    high: number; // 20,000RMB and above
  };
  onClose: () => void;
  onSave: (rates: { low: number; high: number }, reason: string) => void;
}

const ExchangeRateModal: React.FC<ExchangeRateModalProps> = ({
  currentRates,
  onClose,
  onSave,
}) => {
  const [newLowRate, setNewLowRate] = useState(currentRates.low.toString());
  const [newHighRate, setNewHighRate] = useState(currentRates.high.toString());
  const [reason, setReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const diffLow = parseFloat(newLowRate) - currentRates.low;
  const diffHigh = parseFloat(newHighRate) - currentRates.high;
  const percentLow = (diffLow / currentRates.low) * 100;
  const percentHigh = (diffHigh / currentRates.high) * 100;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert("Please provide a reason for the rate change");
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onSave(
        { low: parseFloat(newLowRate), high: parseFloat(newHighRate) },
        reason
      );
      setIsLoading(false);
    }, 1500);
  };

  const getChangeColor = (diff: number) => {
    if (diff > 0) return "text-green-600";
    if (diff < 0) return "text-red-600";
    return "text-gray-600";
  };

  const getChangeIcon = (diff: number) => {
    if (diff > 0) return "↗️";
    if (diff < 0) return "↘️";
    return "➡️";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <DollarSign className="text-brand-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">
              Update Exchange Rate
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Current Rates Display */}
          <div className="p-4 mb-6 rounded-lg bg-gray-50">
            <div className="text-center">
              <p className="text-sm text-gray-600">Current Rates</p>
              <p className="text-lg font-bold text-gray-900">
                500RMB - 19,999RMB: ₦{currentRates.low.toLocaleString()}{" "}
                <span className="text-sm text-gray-500">per YUAN</span>
              </p>
              <p className="mt-2 text-lg font-bold text-gray-900">
                20,000RMB and above: ₦{currentRates.high.toLocaleString()}{" "}
                <span className="text-sm text-gray-500">per YUAN</span>
              </p>
            </div>
          </div>

          {/* New Rates Input */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              New Rate for 500RMB - 19,999RMB (NGN per YUAN)
            </label>
            <input
              type="number"
              step="0.01"
              value={newLowRate}
              onChange={(e) => setNewLowRate(e.target.value)}
              placeholder="Enter new rate for 500RMB - 19,999RMB"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              New Rate for 20,000RMB and above (NGN per YUAN)
            </label>
            <input
              type="number"
              step="0.01"
              value={newHighRate}
              onChange={(e) => setNewHighRate(e.target.value)}
              placeholder="Enter new rate for 20,000RMB and above"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
              required
            />
          </div>

          {/* Rate Change Preview */}
          {(newLowRate && parseFloat(newLowRate) !== currentRates.low) ||
          (newHighRate && parseFloat(newHighRate) !== currentRates.high) ? (
            <div className="p-3 mb-4 border border-blue-200 rounded-lg bg-blue-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  500RMB - 19,999RMB Change:
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getChangeIcon(diffLow)}</span>
                  <span className={`font-medium ${getChangeColor(diffLow)}`}>
                    {diffLow > 0 ? "+" : ""}₦{Math.abs(diffLow).toFixed(2)}
                  </span>
                  <span className={`text-sm ${getChangeColor(diffLow)}`}>
                    ({percentLow > 0 ? "+" : ""}
                    {percentLow.toFixed(2)}%)
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  20,000RMB+ Change:
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getChangeIcon(diffHigh)}</span>
                  <span className={`font-medium ${getChangeColor(diffHigh)}`}>
                    {diffHigh > 0 ? "+" : ""}₦{Math.abs(diffHigh).toFixed(2)}
                  </span>
                  <span className={`text-sm ${getChangeColor(diffHigh)}`}>
                    ({percentHigh > 0 ? "+" : ""}
                    {percentHigh.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Warning for Large Changes */}
          {(Math.abs(percentLow) > 5 || Math.abs(percentHigh) > 5) && (
            <div className="p-3 mb-4 border border-yellow-200 rounded-lg bg-yellow-50">
              <div className="flex items-start space-x-2">
                <AlertTriangle size={16} className="text-yellow-600 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <p className="font-medium">Large Rate Change Warning</p>
                  <p>
                    One or both changes are greater than 5%. Please ensure this
                    is intentional.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isLoading || !newLowRate || !newHighRate || !reason.trim()
              }
              className="flex-1 px-4 py-2 text-white bg-brand-600 rounded-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Updating..." : "Update Rates"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExchangeRateModal;
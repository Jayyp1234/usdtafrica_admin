import React, { useState } from 'react';
import { Search, Plus, Edit, Globe, ToggleLeft, ToggleRight } from 'lucide-react';
import CountryModal from '../components/CountryModal';

const Countries: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<any>(null);

  // Sample countries data
  const [countries, setCountries] = useState([
    {
      id: 1,
      name: 'Nigeria',
      code: 'NG',
      currency: 'NGN',
      currency_symbol: '₦',
      phone_code: '+234',
      flag: '🇳🇬',
      is_active: true,
      created_at: '2024-01-01T00:00:00Z'
    },
    {
      id: 2,
      name: 'United States',
      code: 'US',
      currency: 'USD',
      currency_symbol: '$',
      phone_code: '+1',
      flag: '🇺🇸',
      is_active: true,
      created_at: '2024-01-01T00:00:00Z'
    },
    {
      id: 3,
      name: 'United Kingdom',
      code: 'GB',
      currency: 'GBP',
      currency_symbol: '£',
      phone_code: '+44',
      flag: '🇬🇧',
      is_active: false,
      created_at: '2024-01-01T00:00:00Z'
    },
    {
      id: 4,
      name: 'Canada',
      code: 'CA',
      currency: 'CAD',
      currency_symbol: 'C$',
      phone_code: '+1',
      flag: '🇨🇦',
      is_active: true,
      created_at: '2024-01-01T00:00:00Z'
    },
  ]);

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.currency.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddCountry = () => {
    setSelectedCountry(null);
    setShowCountryModal(true);
  };

  const handleEditCountry = (country: any) => {
    setSelectedCountry(country);
    setShowCountryModal(true);
  };

  const handleToggleStatus = (countryId: number) => {
    setCountries(countries.map(country =>
      country.id === countryId
        ? { ...country, is_active: !country.is_active }
        : country
    ));
  };

  const handleSaveCountry = (countryData: any) => {
    if (selectedCountry) {
      // Update existing country
      setCountries(countries.map(country =>
        country.id === selectedCountry.id
          ? { ...country, ...countryData }
          : country
      ));
    } else {
      // Add new country
      const newCountry = {
        id: Date.now(),
        ...countryData,
        created_at: new Date().toISOString()
      };
      setCountries([...countries, newCountry]);
    }
    setShowCountryModal(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Countries Management</h1>
        <p className="text-gray-600">Manage supported countries and their settings</p>
      </div>

      {/* Search and Add Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleAddCountry}
            className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700"
          >
            <Plus size={16} className="mr-2" />
            Add Country
          </button>
        </div>
      </div>

      {/* Countries Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Country</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Currency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Added</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCountries.map((country) => (
                <tr key={country.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{country.flag}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{country.name}</div>
                        <div className="text-sm text-gray-500">{country.code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{country.currency}</div>
                    <div className="text-sm text-gray-500">{country.currency_symbol}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{country.phone_code}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleToggleStatus(country.id)}
                      className="flex items-center"
                    >
                      {country.is_active ? (
                        <ToggleRight size={24} className="text-green-500" />
                      ) : (
                        <ToggleLeft size={24} className="text-gray-300" />
                      )}
                      <span className={`ml-2 text-sm ${country.is_active ? 'text-green-600' : 'text-gray-500'}`}>
                        {country.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(country.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEditCountry(country)}
                      className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50"
                    >
                      <Edit size={14} className="mr-1" />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Country Modal */}
      {showCountryModal && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setShowCountryModal(false)}
          onSave={handleSaveCountry}
        />
      )}
    </div>
  );
};

export default Countries;
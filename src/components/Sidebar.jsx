import { Search, Filter, X, MapPin, Users, UserCheck, Calendar } from 'lucide-react';
import { useState } from 'react';

const Sidebar = ({ 
  institutions, 
  selectedInstitution, 
  onSelectInstitution, 
  onFilterChange,
  filters,
  onClose 
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const institutionTypes = ['all', 'University', 'College', 'High School', 'Primary School'];
  const educationLevels = ['all', 'Higher Education', 'Higher Secondary', 'Secondary', 'Primary'];
  const districts = ['all', ...new Set(institutions.map(i => i.district))].sort();

  const handleSearchChange = (e) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const handleTypeChange = (e) => {
    onFilterChange({ ...filters, type: e.target.value });
  };

  const handleLevelChange = (e) => {
    onFilterChange({ ...filters, level: e.target.value });
  };

  const handleDistrictChange = (e) => {
    onFilterChange({ ...filters, district: e.target.value });
  };

  const clearFilters = () => {
    onFilterChange({ search: '', type: 'all', level: 'all', district: 'all' });
  };

  const filteredInstitutions = institutions.filter(inst => {
    if (filters.type !== 'all' && inst.type !== filters.type) return false;
    if (filters.level !== 'all' && inst.level !== filters.level) return false;
    if (filters.district !== 'all' && inst.district !== filters.district) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return inst.name.toLowerCase().includes(searchLower) || 
             inst.district.toLowerCase().includes(searchLower);
    }
    return true;
  });

  const hasActiveFilters = filters.type !== 'all' || filters.level !== 'all' || 
                          filters.district !== 'all' || filters.search !== '';

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Educational Institutions</h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search institutions or districts..."
            value={filters.search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        {/* Filter Toggle */}
        <div className="mt-3 flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 font-medium"
          >
            <Filter className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                Active
              </span>
            )}
          </button>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-4 space-y-3 p-4 bg-gray-50 rounded-lg animate-fadeIn">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Institution Type
              </label>
              <select
                value={filters.type}
                onChange={handleTypeChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {institutionTypes.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Education Level
              </label>
              <select
                value={filters.level}
                onChange={handleLevelChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {educationLevels.map(level => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Levels' : level}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                District
              </label>
              <select
                value={filters.district}
                onChange={handleDistrictChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {districts.map(district => (
                  <option key={district} value={district}>
                    {district === 'all' ? 'All Districts' : district}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Institution List */}
      <div className="flex-1 overflow-y-auto">
        {filteredInstitutions.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600 font-medium">No institutions found</p>
            <p className="text-sm text-gray-500 mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {filteredInstitutions.map((institution) => (
              <button
                key={institution.id}
                onClick={() => onSelectInstitution(institution)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all card-hover ${
                  selectedInstitution?.id === institution.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm text-gray-900 leading-tight">
                    {institution.name}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                    institution.type === 'University' ? 'bg-blue-100 text-blue-700' :
                    institution.type === 'College' ? 'bg-purple-100 text-purple-700' :
                    institution.type === 'High School' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {institution.type}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <MapPin className="w-3 h-3" />
                    <span>{institution.district}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Users className="w-3 h-3" />
                    <span>{institution.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <UserCheck className="w-3 h-3" />
                    <span>{institution.faculty} faculty members</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span>Est. {institution.established}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

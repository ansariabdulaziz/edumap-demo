import { X, MapPin, Users, UserCheck, Calendar, Phone, Mail, Building } from 'lucide-react';

const InstitutionDetails = ({ institution, onClose }) => {
  if (!institution) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[2000] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Building className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{institution.name}</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {institution.type}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {institution.level}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {/* Description */}
          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed">{institution.description}</p>
          </div>

          {/* Key Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {institution.students.toLocaleString()}
              </div>
              <div className="text-xs text-gray-600 mt-1">Students</div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <UserCheck className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {institution.faculty}
              </div>
              <div className="text-xs text-gray-600 mt-1">Faculty</div>
            </div>

            <div className="bg-green-50 rounded-lg p-4 text-center">
              <Calendar className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {institution.established}
              </div>
              <div className="text-xs text-gray-600 mt-1">Established</div>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <MapPin className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <div className="text-lg font-bold text-gray-900">
                {institution.district}
              </div>
              <div className="text-xs text-gray-600 mt-1">District</div>
            </div>
          </div>

          {/* Facilities */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Building className="w-5 h-5 text-blue-600" />
              Facilities
            </h3>
            <div className="flex flex-wrap gap-2">
              {institution.facilities.map((facility, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                >
                  {facility}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Phone className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Phone</div>
                  <div className="font-medium text-gray-900">{institution.contact.phone}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mail className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Email</div>
                  <div className="font-medium text-gray-900">{institution.contact.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Coordinates</div>
                  <div className="font-medium text-gray-900">
                    {institution.coordinates[0].toFixed(4)}, {institution.coordinates[1].toFixed(4)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Student-Faculty Ratio */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Student-Faculty Ratio</span>
              <span className="text-lg font-bold text-blue-600">
                {Math.round(institution.students / institution.faculty)}:1
              </span>
            </div>
            <div className="mt-2 h-2 bg-blue-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ 
                  width: `${Math.min((institution.students / institution.faculty / 30) * 100, 100)}%` 
                }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstitutionDetails;

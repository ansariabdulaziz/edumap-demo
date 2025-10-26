import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { School, GraduationCap, Building2, BookOpen } from 'lucide-react';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons for different institution types
const createCustomIcon = (type) => {
  const colors = {
    'University': '#2563eb',
    'College': '#7c3aed',
    'High School': '#059669',
    'Primary School': '#dc2626',
  };
  
  const color = colors[type] || '#6b7280';
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="transform: rotate(45deg); color: white; font-size: 14px; font-weight: bold;">
          ${type.charAt(0)}
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

// Component to fly to selected institution
function FlyToLocation({ coordinates }) {
  const map = useMap();
  
  useEffect(() => {
    if (coordinates) {
      map.flyTo(coordinates, 13, {
        duration: 1.5,
      });
    }
  }, [coordinates, map]);
  
  return null;
}

const MapView = ({ institutions, selectedInstitution, onMarkerClick, filters }) => {
  const [filteredInstitutions, setFilteredInstitutions] = useState(institutions);
  const center = [26.5, 68.5]; // Center of Sindh, Pakistan
  const zoom = 7;

  useEffect(() => {
    let filtered = institutions;

    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(inst => inst.type === filters.type);
    }

    if (filters.level && filters.level !== 'all') {
      filtered = filtered.filter(inst => inst.level === filters.level);
    }

    if (filters.district && filters.district !== 'all') {
      filtered = filtered.filter(inst => inst.district === filters.district);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(inst => 
        inst.name.toLowerCase().includes(searchLower) ||
        inst.district.toLowerCase().includes(searchLower)
      );
    }

    setFilteredInstitutions(filtered);
  }, [filters, institutions]);

  const getIconForType = (type) => {
    switch (type) {
      case 'University':
        return <GraduationCap className="w-4 h-4" />;
      case 'College':
        return <Building2 className="w-4 h-4" />;
      case 'High School':
        return <School className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {selectedInstitution && (
          <FlyToLocation coordinates={selectedInstitution.coordinates} />
        )}

        {filteredInstitutions.map((institution) => (
          <Marker
            key={institution.id}
            position={institution.coordinates}
            icon={createCustomIcon(institution.type)}
            eventHandlers={{
              click: () => onMarkerClick(institution),
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[250px]">
                <div className="flex items-start gap-2 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    {getIconForType(institution.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">
                      {institution.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">{institution.type}</p>
                  </div>
                </div>
                
                <div className="space-y-1 text-xs text-gray-700">
                  <p><span className="font-semibold">District:</span> {institution.district}</p>
                  <p><span className="font-semibold">Students:</span> {institution.students.toLocaleString()}</p>
                  <p><span className="font-semibold">Faculty:</span> {institution.faculty}</p>
                  <p><span className="font-semibold">Established:</span> {institution.established}</p>
                </div>
                
                <button
                  onClick={() => onMarkerClick(institution)}
                  className="mt-3 w-full bg-blue-600 text-white px-3 py-1.5 rounded text-xs font-medium hover:bg-blue-700 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-6 right-6 bg-white rounded-lg shadow-lg p-4 z-[1000]">
        <h4 className="font-bold text-sm mb-3 text-gray-900">Institution Types</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>
            <span className="text-xs text-gray-700">University</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-600"></div>
            <span className="text-xs text-gray-700">College</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-600"></div>
            <span className="text-xs text-gray-700">High School</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-600"></div>
            <span className="text-xs text-gray-700">Primary School</span>
          </div>
        </div>
      </div>

      {/* Results counter */}
      <div className="absolute top-6 right-6 bg-white rounded-lg shadow-lg px-4 py-2 z-[1000]">
        <p className="text-sm font-medium text-gray-900">
          Showing <span className="text-blue-600 font-bold">{filteredInstitutions.length}</span> institutions
        </p>
      </div>
    </div>
  );
};

export default MapView;

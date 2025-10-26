import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MapView from './components/MapView';
import InstitutionDetails from './components/InstitutionDetails';
import Dashboard from './components/Dashboard';
import { educationalInstitutions } from './data/institutions';

function App() {
  const [selectedInstitution, setSelectedInstitution] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    level: 'all',
    district: 'all',
  });

  const handleSelectInstitution = (institution) => {
    setSelectedInstitution(institution);
    setShowDetails(true);
  };

  const handleMarkerClick = (institution) => {
    setSelectedInstitution(institution);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
  };

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleShowDashboard = () => {
    setShowDashboard(true);
  };

  const handleCloseDashboard = () => {
    setShowDashboard(false);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
      <Header 
        onToggleSidebar={handleToggleSidebar}
        onShowDashboard={handleShowDashboard}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0 lg:static
            fixed inset-y-0 left-0 z-[1000]
            w-80 lg:w-96
            transition-transform duration-300 ease-in-out
            shadow-xl lg:shadow-none
            mt-[57px] lg:mt-0
          `}
        >
          <Sidebar
            institutions={educationalInstitutions}
            selectedInstitution={selectedInstitution}
            onSelectInstitution={handleSelectInstitution}
            onFilterChange={handleFilterChange}
            filters={filters}
            onClose={handleToggleSidebar}
          />
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-[999] lg:hidden"
            onClick={handleToggleSidebar}
          />
        )}

        {/* Map */}
        <main className="flex-1 relative">
          <MapView
            institutions={educationalInstitutions}
            selectedInstitution={selectedInstitution}
            onMarkerClick={handleMarkerClick}
            filters={filters}
          />
        </main>
      </div>

      {/* Modals */}
      {showDetails && (
        <InstitutionDetails
          institution={selectedInstitution}
          onClose={handleCloseDetails}
        />
      )}

      {showDashboard && (
        <Dashboard onClose={handleCloseDashboard} />
      )}
    </div>
  );
}

export default App;

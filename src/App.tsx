import React, { useState } from 'react';
import { Leaf } from 'lucide-react';
import { CreditCard } from './components/CreditCard';
import { SearchBar } from './components/SearchBar';
import { CreditModal } from './components/CreditModal';
import { StatsCards } from './components/StatsCards';
import { CarbonCredit } from './types';
import { useCredits } from './hooks/useCredits';
import { generateCertificate } from './utils/certificateGenerator';

function App() {
  const {
    credits,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    stats,
  } = useCredits();

  const [selectedCredit, setSelectedCredit] = useState<CarbonCredit | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (credit: CarbonCredit) => {
    setSelectedCredit(credit);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCredit(null);
  };

  const handleDownloadCertificate = (credit: CarbonCredit) => {
    generateCertificate(credit);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-green-100 rounded-full">
              <Leaf className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Carbon Credits Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Manage and verify your carbon credits with transparency and trust. 
            Search, view details, and download official retirement certificates.
          </p>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Search and Filter */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{credits.length}</span> 
            {credits.length === 1 ? ' credit' : ' credits'}
            {searchTerm && (
              <span> matching "<span className="font-medium">{searchTerm}</span>"</span>
            )}
            {statusFilter && (
              <span> with status "<span className="font-medium">{statusFilter}</span>"</span>
            )}
          </p>
        </div>

        {/* Credits Grid */}
        {credits.length === 0 ? (
          <div className="text-center py-16">
            <div className="p-4 bg-gray-100 rounded-full inline-block mb-4">
              <Leaf className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No credits found</h3>
            <p className="text-gray-600">
              Try adjusting your search terms or filters to find the credits you're looking for.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {credits.map((credit) => (
              <CreditCard
                key={credit.unic_id}
                credit={credit}
                onViewDetails={handleViewDetails}
                onDownloadCertificate={handleDownloadCertificate}
              />
            ))}
          </div>
        )}

        {/* Modal */}
        {selectedCredit && (
          <CreditModal
            credit={selectedCredit}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onDownloadCertificate={handleDownloadCertificate}
          />
        )}
      </div>
    </div>
  );
}

export default App;
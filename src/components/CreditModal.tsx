import React from 'react';
import { X, Calendar, FileText, Leaf } from 'lucide-react';
import { CarbonCredit } from '../types';
import { StatusBadge } from './StatusBadge';

interface CreditModalProps {
  credit: CarbonCredit;
  isOpen: boolean;
  onClose: () => void;
  onDownloadCertificate: (credit: CarbonCredit) => void;
}

export const CreditModal: React.FC<CreditModalProps> = ({
  credit,
  isOpen,
  onClose,
  onDownloadCertificate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-xl">
          <h2 className="text-2xl font-bold text-gray-900">Credit Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {credit.project_name}
              </h3>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center">
                  <Leaf className="h-4 w-4 mr-2 text-green-600" />
                  <span className="font-mono text-sm">{credit.unic_id}</span>
                </div>
              </div>
            </div>
            <StatusBadge status={credit.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Calendar className="h-5 w-5 text-gray-600 mr-2" />
                <span className="font-medium text-gray-900">Vintage Year</span>
              </div>
              <p className="text-2xl font-bold text-green-600">{credit.vintage}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <FileText className="h-5 w-5 text-gray-600 mr-2" />
                <span className="font-medium text-gray-900">Status</span>
              </div>
              <StatusBadge status={credit.status} />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">About This Credit</h4>
            <p className="text-blue-800 text-sm">
              This carbon credit represents verified emission reductions from the {credit.project_name} 
              for the vintage year {credit.vintage}. The credit is currently {credit.status.toLowerCase()} 
              and can be tracked using the UNIC ID: {credit.unic_id}.
            </p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Close
            </button>
            <button
              onClick={() => onDownloadCertificate(credit)}
              className="flex-1 flex items-center justify-center px-4 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors font-medium shadow-sm hover:shadow-md"
            >
              <FileText className="h-4 w-4 mr-2" />
              Download Certificate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
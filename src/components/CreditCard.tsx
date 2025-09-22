import React from 'react';
import { Calendar, FileText, Eye } from 'lucide-react';
import { CarbonCredit } from '../types';
import { StatusBadge } from './StatusBadge';

interface CreditCardProps {
  credit: CarbonCredit;
  onViewDetails: (credit: CarbonCredit) => void;
  onDownloadCertificate: (credit: CarbonCredit) => void;
}

export const CreditCard: React.FC<CreditCardProps> = ({
  credit,
  onViewDetails,
  onDownloadCertificate,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:border-green-200 group">
      <div className="flex flex-col space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-green-700 transition-colors">
              {credit.project_name}
            </h3>
            <p className="text-sm text-gray-600 font-mono mt-1">{credit.unic_id}</p>
          </div>
          <StatusBadge status={credit.status} />
        </div>

        <div className="flex items-center text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          <span className="text-sm">Vintage {credit.vintage}</span>
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={() => onViewDetails(credit)}
            className="flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 hover:text-gray-900 transition-all duration-200"
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </button>
          
          <button
            onClick={() => onDownloadCertificate(credit)}
            className="flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <FileText className="h-4 w-4 mr-2" />
            Download Certificate
          </button>
        </div>
      </div>
    </div>
  );
};
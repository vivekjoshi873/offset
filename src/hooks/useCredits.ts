import { useState, useMemo } from 'react';
import { CarbonCredit } from '../types';
import creditsData from '../data/credits.json';

export const useCredits = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const credits: CarbonCredit[] = creditsData as CarbonCredit[];

  const filteredCredits = useMemo(() => {
    return credits.filter((credit) => {
      const matchesSearch = 
        credit.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        credit.vintage.toString().includes(searchTerm);
      
      const matchesStatus = !statusFilter || credit.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [credits, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const active = credits.filter(c => c.status === 'Active').length;
    const retired = credits.filter(c => c.status === 'Retired').length;
    return { active, retired, total: credits.length };
  }, [credits]);

  return {
    credits: filteredCredits,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    stats,
  };
};
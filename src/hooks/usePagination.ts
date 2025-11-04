import { useState } from 'react';
import type { User } from '../types';

const usePagination = (filteredUsers: User[], elementsPerPage: number) => {
  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * elementsPerPage;
  const endIndex = startIndex + elementsPerPage;
  const pageElements = filteredUsers.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredUsers.length / elementsPerPage);

  return {
    currentPage,
    setCurrentPage,
    pageElements,
    totalPages,
    startIndex,
    endIndex
  };
};

export default usePagination;
import { useState, useEffect } from 'react';
import type { User } from '../types';

const useSearch = (users: User[]) => {
  const [search, setSearch] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>(users);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setFilteredUsers(users);
  }, [users]);

  const handleSearch = () => {
    setIsSearching(true);
    
    setTimeout(() => {
      const result = users.filter(user =>
        user.first_name.toLowerCase().includes(search.toLowerCase().trim()) ||
        user.last_name.toLowerCase().includes(search.toLowerCase().trim()) ||
        user.email.toLowerCase().includes(search.toLowerCase().trim())
      );
      setFilteredUsers(result);
      setIsSearching(false);
    }, 300);
  };

  return { 
    search, 
    setSearch, 
    filteredUsers, 
    handleSearch,
    isSearching 
  };
};

export default useSearch;
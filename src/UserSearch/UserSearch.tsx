import './UsersSearch.css';
import useSearch from '../hooks/useSearch';
import usePagination from '../hooks/usePagination';
import type { UserSearchProps } from '../types';

const UserSearch = ({ users }: UserSearchProps) => {
  const { search, setSearch, filteredUsers, handleSearch } = useSearch(users);
  const { currentPage, setCurrentPage, pageElements, totalPages } = 
    usePagination(filteredUsers, 5);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='container'>
      <div className='search-block'>
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Введите текст"
          className='input-search'
        />
        <button className='hover-gradient' onClick={handleSearch}>Найти</button> 
      </div>
      
      <div className='users-block'>
        {pageElements.length === 0 && filteredUsers.length === 0 && search.trim() !== '' && (
          <div>Ничего не найдено</div>
        )}
        {filteredUsers.length === 0 && <div>Нет пользователей</div>}
        
        {pageElements.map((user, index) => (
          <div className="user-item" key={`${user.id}-${user.email}-${index}`}>
            <img 
              className='user-image' 
              src={user.avatar} 
              alt={`${user.first_name} ${user.last_name}`} 
            />
            <div>
              <h3>{user.first_name} {user.last_name}</h3>
              <div>{user.email}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className='pagination' role="navigation" aria-label="Пагинация">
        <button 
          aria-label="Перейти на первую страницу" 
          className='total-button' 
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
        >{'<<'}</button>
        
        {[...Array(totalPages)].map((_, i) => (
          <button 
            aria-current={currentPage === i + 1 ? "page" : undefined}
            className='hover-gradient'  
            key={`page-${i + 1}`} 
            onClick={() => setCurrentPage(i + 1)}
          >{i + 1}</button>
        ))}
        
        <button 
          className='total-button' 
          aria-label="Перейти на последнюю страницу"
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
        >{'>>'}</button>
      </div>
    </div>
  );
};

export default UserSearch;
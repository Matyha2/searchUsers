import { useEffect, useState } from "react";
import UserSearch from "../UserSearch/UserSearch";
import type { User } from "../types";

const App = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true); 

 useEffect(() => {
  setLoading(true);
  setTimeout(() => {
    fetch("https://reqres.in/api/users?per_page=12", {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    })
      .then(response => response.json())
      .then(data => {
        const usersApi: User[] = data.data;
        const partUsers = usersApi.map(user => ({
          id: user.id,
          avatar: user.avatar,
          email: user.email,
          last_name: user.last_name,
          first_name: user.first_name
        }));
        //Использовано некорректное дублирование, потому что запрос к бесплатной платформе, сделанно для больших пользователей
        const users = [...partUsers, ...partUsers, ...partUsers, ...partUsers, ...partUsers, ...partUsers];
        setUsers(users);
      })
      .catch(error => setError(String(error))) 
      .finally(() => setLoading(false));
  }, 2000); 
}, []);
  
  if (error) return <div>Ошибка</div>;
  if (loading) return (
    <div className='container'>
      <div className='search-block'>
        <div className="skeleton-input"></div>
        <div className="skeleton-button"></div>
      </div>
      <div className='users-block'>
        {[...Array(5)].map((_, i) => (
          <div className="skeleton-item" key={i}>
            <div className="skeleton-image"></div>
            <div className="skeleton-text">
              <div></div>
              <div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return <UserSearch users={users} />;
};

export default App;
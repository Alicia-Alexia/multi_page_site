import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="text-center p-10 dark:text-white">Carregando dados da API...</div>;

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
        👥 Lista de Usuários (API)
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map(user => (
          <Link 
            key={user.id} 
            to={`/user/${user.id}`}
            className="block p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-gray-100 dark:border-slate-700"
          >
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">{user.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{user.email}</p>
            <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {user.company.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
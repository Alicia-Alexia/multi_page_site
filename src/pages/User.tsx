import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

interface UserDetail {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export default function User() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<UserDetail | null>(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <div className="text-center p-10 dark:text-white">Carregando perfil...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg dark:text-white">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-2xl text-white font-bold">
          {user.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-slate-500 dark:text-slate-400">ID: #{user.id}</p>
        </div>
      </div>

      <div className="space-y-3 border-t border-gray-100 dark:border-gray-700 pt-6">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Telefone:</strong> {user.phone}</p>
        <p><strong>Site:</strong> {user.website}</p>
      </div>

      <Link to="/users" className="mt-8 inline-block text-blue-500 hover:underline">
        ← Voltar para a lista
      </Link>
    </div>
  );
}
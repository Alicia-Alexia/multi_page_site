import { useParams, Link } from 'react-router-dom';

export default function User() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-8 bg-white shadow-md rounded-lg m-4 border-l-4 border-indigo-500">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">👤 Perfil do Usuário</h1>
      <p className="text-lg text-gray-600 mb-6">
        Exibindo dados para o ID: <span className="font-mono bg-gray-200 px-2 py-1 rounded text-indigo-600">{id}</span>
      </p>
      
      <div className="bg-indigo-50 p-4 rounded text-sm text-indigo-800 mb-4">
        Simulação: dados do usuário {id}.
      </div>

      <Link to="/" className="text-indigo-600 hover:underline">Voltar para Home</Link>
    </div>
  );
}
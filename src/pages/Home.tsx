import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="p-8 bg-white shadow-md rounded-lg m-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">🏠 Home Page</h1>
      <p className="text-gray-600 mb-4">Bem-vindo à página inicial do nosso desafio.</p>
      
      <nav className="flex gap-4">
        <Link to="/about" className="text-blue-500 hover:underline">Ir para Sobre</Link>
        <Link to="/contact" className="text-blue-500 hover:underline">Ir para Contato</Link>
      </nav>
    </div>
  );
}
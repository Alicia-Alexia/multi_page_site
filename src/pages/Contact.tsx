import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="p-8 bg-white shadow-md rounded-lg m-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">📞 Contato</h1>
      <p className="text-gray-600 mb-4">Entre em contato conosco através desta página.</p>
      
      <nav className="flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline">Voltar para Home</Link>
        <Link to="/about" className="text-blue-500 hover:underline">Ir para Sobre</Link>
      </nav>
    </div>
  );
}
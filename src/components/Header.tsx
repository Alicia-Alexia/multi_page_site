import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-slate-900 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold text-blue-400">
          MeuSite<span className="text-white">.ts</span>
        </div>
        
        <nav className="space-x-6">
          <Link to="/" className="hover:text-blue-300 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-blue-300 transition-colors">Sobre</Link>
          <Link to="/contact" className="hover:text-blue-300 transition-colors">Contato</Link>
          <Link to="/user/99" className="hover:text-blue-300 transition-colors">Perfil</Link>
        </nav>
      </div>
    </header>
  );
}
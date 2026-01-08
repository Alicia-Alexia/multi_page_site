import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50 border-b border-slate-700">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-400 hover:text-blue-300 transition-colors">
          Portfolio<span className="text-white">.Dev</span>
        </Link>
        
        <div className="flex items-center gap-6">
          {/* Menu de Navegação Restaurado */}
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link to="/" className="hover:text-blue-300 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-blue-300 transition-colors">Sobre</Link>
            <Link to="/contact" className="hover:text-blue-300 transition-colors">Contato</Link>
            <Link to="/users" className="text-blue-300 hover:text-blue-100 transition-colors">Usuários</Link>
          </nav>

          {/* Botão Dark Mode */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-700 transition-colors bg-slate-800 border border-slate-600"
            title={theme === 'light' ? 'Mudar para Escuro' : 'Mudar para Claro'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
}
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Router<span className="font-light text-gray-800 dark:text-gray-100">Lab</span>
        </Link>
        
        <div className="flex items-center gap-6">
            {/* Navegação Principal Limpa */}
            <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600 dark:text-gray-300">
              <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
              <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Sobre</Link>
              <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contato</Link>
            </nav>

            {/* Separador Visual */}
            <div className="hidden md:block w-px h-6 bg-gray-200 dark:bg-slate-700"></div>

            {/* Toggle Theme */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors border border-transparent dark:border-slate-700"
              title="Alternar Tema"
            >
              {theme === 'light' ? '🌑' : '☀️'}
            </button>
        </div>
      </div>
    </header>
  );
}
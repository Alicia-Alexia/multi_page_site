import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12 lg:py-20 text-center space-y-8 animate-fade-in">
      
      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full dark:bg-blue-900 dark:text-blue-200">
        Atividade React Router
      </span>

      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight">
        Navegação <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500">
          Dinâmica & Simples
        </span>
      </h1>

      <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
        Projeto desenvolvido para demonstrar o uso de rotas aninhadas, parâmetros de URL e layouts compartilhados.
      </p>

      <div className="mt-12 w-full max-w-3xl bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center justify-center gap-2">
          🧪 Teste de Rotas Dinâmicas (Item 6)
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/user/10" className="group p-4 rounded-xl bg-gray-50 dark:bg-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors border border-gray-200 dark:border-slate-600">
            <div className="font-bold text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">ID #10</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Ver perfil 10</div>
          </Link>

          <Link to="/user/55" className="group p-4 rounded-xl bg-gray-50 dark:bg-slate-700 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors border border-gray-200 dark:border-slate-600">
            <div className="font-bold text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">ID #55</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Ver perfil 55</div>
          </Link>

          <Link to="/user/999" className="group p-4 rounded-xl bg-gray-50 dark:bg-slate-700 hover:bg-pink-50 dark:hover:bg-pink-900/30 transition-colors border border-gray-200 dark:border-slate-600">
            <div className="font-bold text-pink-600 dark:text-pink-400 group-hover:scale-110 transition-transform">ID #999</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Ver perfil 999</div>
          </Link>
        </div>
        
        <p className="text-sm text-gray-400 mt-4">
          Cada cartão acima leva para a rota <code>/user/:id</code> e renderiza um avatar diferente.
        </p>
      </div>

    </div>
  );
}
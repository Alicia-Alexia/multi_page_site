export default function About() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Sobre o Projeto 📚</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Esta aplicação foi desenvolvida como parte de uma atividade prática para demonstrar 
          o domínio sobre <strong>Single Page Applications (SPA)</strong>.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">🛠️ Tecnologias Utilizadas</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            React.js (Vite)
          </li>
          <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            React Router DOM v6
          </li>
          <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
            Tailwind CSS
          </li>
          <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            TypeScript
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white pl-2 border-l-4 border-blue-500">
          Funcionalidades Implementadas
        </h3>
        <div className="grid gap-4">
          <div className="p-4 bg-blue-50 dark:bg-slate-800/50 rounded-lg text-gray-700 dark:text-gray-200 border border-blue-100 dark:border-slate-700">
            <strong>1. Rotas Dinâmicas:</strong> Visualização de perfis baseada na URL (ex: /user/10).
          </div>
          <div className="p-4 bg-blue-50 dark:bg-slate-800/50 rounded-lg text-gray-700 dark:text-gray-200 border border-blue-100 dark:border-slate-700">
            <strong>2. Layout Compartilhado:</strong> Header e Footer persistentes usando <code>&lt;Outlet /&gt;</code>.
          </div>
          <div className="p-4 bg-blue-50 dark:bg-slate-800/50 rounded-lg text-gray-700 dark:text-gray-200 border border-blue-100 dark:border-slate-700">
            <strong>3. Tratamento de Erros:</strong> Página 404 customizada para rotas inexistentes.
          </div>
        </div>
      </div>

    </div>
  );
}
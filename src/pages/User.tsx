import { useParams, Link } from 'react-router-dom';

export default function User() {
  const { id } = useParams<{ id: string }>();

  // Simulação de dados visuais baseados no ID
  // Usamos o serviço pravatar.cc para gerar avatares baseados no ID
  const avatarUrl = `https://i.pravatar.cc/300?u=${id}`;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden max-w-md w-full border border-gray-100 dark:border-slate-700">
        
        {/* Topo do Card (Capa) */}
        <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        
        {/* Conteúdo do Card */}
        <div className="px-8 pb-8 relative">
          
          {/* Avatar (Sobreposto) */}
          <div className="relative -mt-16 mb-4">
            <img 
              src={avatarUrl} 
              alt="Avatar do Usuário" 
              className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-800 shadow-md object-cover"
            />
            <span className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white dark:border-slate-800" title="Online"></span>
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Usuário Visitante
            </h2>
            <p className="text-blue-600 dark:text-blue-400 font-mono text-sm mb-4">
              ID de Acesso: #{id}
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
              Este é um perfil gerado dinamicamente através de <strong>Parâmetros de URL</strong> do React Router. 
              Ao mudar o número na URL, a foto muda automaticamente.
            </p>

            <div className="flex gap-3">
              <Link 
                to="/" 
                className="flex-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors text-center"
              >
                ← Voltar para Home
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
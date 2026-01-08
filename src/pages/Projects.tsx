import { useEffect, useState } from 'react';
interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
}

export default function Projects() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);

 
  const GITHUB_USERNAME = 'Alicia-Alexia'; 

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`)
      .then(res => res.json())
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-pulse text-blue-600 font-bold">Carregando Repositórios...</div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          💻 Meus Projetos
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Estes projetos vêm diretamente da API do GitHub.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map(repo => (
          <a 
            key={repo.id} 
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-2xl">📂</span>
              <span className="text-xs font-mono bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                {repo.language || 'Code'}
              </span>
            </div>
            
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">
              {repo.name}
            </h2>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 h-12 overflow-hidden line-clamp-2">
              {repo.description || "Sem descrição definida para este projeto."}
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-slate-700">
              <span>⭐ {repo.stargazers_count} stars</span>
              <span className="ml-auto text-blue-600 dark:text-blue-400 font-medium">Ver código →</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
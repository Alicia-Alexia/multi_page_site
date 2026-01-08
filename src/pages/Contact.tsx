import {type FormEvent } from 'react';

export default function Contact() {
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! (Simulação)");
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Fale Conosco</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Tem alguma dúvida sobre a implementação deste projeto? Envie uma mensagem.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 max-w-xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Completo</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white transition-all"
              placeholder="Digite seu nome"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-mail</label>
            <input 
              type="email" 
              className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white transition-all"
              placeholder="Digite seu e-mail"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mensagem</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white transition-all resize-none"
              placeholder="Escreva sua mensagem aqui..."
              required
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-blue-500/30"
          >
            Enviar Simulação
          </button>
        </form>
      </div>

    </div>
  );
}
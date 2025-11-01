import { useState } from 'react';
import { FiX, FiUser, FiCalendar } from 'react-icons/fi';

export default function AddMentoradoModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    nome: '',
    dataInicio: new Date().toISOString().split('T')[0] // Data de hoje
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nome.trim()) {
      onAdd({
        ...formData,
        email: '',
        telefone: '',
        observacoes: ''
      });
      setFormData({ 
        nome: '', 
        dataInicio: new Date().toISOString().split('T')[0] 
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full shadow-2xl animate-scale-in">
        {/* Header com gradiente */}
        <div className="gradient-brand p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Novo Mentorado</h2>
              <p className="text-emerald-100 text-sm">Adicione um novo mentorado à Trilha Ignição</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 text-white"
            >
              <FiX size={24} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiUser size={16} className="text-emerald-600" />
              Nome do Mentorado *
            </label>
            <input
              type="text"
              required
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              className="input text-lg"
              placeholder="Digite o nome"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiCalendar size={16} className="text-emerald-600" />
              Data de Início *
            </label>
            <input
              type="date"
              required
              value={formData.dataInicio}
              onChange={(e) => setFormData({ ...formData, dataInicio: e.target.value })}
              className="input text-lg"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
              Data em que o mentorado inicia a Trilha Ignição
            </p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 btn btn-primary text-base flex items-center justify-center gap-2"
            >
              <FiPlus size={18} />
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


import { useState, useEffect } from 'react';
import { FiX, FiUser, FiCalendar, FiPlus } from 'react-icons/fi';

export default function AddMentoradoModal({ isOpen, onClose, onAdd }) {
  // Função para obter data local no formato YYYY-MM-DD
  const getLocalDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState({
    nome: '',
    dataInicio: getLocalDateString() // Data de hoje
  });

  // Atualiza a data para hoje sempre que o modal abre
  useEffect(() => {
    if (isOpen) {
      setFormData({
        nome: '',
        dataInicio: getLocalDateString()
      });
    }
  }, [isOpen]);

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
        dataInicio: getLocalDateString()
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-scale-in">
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
            <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <FiUser size={16} className="text-emerald-600" />
              Nome do Mentorado *
            </label>
            <input
              type="text"
              required
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              className="input text-lg text-gray-900"
              placeholder="Digite o nome do mentorado"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <FiCalendar size={16} className="text-emerald-600" />
              Data de Início *
            </label>
            <input
              type="date"
              required
              value={formData.dataInicio}
              onChange={(e) => setFormData({ ...formData, dataInicio: e.target.value })}
              className="input text-lg text-gray-900 cursor-pointer"
              style={{ colorScheme: 'light' }}
            />
            <p className="text-xs text-gray-600 mt-1.5">
              Data em que o mentorado inicia a Trilha Ignição (padrão: hoje)
            </p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-900 rounded-xl hover:bg-gray-50 transition-all duration-200 font-semibold"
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


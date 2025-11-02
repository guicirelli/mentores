import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { 
  FiPlus, 
  FiEdit2, 
  FiTrash2, 
  FiBook,
  FiLightbulb,
  FiMessageSquare,
  FiFileText,
  FiTag,
  FiSearch,
  FiTarget,
  FiCheckCircle,
  FiHelpCircle,
  FiX,
  FiSave,
  FiHeart,
  FiStar,
  FiAlignLeft
} from 'react-icons/fi';
import { 
  getConhecimentos, 
  addConhecimento, 
  updateConhecimento, 
  deleteConhecimento 
} from '@/lib/mentor-storage';

const CATEGORIAS = [
  { value: 'dica', label: 'Dica/Técnica', icon: FiLightbulb, color: 'emerald' },
  { value: 'frase', label: 'Frase Pronta', icon: FiMessageSquare, color: 'gray' },
  { value: 'argumento', label: 'Argumento', icon: FiTarget, color: 'emerald' },
  { value: 'material', label: 'Material/Recurso', icon: FiBook, color: 'gray' },
  { value: 'exercicio', label: 'Exercício/Prática', icon: FiCheckCircle, color: 'gray' },
  { value: 'pergunta', label: 'Pergunta Importante', icon: FiHelpCircle, color: 'emerald' },
  { value: 'template', label: 'Template/Modelo', icon: FiFileText, color: 'gray' },
  { value: 'outro', label: 'Outro', icon: FiTag, color: 'gray' }
];

export default function BancoConhecimento() {
  const [conhecimentos, setConhecimentos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [busca, setBusca] = useState('');
  
  const [formData, setFormData] = useState({
    titulo: '',
    conteudo: '',
    categoria: 'dica',
    tags: ''
  });

  useEffect(() => {
    setConhecimentos(getConhecimentos());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editando) {
      updateConhecimento(editando.id, formData);
    } else {
      addConhecimento(formData);
    }
    
    setConhecimentos(getConhecimentos());
    fecharModal();
  };

  const handleEdit = (conhecimento) => {
    setFormData({
      titulo: conhecimento.titulo,
      conteudo: conhecimento.conteudo,
      categoria: conhecimento.categoria,
      tags: conhecimento.tags || ''
    });
    setEditando(conhecimento);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (confirm('Tem certeza que deseja excluir este conhecimento?')) {
      deleteConhecimento(id);
      setConhecimentos(getConhecimentos());
    }
  };

  const fecharModal = () => {
    setIsModalOpen(false);
    setEditando(null);
    setFormData({ titulo: '', conteudo: '', categoria: 'dica', tags: '' });
  };

  const getCategoriaConfig = (categoria) => {
    return CATEGORIAS.find(c => c.value === categoria) || CATEGORIAS[0];
  };

  const conhecimentosFiltrados = conhecimentos.filter(c => {
    const matchCategoria = !filtroCategoria || c.categoria === filtroCategoria;
    const matchBusca = !busca || 
      c.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      c.conteudo.toLowerCase().includes(busca.toLowerCase()) ||
      (c.tags && c.tags.toLowerCase().includes(busca.toLowerCase()));
    
    return matchCategoria && matchBusca;
  });

  return (
    <DashboardLayout title="Banco de Conhecimento">
      {/* Header */}
      <div className="mb-8 animate-slide-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 gradient-text">
          Banco de Conhecimento
        </h1>
        <p className="text-lg text-gray-900 text-gray-700">
          Seu bloco de anotações pessoal: dicas, frases prontas, argumentos e materiais para usar com qualquer mentorado
        </p>
      </div>

      {/* Ações e Filtros */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={20} />
          <input
            type="text"
            placeholder="Buscar por título, conteúdo ou tags..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="input pl-12"
          />
        </div>
        
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className="input lg:w-64"
        >
          <option value="">Todas as Categorias</option>
          {CATEGORIAS.map(cat => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-primary flex items-center gap-2 justify-center whitespace-nowrap"
        >
          <FiPlus size={20} />
          Adicionar Conhecimento
        </button>
      </div>

      {/* Grid de Conhecimentos */}
      {conhecimentosFiltrados.length === 0 ? (
        <div className="card p-12 text-center">
          <FiBook size={48} className="mx-auto text-gray-700 mb-4" />
          <h3 className="text-xl font-semibold mb-2 text-gray-900 text-white">
            {conhecimentos.length === 0 
              ? 'Comece seu Banco de Conhecimento' 
              : 'Nenhum resultado encontrado'
            }
          </h3>
          <p className="text-gray-900 text-gray-700">
            {conhecimentos.length === 0
              ? 'Adicione dicas, frases prontas, argumentos e materiais que você usa nas mentorias.'
              : 'Tente buscar por outros termos ou categorias.'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {conhecimentosFiltrados.map((conhecimento) => {
            const catConfig = getCategoriaConfig(conhecimento.categoria);
            const Icon = catConfig.icon;
            const corClasses = {
              emerald: 'bg-white bg-gray-800/20 border-emerald-200 border-emerald-800',
              gray: 'bg-gray-50 bg-gray-800 border-gray-200 border-gray-700'
            };
            const iconColor = catConfig.color === 'emerald' ? 'text-emerald-600' : 'text-gray-900';

            return (
              <div
                key={conhecimento.id}
                className={`p-5 rounded-xl border-2 ${corClasses[catConfig.color]} animate-fade-in`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon size={18} className={iconColor} />
                      <span className="text-xs font-semibold text-gray-900 text-gray-700">
                        {catConfig.label}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 text-white mb-2">
                      {conhecimento.titulo}
                    </h3>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <button
                      onClick={() => handleEdit(conhecimento)}
                      className="p-2 hover:bg-white/50 hover:bg-black/20 rounded-lg transition-colors"
                      title="Editar"
                    >
                      <FiEdit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(conhecimento.id)}
                      className="p-2 hover:bg-red-100 hover:bg-red-900/30 text-red-600 rounded-lg transition-colors"
                      title="Excluir"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-gray-900 text-gray-300 whitespace-pre-wrap mb-3 line-clamp-6">
                  {conhecimento.conteudo}
                </p>

                {conhecimento.tags && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200 border-gray-700">
                    {conhecimento.tags.split(',').map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-white/50 bg-black/20 rounded-full"
                      >
                        #{tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Transição Narrativa */}
      <div className="mt-10">
        <div className="relative overflow-hidden rounded-xl shadow-lg">
          {/* Gradiente de fundo sutil - transição imperceptível */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-700 via-emerald-700 via-emerald-600 to-emerald-600"></div>
          
          {/* Camada de gradiente diagonal muito suave para profundidade */}
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-700/20 via-transparent to-emerald-600/10"></div>
          
          {/* Efeito de ondas/círculos decorativos muito sutis */}
          <div className="absolute -top-20 -right-20 w-56 h-56 bg-gradient-radial from-emerald-600/15 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-gradient-radial from-emerald-700/15 to-transparent rounded-full blur-2xl"></div>
          
          {/* Bordas com gradiente sutil - Canto superior esquerdo */}
          <div className="absolute top-0 left-0 w-32 h-32">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-emerald-600/10 to-transparent rounded-tl-xl"></div>
          </div>
          
          {/* Bordas com gradiente sutil - Canto inferior direito */}
          <div className="absolute bottom-0 right-0 w-32 h-32">
            <div className="absolute inset-0 bg-gradient-to-tl from-emerald-700/20 via-emerald-700/10 to-transparent rounded-br-xl"></div>
          </div>
          
          {/* Conteúdo */}
          <div className="relative p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Leve esse conteúdo para a jornada</h3>
                <p className="text-sm text-emerald-50">
                  Aplique os conhecimentos registrados agora mesmo nas fases dos seus mentorados e acompanhe como cada insight gera novos avanços.
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-2 md:items-end">
                <Link
                  href="/"
                  className="px-4 py-2 rounded-lg bg-white text-emerald-700 text-sm font-semibold shadow-md hover:bg-emerald-50 transition-colors text-center"
                >
                  Voltar a Recursos
                </Link>
                <p className="text-xs text-white max-w-xs text-center md:text-right">
                  Depois de voltar a Recursos, escolha um mentorado na barra lateral para aplicar o que acabou de registrar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Frase Inspiracional */}
      <div className="mt-12">
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
          <div className="relative p-8 md:p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-full mb-6">
              <FiBook size={32} className="text-emerald-400" />
            </div>
            
            <p className="text-2xl md:text-3xl text-white font-bold leading-relaxed mb-6">
              "Conhecimento registrado vira legado."
            </p>
            
            <p className="text-sm text-emerald-300 font-bold tracking-wider">
              — Guia do Mentor
            </p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white bg-gray-800 rounded-2xl max-w-3xl w-full shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="gradient-brand p-6 rounded-t-2xl sticky top-0">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">
                    {editando ? 'Editar Conhecimento' : 'Novo Conhecimento'}
                  </h2>
                  <p className="text-emerald-100 text-sm">
                    Adicione dicas, frases e materiais para usar nas mentorias
                  </p>
                </div>
                <button
                  onClick={fecharModal}
                  className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 text-white"
                >
                  <FiX size={24} />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-900 text-gray-300 mb-2 flex items-center gap-2">
                  <FiEdit2 size={16} className="text-emerald-600" />
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  className="input"
                  placeholder="Ex: Estrutura de Desenvolvimento de Texto"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 text-gray-300 mb-2 flex items-center gap-2">
                  <FiTag size={16} className="text-emerald-600" />
                  Categoria *
                </label>
                <select
                  value={formData.categoria}
                  onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                  className="input"
                >
                  {CATEGORIAS.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 text-gray-300 mb-2 flex items-center gap-2">
                  <FiAlignLeft size={16} className="text-emerald-600" />
                  Conteúdo *
                </label>
                <textarea
                  required
                  value={formData.conteudo}
                  onChange={(e) => setFormData({ ...formData, conteudo: e.target.value })}
                  className="textarea"
                  rows="12"
                  placeholder="Cole aqui sua dica, frase, argumento ou material...&#10;&#10;Ex: Quando você for desenvolver um tópico em um texto, ele precisa seguir:&#10;1. Início - Apresentação da ideia&#10;2. Meio - Desenvolvimento&#10;3. Final - Conclusão&#10;4. Transição - Conectar com próximo"
                />
                <p className="text-xs text-gray-500 text-gray-700 mt-1">
                  Pode copiar e colar textos longos, formatações serão preservadas
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 text-gray-300 mb-2 flex items-center gap-2">
                  <FiTag size={16} className="text-emerald-600" />
                  Tags (opcional)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="input"
                  placeholder="Ex: escrita, comunicação, texto, redação (separadas por vírgula)"
                />
                <p className="text-xs text-gray-500 text-gray-700 mt-1">
                  Tags ajudam a encontrar seus conhecimentos depois
                </p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200 border-gray-700">
                <button
                  type="button"
                  onClick={fecharModal}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 border-gray-600 text-gray-900 text-gray-300 rounded-xl hover:bg-gray-50 hover:bg-gray-700 transition-all duration-200 font-semibold"
                >
                  Cancelar
                </button>
                <button
              type="submit"
              className="flex-1 btn btn-primary flex items-center justify-center gap-2"
            >
              {editando ? (
                <>
                  <FiSave size={18} />
                  Salvar Alterações
                </>
              ) : (
                <>
                  <FiPlus size={18} />
                  Adicionar
                </>
              )}
            </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}


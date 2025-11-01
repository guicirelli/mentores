import { useState } from 'react';
import { 
  FiCheckCircle, 
  FiCircle, 
  FiPlus, 
  FiTrash2, 
  FiChevronDown, 
  FiChevronUp,
  FiFileText,
  FiHelpCircle,
  FiTarget,
  FiEdit
} from 'react-icons/fi';

export default function FaseCard({ 
  fase, 
  faseInfo, 
  mentoradoId, 
  onToggleConcluida, 
  onAddAnotacao, 
  onDeleteAnotacao 
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [novaAnotacao, setNovaAnotacao] = useState('');
  const [activeTab, setActiveTab] = useState('anotacoes'); // anotacoes, materiais, perguntas, desafios

  const handleAddAnotacao = (e) => {
    e.preventDefault();
    if (novaAnotacao.trim()) {
      onAddAnotacao(mentoradoId, fase.id, novaAnotacao);
      setNovaAnotacao('');
    }
  };

  const formatarData = (dataISO) => {
    const data = new Date(dataISO);
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`
      bg-white dark:bg-gray-800 rounded-lg shadow-md border-l-4 overflow-hidden
      ${fase.concluida ? 'border-green-500' : 'border-emerald-600'}
    `}>
      {/* Header */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => onToggleConcluida(mentoradoId, fase.id)}
                className="transition-colors"
              >
                {fase.concluida ? (
                  <FiCheckCircle size={24} className="text-green-500" />
                ) : (
                  <FiCircle size={24} className="text-gray-400 hover:text-emerald-500" />
                )}
              </button>
              <div>
                <h3 className="font-bold text-lg">Fase {faseInfo.id}</h3>
                <p className="text-sm text-gray-600">{faseInfo.titulo}</p>
              </div>
            </div>
            
            <div className="ml-9">
              <p className="text-sm font-medium text-emerald-600 mb-1">
                {faseInfo.objetivo}
              </p>
              <p className="text-sm text-gray-600">
                {faseInfo.detalhamento}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors ml-4"
          >
            {isExpanded ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
          </button>
        </div>

        {/* Badge de Status */}
        <div className="ml-9 mt-3">
          <span className={`
            inline-block px-3 py-1 rounded-full text-xs font-medium
            ${fase.concluida 
              ? 'bg-green-100 text-green-700' 
              : 'bg-yellow-100 text-yellow-700'
            }
          `}>
            {fase.concluida ? 'Concluída' : 'Em Andamento'}
          </span>
          <span className="ml-3 text-sm text-gray-500">
            {fase.anotacoes.length} anotação(ões)
          </span>
        </div>
      </div>

      {/* Área Expandida - Tabs */}
      {isExpanded && (
        <div className="border-t border-gray-200 bg-white">
          {/* Tabs Navigation */}
          <div className="flex border-b border-gray-200 bg-white px-6">
            <button
              onClick={() => setActiveTab('anotacoes')}
              className={`
                px-4 py-3 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors
                ${activeTab === 'anotacoes' 
                  ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400' 
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
            >
              <FiEdit size={16} />
              Anotações ({fase.anotacoes.length})
            </button>
            <button
              onClick={() => setActiveTab('materiais')}
              className={`
                px-4 py-3 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors
                ${activeTab === 'materiais' 
                  ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400' 
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
            >
              <FiFileText size={16} />
              Materiais
            </button>
            <button
              onClick={() => setActiveTab('perguntas')}
              className={`
                px-4 py-3 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors
                ${activeTab === 'perguntas' 
                  ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400' 
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
            >
              <FiHelpCircle size={16} />
              Perguntas Guia
            </button>
            <button
              onClick={() => setActiveTab('desafios')}
              className={`
                px-4 py-3 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors
                ${activeTab === 'desafios' 
                  ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400' 
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
            >
              <FiTarget size={16} />
              Desafios
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* ANOTAÇÕES */}
            {activeTab === 'anotacoes' && (
              <div>
                <h4 className="font-semibold mb-4">Suas Anotações sobre o Mentorado</h4>
                
                {/* Lista de Anotações */}
                <div className="space-y-3 mb-4">
                  {fase.anotacoes.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">
                      Nenhuma anotação ainda. Adicione observações importantes sobre o progresso do mentorado nesta fase.
                    </p>
                  ) : (
                    fase.anotacoes.map((anotacao) => (
                      <div
                        key={anotacao.id}
                        className="bg-white p-4 rounded-lg border border-gray-200"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-sm text-gray-700 flex-1">{anotacao.texto}</p>
                          <button
                            onClick={() => onDeleteAnotacao(mentoradoId, fase.id, anotacao.id)}
                            className="p-1 hover:bg-red-50 rounded text-red-600 transition-colors ml-2"
                            title="Excluir anotação"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500">
                          {formatarData(anotacao.data)}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Formulário Nova Anotação */}
                <form onSubmit={handleAddAnotacao} className="flex gap-2">
                  <input
                    type="text"
                    value={novaAnotacao}
                    onChange={(e) => setNovaAnotacao(e.target.value)}
                    placeholder="Digite uma nova anotação sobre o mentorado..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap flex items-center gap-2"
                  >
                    <FiPlus size={16} />
                    Adicionar
                  </button>
                </form>
              </div>
            )}

            {/* MATERIAIS */}
            {activeTab === 'materiais' && (
              <div>
                <h4 className="font-semibold mb-2">Materiais para Enviar ao Mentorado</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Estes são os materiais recomendados para compartilhar com o mentorado nesta fase:
                </p>
                <ul className="space-y-2">
                  {faseInfo.materiaisEnvio?.map((material, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200"
                    >
                      <FiFileText className="text-emerald-600 mt-0.5 flex-shrink-0" size={18} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{material}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* PERGUNTAS GUIA */}
            {activeTab === 'perguntas' && (
              <div>
                <h4 className="font-semibold mb-2">Perguntas para Fazer ao Mentorado</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Use estas perguntas como guia durante a sessão de mentoria:
                </p>
                <ul className="space-y-3">
                  {faseInfo.perguntasGuia?.map((pergunta, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200"
                    >
                      <div className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{index + 1}</span>
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{pergunta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* DESAFIOS */}
            {activeTab === 'desafios' && (
              <div>
                <h4 className="font-semibold mb-2">Desafios para o Mentorado</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Desafios práticos para o mentorado completar durante esta fase:
                </p>
                <ul className="space-y-3">
                  {faseInfo.desafios?.map((desafio, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                      <FiTarget className="text-emerald-600 mt-0.5 flex-shrink-0" size={18} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{desafio}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


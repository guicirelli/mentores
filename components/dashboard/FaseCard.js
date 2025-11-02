import { useState, useEffect } from 'react';
import { 
  FiCheckCircle, 
  FiTrash2, 
  FiEdit,
  FiCalendar,
  FiFileText,
  FiX,
  FiDownload,
  FiAlertTriangle
} from 'react-icons/fi';

export default function FaseCard({ 
  fase, 
  mentoradoId,
  mentoradoNome,
  onDeleteFase,
  onUpdateRascunho,
  onUpdateFase
}) {
  const [rascunhoTemp, setRascunhoTemp] = useState(fase.rascunho || '');
  const [showRascunho, setShowRascunho] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({
    data: fase.data,
    concluida: fase.concluida
  });

  // Sincroniza rascunho quando a fase é atualizada
  useEffect(() => {
    setRascunhoTemp(fase.rascunho || '');
    // Se já tem rascunho, mostrar automaticamente
    if (fase.rascunho && fase.rascunho.trim()) {
      setShowRascunho(true);
    }
  }, [fase.rascunho]);

  const handleSaveRascunho = () => {
    if (rascunhoTemp !== fase.rascunho) {
      onUpdateRascunho(mentoradoId, fase.id, rascunhoTemp);
    }
  };

  const handleOpenEdit = () => {
    setEditData({
      data: fase.data,
      concluida: fase.concluida
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    // Atualiza a data e gera novo título baseado no nome do mentorado e na data
    const dataObj = new Date(editData.data + 'T00:00:00');
    const primeiroNome = mentoradoNome.split(' ')[0]; // Primeiro nome
    const novoTitulo = `Fase ${primeiroNome} ${dataObj.toLocaleDateString('pt-BR')}`;
    
    onUpdateFase(mentoradoId, fase.id, {
      data: editData.data,
      titulo: novoTitulo,
      concluida: editData.concluida
    });
    setShowEditModal(false);
  };

  const handleDeleteFromEdit = () => {
    setShowEditModal(false);
    onDeleteFase(fase.id, fase.titulo);
  };

  const handleDownloadTXT = () => {
    // Cria o conteúdo do arquivo TXT
    const conteudo = fase.rascunho || 'Nenhuma anotação registrada.';
    const dataFormatada = new Date(fase.data + 'T00:00:00').toLocaleDateString('pt-BR');
    
    const textoCompleto = `${fase.titulo}\nData: ${dataFormatada}\n\n${'='.repeat(50)}\n\nANOTAÇÕES DA SESSÃO:\n\n${conteudo}\n\n${'='.repeat(50)}\n\nGerado em: ${new Date().toLocaleString('pt-BR')}`;
    
    // Cria o blob e faz o download
    const blob = new Blob([textoCompleto], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fase.titulo.replace(/[/\\?%*:|"<>]/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className={`
      bg-white rounded-lg shadow-sm border-l-4 overflow-hidden
      ${fase.concluida ? 'border-green-500' : 'border-emerald-600'}
    `}>
      <div className="p-4">
        {/* Header com título e botão de editar */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenEdit}
              className="p-1 hover:bg-emerald-50 text-emerald-600 rounded transition-colors"
              title="Editar sessão"
            >
              <FiEdit size={14} />
            </button>
            <h3 className="font-bold text-base text-gray-900">{fase.titulo}</h3>
            {fase.concluida && (
              <div className="flex items-center gap-1 text-green-600">
                <FiCheckCircle size={16} />
                <span className="font-semibold text-sm">Concluído</span>
              </div>
            )}
          </div>

          {!fase.concluida && (
            <button
              onClick={() => {
                if (showRascunho) {
                  handleSaveRascunho();
                  setShowRascunho(false);
                } else {
                  setShowRascunho(true);
                }
              }}
              className="px-4 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-lg hover:bg-emerald-800 transition-colors shadow-md"
            >
              {showRascunho ? 'Salvar' : 'Escrever'}
            </button>
          )}
        </div>

        {/* Anotações */}
        <textarea
          value={rascunhoTemp}
          onChange={(e) => setRascunhoTemp(e.target.value)}
          placeholder={fase.concluida ? "Sessão concluída - anotações bloqueadas para edição" : "Digite aqui suas anotações da sessão..."}
          className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-0 focus:border-gray-300 text-gray-900 text-sm min-h-[150px] resize-y ${showRascunho && !fase.concluida ? 'bg-white cursor-text' : 'bg-gray-50 cursor-default'}`}
          readOnly={!showRascunho || fase.concluida}
        />
      </div>

      {/* Modal de Edição da Sessão */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="gradient-brand p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-1">Editar Sessão</h2>
                  <p className="text-emerald-100 text-sm">Alterar dados da sessão de mentoria</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadTXT}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 text-white font-semibold text-sm flex items-center gap-2"
                    title="Baixar anotações em TXT"
                  >
                    <FiDownload size={18} />
                    TXT
                  </button>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 text-white"
                    title="Fechar"
                  >
                    <FiX size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <FiCalendar size={16} className="text-emerald-600" />
                  Data da Sessão
                </label>
                <input
                  type="date"
                  value={editData.data}
                  onChange={(e) => setEditData({ ...editData, data: e.target.value })}
                  className="input text-lg text-gray-900 cursor-pointer"
                  style={{ colorScheme: 'light' }}
                />
                <p className="text-xs text-gray-600 mt-1.5">
                  O nome será atualizado para: <strong>Fase {mentoradoNome.split(' ')[0]} {new Date(editData.data + 'T00:00:00').toLocaleDateString('pt-BR')}</strong>
                </p>
              </div>

              <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editData.concluida}
                    onChange={(e) => setEditData({ ...editData, concluida: e.target.checked })}
                    className="w-5 h-5 text-emerald-600 rounded focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    Marcar sessão como concluída
                  </span>
                </label>
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  className="flex-1 btn btn-primary flex items-center justify-center gap-2"
                >
                  <FiCheckCircle size={18} />
                  Salvar
                </button>
              </div>

              {/* Zona de Perigo - Excluir (apenas se não concluída) */}
              {!editData.concluida && (
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-700 mb-3">Zona de Perigo</p>
                  <button
                    type="button"
                    onClick={handleDeleteFromEdit}
                    className="w-full px-4 py-2 border-2 border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <FiTrash2 size={18} />
                    Excluir Sessão
                  </button>
                </div>
              )}

              {editData.concluida && (
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-xs text-yellow-800 flex items-start gap-2">
                    <FiAlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
                    <span>Sessões concluídas não podem ser excluídas. Desmarque "Concluída" se desejar excluir.</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

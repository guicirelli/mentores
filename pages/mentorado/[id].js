import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import FaseCard from '@/components/dashboard/FaseCard';
import PerfilMentorado from '@/components/dashboard/PerfilMentorado';
import { FiArrowLeft, FiMail, FiPhone, FiTrash2, FiCalendar, FiHeart, FiEdit2, FiMapPin, FiUser, FiX } from 'react-icons/fi';
import { 
  getMentoradoById, 
  deleteMentorado,
  updateMentorado,
  addFase,
  deleteFase,
  updateFase
} from '@/lib/storage';
import Link from 'next/link';

export default function MentoradoPage() {
  const router = useRouter();
  const { id } = router.query;
  const [mentorado, setMentorado] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddFaseModal, setShowAddFaseModal] = useState(false);
  const [showDeleteFaseConfirm, setShowDeleteFaseConfirm] = useState(false);
  const [faseToDelete, setFaseToDelete] = useState(null);
  const [editData, setEditData] = useState({
    nome: '',
    email: '',
    telefone: '',
    localizacao: '',
    idade: '',
    dataInicio: ''
  });
  // Função para obter data local no formato YYYY-MM-DD
  const getLocalDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [novaFaseData, setNovaFaseData] = useState({
    data: getLocalDateString()
  });

  const carregarMentorado = () => {
    if (id) {
      const dados = getMentoradoById(id);
      setMentorado(dados);
    }
  };

  useEffect(() => {
    carregarMentorado();
  }, [id]);

  useEffect(() => {
    if (mentorado) {
      setEditData({
        nome: mentorado.nome || '',
        email: mentorado.email || '',
        telefone: mentorado.telefone || '',
        localizacao: mentorado.localizacao || '',
        idade: mentorado.idade || '',
        dataInicio: mentorado.dataInicio || ''
      });
    }
  }, [mentorado]);

  useEffect(() => {
    if (showAddFaseModal) {
      setNovaFaseData({
        data: getLocalDateString()
      });
    }
  }, [showAddFaseModal]);

  const handleDeleteMentorado = () => {
    deleteMentorado(id);
    
    // Notifica a sidebar para atualizar
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('mentorado-updated'));
    }
    
    router.push('/');
  };

  const handleUpdatePerfil = (mentoradoId, updates) => {
    updateMentorado(mentoradoId, updates);
    carregarMentorado();
    
    // Notifica a sidebar para atualizar
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('mentorado-updated'));
    }
  };

  const handleSaveEdit = () => {
    // Primeiro atualiza os dados do mentorado
    updateMentorado(id, editData);
    
    // Depois, se o nome mudou, atualiza todas as sessões com o novo nome
    if (editData.nome !== mentorado.nome && mentorado.fases && mentorado.fases.length > 0) {
      const primeiroNome = editData.nome.split(' ')[0];
      
      mentorado.fases.forEach((fase) => {
        const dataObj = new Date(fase.data + 'T00:00:00');
        const novoTitulo = `Fase ${primeiroNome} ${dataObj.toLocaleDateString('pt-BR')}`;
        
        updateFase(id, fase.id, {
          titulo: novoTitulo
        });
      });
    }
    
    // Recarrega os dados atualizados
    carregarMentorado();
    setShowEditModal(false);
    
    // Notifica a sidebar para atualizar
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('mentorado-updated'));
    }
  };

  const handleAddFase = (e) => {
    e.preventDefault();
    if (novaFaseData.data) {
      // Busca os dados mais recentes do mentorado para garantir nome atualizado
      const mentoradoAtual = getMentoradoById(id);
      
      // Gera o título automaticamente baseado no nome ATUAL do mentorado e na data
      const dataObj = new Date(novaFaseData.data + 'T00:00:00');
      const nomeMentorado = mentoradoAtual.nome.split(' ')[0]; // Primeiro nome
      const tituloGerado = `Fase ${nomeMentorado} ${dataObj.toLocaleDateString('pt-BR')}`;
      
      addFase(id, {
        data: novaFaseData.data,
        titulo: tituloGerado
      });
      
      setNovaFaseData({
        data: getLocalDateString()
      });
      setShowAddFaseModal(false);
      carregarMentorado();
    }
  };

  const handleDeleteFase = (faseId, faseTitulo) => {
    setFaseToDelete({ id: faseId, titulo: faseTitulo });
    setShowDeleteFaseConfirm(true);
  };

  const handleConfirmDeleteFase = () => {
    if (faseToDelete) {
      deleteFase(id, faseToDelete.id);
      carregarMentorado();
      setShowDeleteFaseConfirm(false);
      setFaseToDelete(null);
    }
  };

  const handleUpdateRascunho = (mentoradoId, faseId, rascunho) => {
    updateFase(mentoradoId, faseId, { rascunho });
    carregarMentorado();
  };

  const handleUpdateFase = (mentoradoId, faseId, updates) => {
    updateFase(mentoradoId, faseId, updates);
    carregarMentorado();
  };

  const formatarData = (dataISO) => {
    if (!dataISO) return '';
    // Adiciona T00:00:00 para forçar interpretação como data local
    const data = new Date(dataISO + 'T00:00:00');
    return data.toLocaleDateString('pt-BR');
  };

  if (!mentorado) {
    return (
      <DashboardLayout title="Carregando...">
        <div className="text-center py-12">
          <p className="text-gray-900">Carregando dados do mentorado...</p>
        </div>
      </DashboardLayout>
    );
  }

  const fasesConcluidas = mentorado.fases.filter(f => f.concluida).length;
  const progresso = (fasesConcluidas / 6) * 100;

  return (
    <DashboardLayout title={mentorado.nome}>
      {/* Header */}
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-4 transition-colors">
          <FiArrowLeft size={20} />
          Voltar para Recursos
        </Link>

        <div className="card p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-emerald-500 font-bold text-2xl">
                  {mentorado.nome.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2 text-gray-900">
                  {mentorado.nome}
                </h1>
                <div className="flex flex-wrap gap-3 text-sm text-gray-900">
                  {mentorado.dataInicio && (
                    <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                      <FiCalendar size={14} className="text-emerald-600" />
                      <span className="font-medium text-gray-900">
                        Início: {formatarData(mentorado.dataInicio)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowEditModal(true)}
              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
              title="Editar informações do mentorado"
            >
              <FiEdit2 size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Perfil do Mentorado (Conhecendo Você) */}
      <PerfilMentorado 
        mentorado={mentorado} 
        onUpdate={handleUpdatePerfil}
      />

      {/* Sessões de Mentoria */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Sessões de Mentoria</h2>
          <button
            onClick={() => setShowAddFaseModal(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <FiCalendar size={18} />
            Adicionar Sessão
          </button>
        </div>

        {mentorado.fases.length === 0 ? (
          <div className="card p-12 text-center">
            <FiCalendar size={48} className="mx-auto text-gray-700 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhuma sessão registrada ainda
            </h3>
            <p className="text-gray-900 mb-6">
              Adicione a primeira sessão de mentoria clicando no botão acima
            </p>
          </div>
        ) : (
          mentorado.fases.map((fase) => {
            return (
              <FaseCard
                key={fase.id}
                fase={fase}
                mentoradoId={mentorado.id}
                mentoradoNome={mentorado.nome}
                onDeleteFase={handleDeleteFase}
                onUpdateRascunho={handleUpdateRascunho}
                onUpdateFase={handleUpdateFase}
              />
            );
          })
        )}
      </div>

      {/* Frase Inspiracional */}
      <div className="mt-12">
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
          <div className="relative p-8 md:p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-full mb-6">
              <FiHeart size={32} className="text-emerald-400" />
            </div>
            
            <p className="text-2xl md:text-3xl text-white font-bold leading-relaxed mb-4">
              "Cada mentorado é uma jornada viva.
            </p>
            
            <p className="text-xl md:text-2xl text-emerald-400 font-semibold leading-relaxed mb-6">
              Honre o ritmo, celebre cada avanço."
            </p>
            
            <p className="text-sm text-emerald-300 font-bold tracking-wider">
              — Instituto Organizacionista
            </p>
          </div>
        </div>
      </div>

      {/* Modal de Adicionar Sessão */}
      {showAddFaseModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="gradient-brand p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Nova Sessão de Mentoria</h2>
                  <p className="text-emerald-100 text-sm">Registre uma nova sessão com {mentorado.nome}</p>
                </div>
                <button
                  onClick={() => setShowAddFaseModal(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 text-white"
                >
                  <FiX size={24} />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleAddFase} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <FiCalendar size={16} className="text-emerald-600" />
                  Data da Sessão *
                </label>
                <input
                  type="date"
                  required
                  value={novaFaseData.data}
                  onChange={(e) => setNovaFaseData({ ...novaFaseData, data: e.target.value })}
                  className="input text-lg text-gray-900 cursor-pointer"
                  style={{ colorScheme: 'light' }}
                  autoFocus
                />
                <p className="text-xs text-gray-600 mt-1.5">
                  O nome da mentoria será: <strong>Fase: {new Date(novaFaseData.data + 'T00:00:00').toLocaleDateString('pt-BR')}</strong>
                </p>
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowAddFaseModal(false)}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 btn btn-primary flex items-center justify-center gap-2"
                >
                  <FiCalendar size={18} />
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Edição */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="gradient-brand p-6 rounded-t-2xl">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Editar Mentorado</h2>
                <p className="text-emerald-100 text-sm">Atualize as informações do mentorado</p>
              </div>
            </div>

            {/* Form */}
            <div className="p-6">
              {/* Nome - Campo único em linha cheia */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <FiUser size={16} className="text-emerald-600" />
                  Nome do Mentorado *
                </label>
                <input
                  type="text"
                  value={editData.nome}
                  onChange={(e) => setEditData({ ...editData, nome: e.target.value })}
                  className="input text-lg"
                  placeholder="Digite o nome completo"
                />
              </div>

              {/* Campos em 2 colunas */}
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FiMail size={16} className="text-emerald-600" />
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="input"
                    placeholder="exemplo@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FiPhone size={16} className="text-emerald-600" />
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={editData.telefone}
                    onChange={(e) => setEditData({ ...editData, telefone: e.target.value })}
                    className="input"
                    placeholder="(00) 00000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FiMapPin size={16} className="text-emerald-600" />
                    Localização
                  </label>
                  <input
                    type="text"
                    value={editData.localizacao}
                    onChange={(e) => setEditData({ ...editData, localizacao: e.target.value })}
                    className="input"
                    placeholder="Cidade, Estado"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FiUser size={16} className="text-emerald-600" />
                    Idade
                  </label>
                  <input
                    type="number"
                    value={editData.idade}
                    onChange={(e) => setEditData({ ...editData, idade: e.target.value })}
                    className="input"
                    placeholder="Ex: 25"
                    min="0"
                    max="120"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <FiCalendar size={16} className="text-emerald-600" />
                    Data de Início da Mentoria
                  </label>
                  <input
                    type="date"
                    value={editData.dataInicio}
                    onChange={(e) => setEditData({ ...editData, dataInicio: e.target.value })}
                    className="input cursor-pointer"
                    style={{ colorScheme: 'light' }}
                  />
                </div>
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 btn btn-primary flex items-center justify-center gap-2"
                >
                  <FiEdit2 size={18} />
                  Salvar
                </button>
              </div>

              {/* Botão de Exclusão (zona de perigo) */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-700 mb-3">Zona de Perigo</p>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setShowDeleteConfirm(true);
                  }}
                  className="w-full px-4 py-2 border-2 border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                >
                  <FiTrash2 size={18} />
                  Excluir Mentorado
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Exclusão do Mentorado */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Confirmar Exclusão</h3>
            <p className="text-gray-900 mb-6">
              Tem certeza que deseja excluir <strong>{mentorado.nome}</strong>? 
              Todas as anotações e progresso serão perdidos permanentemente.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteMentorado}
                className="flex-1 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Exclusão da Sessão */}
      {showDeleteFaseConfirm && faseToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Confirmar Exclusão de Sessão</h3>
            <p className="text-gray-900 mb-6">
              Tem certeza que deseja excluir a sessão <strong>{faseToDelete.titulo}</strong>? 
              Todas as anotações desta sessão serão perdidas permanentemente.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteFaseConfirm(false);
                  setFaseToDelete(null);
                }}
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDeleteFase}
                className="flex-1 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}


import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import FaseCard from '@/components/dashboard/FaseCard';
import PerfilMentorado from '@/components/dashboard/PerfilMentorado';
import { FiArrowLeft, FiMail, FiPhone, FiTrash2, FiCalendar, FiHeart } from 'react-icons/fi';
import { 
  getMentoradoById, 
  addAnotacao, 
  deleteAnotacao, 
  toggleFaseConcluida,
  deleteMentorado,
  updateMentorado
} from '@/lib/storage';
import fasesData from '@/data/fases.json';
import Link from 'next/link';

export default function MentoradoPage() {
  const router = useRouter();
  const { id } = router.query;
  const [mentorado, setMentorado] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const carregarMentorado = () => {
    if (id) {
      const dados = getMentoradoById(id);
      setMentorado(dados);
    }
  };

  useEffect(() => {
    carregarMentorado();
  }, [id]);

  const handleToggleFase = (mentoradoId, faseId) => {
    toggleFaseConcluida(mentoradoId, faseId);
    carregarMentorado();
  };

  const handleAddAnotacao = (mentoradoId, faseId, texto) => {
    addAnotacao(mentoradoId, faseId, texto);
    carregarMentorado();
  };

  const handleDeleteAnotacao = (mentoradoId, faseId, anotacaoId) => {
    deleteAnotacao(mentoradoId, faseId, anotacaoId);
    carregarMentorado();
  };

  const handleDeleteMentorado = () => {
    deleteMentorado(id);
    router.push('/');
  };

  const handleUpdatePerfil = (mentoradoId, updates) => {
    updateMentorado(mentoradoId, updates);
    carregarMentorado();
  };

  const formatarData = (dataISO) => {
    if (!dataISO) return '';
    const data = new Date(dataISO);
    return data.toLocaleDateString('pt-BR');
  };

  if (!mentorado) {
    return (
      <DashboardLayout title="Carregando...">
        <div className="text-center py-12">
          <p className="text-gray-600">Carregando dados do mentorado...</p>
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
        <Link href="/" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 mb-4 transition-colors">
          <FiArrowLeft size={20} />
          Voltar para Home
        </Link>

        <div className="mb-4 flex items-start gap-3 text-sm md:text-base text-emerald-700 dark:text-emerald-300 bg-white dark:bg-gray-800/20 border border-emerald-200 dark:border-emerald-800 px-4 py-3 rounded-2xl shadow-sm">
          <FiHeart size={18} className="mt-0.5" />
          <p className="leading-relaxed">
            “Cada mentorado é uma jornada viva. Honre o ritmo, celebre cada avanço.” <span className="font-semibold">— Instituto Organizacionista</span>
          </p>
        </div>

        <div className="card p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">
                  {mentorado.nome.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
                  {mentorado.nome}
                </h1>
                <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                  {mentorado.dataInicio && (
                    <div className="flex items-center gap-2 bg-white dark:bg-gray-800/20 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      <FiCalendar size={14} className="text-emerald-600 dark:text-emerald-400" />
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        Início: {formatarData(mentorado.dataInicio)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              title="Excluir mentorado"
            >
              <FiTrash2 size={20} />
            </button>
          </div>

          {/* Progresso Geral */}
          <div className="mt-6">
            <div className="flex justify-between text-sm font-medium mb-2">
              <span className="text-gray-700 dark:text-gray-300">Progresso Geral</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {fasesConcluidas}/6 fases ({Math.round(progresso)}%)
              </span>
            </div>
            <div className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-full transition-all duration-500"
                style={{ width: `${progresso}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Perfil do Mentorado (Conhecendo Você) */}
      <PerfilMentorado 
        mentorado={mentorado} 
        onUpdate={handleUpdatePerfil}
      />

      {/* Fases */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Fases da Mentoria</h2>
        
        {mentorado.fases.map((fase) => {
          const faseInfo = fasesData.find(f => f.id === fase.id);
          return (
            <FaseCard
              key={fase.id}
              fase={fase}
              faseInfo={faseInfo}
              mentoradoId={mentorado.id}
              onToggleConcluida={handleToggleFase}
              onAddAnotacao={handleAddAnotacao}
              onDeleteAnotacao={handleDeleteAnotacao}
            />
          );
        })}
      </div>

    {/* Transição Narrativa */}
    <div className="mt-10">
      <div className="card p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Próximos passos para este mentorado</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Atualize o banco de conhecimento com os aprendizados desta sessão e alinhe os próximos desafios consultando o Manual do Mentor.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/conhecimento"
              className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold shadow-md hover:bg-emerald-800 transition-colors"
            >
              Registrar Insight
            </Link>
            <Link
              href="/manual"
              className="px-4 py-2 rounded-lg border border-emerald-600 text-emerald-600 dark:text-emerald-400 text-sm font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
            >
              Revisar Orientações
            </Link>
          </div>
        </div>
      </div>
    </div>

      {/* Modal de Confirmação de Exclusão */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Confirmar Exclusão</h3>
            <p className="text-gray-700 mb-6">
              Tem certeza que deseja excluir <strong>{mentorado.nome}</strong>? 
              Todas as anotações e progresso serão perdidos permanentemente.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteMentorado}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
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


import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AddMentoradoModal from '@/components/dashboard/AddMentoradoModal';
import { 
  FiPlus, 
  FiBook, 
  FiHelpCircle, 
  FiTrendingUp, 
  FiCheckCircle,
  FiFileText,
  FiTarget,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiUsers,
  FiDownload,
  FiCalendar,
  FiChevronDown,
  FiChevronUp
} from 'react-icons/fi';
import { getMentorados, addMentorado } from '@/lib/storage';
import fasesData from '@/data/fases.json';

const MATERIAIS_DOWNLOAD = [
  { id: 1, nome: '00 - Comece Aqui', tipo: 'PDF' },
  { id: 2, nome: 'Introdução à Programação', tipo: 'PDF' },
  { id: 3, nome: 'Primeiros Códigos', tipo: 'PDF' },
  { id: 4, nome: 'AULA 01 - O que é Versionamento Git - Módulo', tipo: 'PDF' },
  { id: 5, nome: 'AULA 02 - O que é Repositório Git - Módulo Iniciante', tipo: 'PDF' },
  { id: 6, nome: 'AULA 03 - Módulo Iniciante', tipo: 'PDF' },
];

export default function Home() {
  const [mentorados, setMentorados] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mentoradosExpanded, setMentoradosExpanded] = useState(true);

  useEffect(() => {
    setMentorados(getMentorados());
  }, []);

  const handleAddMentorado = (dados) => {
    addMentorado(dados);
    setMentorados(getMentorados());
    
    // Notifica a sidebar para atualizar
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('mentorado-updated'));
    }
  };

  const handleDownload = (material) => {
    // Simulação de download - em produção, apontaria para arquivos reais
    alert(`Download iniciado: ${material.nome}.pdf`);
  };

  return (
    <DashboardLayout title="Home - Recursos do Mentor">
      {/* Header */}
      <div className="mb-10 animate-slide-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 gradient-text">
          Recursos do Mentor
        </h1>
        <p className="text-lg text-gray-900 leading-relaxed">
          Gerencie mentorados, baixe materiais, consulte perguntas guia e aplique desafios práticos.
        </p>
      </div>

      {/* Gestão de Mentorados */}
      <div className="mb-10">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <FiUsers size={24} className="text-emerald-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  Gestão de Mentorados
                  <button
                    onClick={() => setMentoradosExpanded(!mentoradosExpanded)}
                    className="p-1 hover:bg-emerald-50 rounded transition-colors"
                    title={mentoradosExpanded ? 'Ocultar mentorados' : 'Mostrar mentorados'}
                  >
                    {mentoradosExpanded ? <FiChevronUp size={20} className="text-emerald-600" /> : <FiChevronDown size={20} className="text-emerald-600" />}
                  </button>
                </h2>
                <p className="text-sm text-gray-900">{mentorados.length} mentorado(s) cadastrado(s)</p>
              </div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn btn-primary flex items-center gap-2"
            >
              <FiPlus size={18} />
              Adicionar
            </button>
          </div>

          {mentoradosExpanded && (
            <>
              {mentorados.length === 0 ? (
                <div className="text-center py-12">
                  <FiUsers size={48} className="mx-auto text-gray-900 mb-3" />
                  <p className="text-gray-900">
                    Nenhum mentorado cadastrado ainda
                  </p>
                  <p className="text-xs text-gray-900 mt-2">
                    Use o botão "Adicionar" acima para começar
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
              {mentorados.map((mentorado) => {
                const totalSessoes = mentorado.fases.length;
                const sessoesConcluidas = mentorado.fases.filter(f => f.concluida).length;

                return (
                  <div key={mentorado.id} className="p-4 bg-white border border-gray-200 rounded-xl hover:border-emerald-300 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                          <span className="text-emerald-500 font-bold">{mentorado.nome.charAt(0).toUpperCase()}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">{mentorado.nome}</h3>
                          <div className="flex items-center gap-2 text-xs text-gray-900">
                            <FiCalendar size={12} className="text-emerald-600" />
                            <span>{totalSessoes} {totalSessoes === 1 ? 'sessão' : 'sessões'}</span>
                            {sessoesConcluidas > 0 && (
                              <>
                                <span>•</span>
                                <span className="text-green-600">{sessoesConcluidas} concluída{sessoesConcluidas !== 1 ? 's' : ''}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/mentorado/${mentorado.id}`}
                          className="p-2 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Ver perfil"
                        >
                          <FiEye size={18} className="text-emerald-600" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Seções de Recursos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Fluxo da Mentoria */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
              <FiTrendingUp size={24} className="text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Fluxo da Mentoria</h2>
              <p className="text-sm text-gray-900">Fases da Trilha Ignição</p>
            </div>
          </div>

          <div className="space-y-3">
            {fasesData.map((fase) => (
              <div 
                key={fase.id}
                className="p-4 bg-white rounded-lg border border-gray-200 border-gray-700 hover:border-emerald-300 hover:border-emerald-700 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{fase.id}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">
                      {fase.titulo}
                    </h3>
                    <p className="text-xs text-gray-900">
                      {fase.objetivo}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Materiais Prontos */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
              <FiBook size={24} className="text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Materiais Prontos</h2>
              <p className="text-sm text-gray-900">Arquivos para download</p>
            </div>
          </div>

          <div className="space-y-2">
            {MATERIAIS_DOWNLOAD.map((material) => (
              <button
                key={material.id}
                onClick={() => handleDownload(material)}
                className="w-full p-3 bg-white border border-gray-200 border-gray-700 rounded-lg hover:border-emerald-300 hover:border-emerald-700 hover:bg-emerald-50 hover:bg-emerald-900/10 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FiFileText className="text-emerald-600 flex-shrink-0" size={18} />
                    <span className="text-sm font-medium text-gray-900 text-left truncate group-hover:text-emerald-700 group-hover:text-emerald-400">
                      {material.nome}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-900">{material.tipo}</span>
                    <FiDownload className="text-gray-900 group-hover:text-emerald-600 group-hover:text-emerald-400" size={16} />
                  </div>
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Perguntas Guia e Desafios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Perguntas Guia */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
              <FiHelpCircle size={24} className="text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Perguntas Guia</h2>
              <p className="text-sm text-gray-900">Use durante as sessões</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-white rounded-lg border border-gray-200 border-gray-700">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                <FiHelpCircle size={16} className="text-emerald-600" />
                Primeira Sessão (Fase 1):
              </h3>
              <ul className="text-sm text-gray-900 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5">•</span>
                  <span>Conte sobre sua família</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5">•</span>
                  <span>Qual seu momento na carreira?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5">•</span>
                  <span>Como espera que a mentoria mude sua vida?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5">•</span>
                  <span>Quais seus maiores desafios atuais?</span>
                </li>
              </ul>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 border-emerald-800">
              <p className="text-xs text-gray-900 flex items-start gap-2">
                <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <span><strong>Todas as perguntas</strong> de cada fase estão disponíveis na aba "Perguntas Guia" do mentorado</span>
              </p>
            </div>
          </div>
        </div>

        {/* Desafios */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
              <FiTarget size={24} className="text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Desafios Práticos</h2>
              <p className="text-sm text-gray-900">Para o mentorado executar</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-white rounded-lg border border-gray-200 border-gray-700">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                <FiTarget size={16} className="text-emerald-600" />
                Exemplos de Desafios:
              </h3>
              <ul className="text-sm text-gray-900 space-y-2">
                <li className="flex items-start gap-2">
                  <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Completar prática "Conhecendo Você"</span>
                </li>
                <li className="flex items-start gap-2">
                  <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Gravar Comercial de 30 Segundos</span>
                </li>
                <li className="flex items-start gap-2">
                  <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Criar perfil em plataformas freelancer</span>
                </li>
                <li className="flex items-start gap-2">
                  <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Desenvolver MVP do projeto</span>
                </li>
              </ul>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 border-emerald-800">
              <p className="text-xs text-gray-900 flex items-start gap-2">
                <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <span><strong>Acompanhe o progresso</strong> dos desafios nas anotações de cada fase</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Citação Motivacional - M.B. */}
      <div className="mt-16">
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
          <div className="relative p-8 md:p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-full mb-6">
              <FiTarget size={32} className="text-emerald-400" />
            </div>
            
            <p className="text-2xl md:text-3xl text-white font-bold leading-relaxed mb-6">
              "Do nada, vem apenas o nada."
            </p>
            
            <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-6">
              Se queremos determinar resultados, devemos lapidar os nossos esforços, então aplicar o seguinte axioma:
            </p>
            
            <p className="text-xl md:text-2xl text-emerald-400 font-semibold leading-relaxed mb-6 italic">
              Trabalho, trabalho, trabalho,<br />
              não existe substituto satisfatório para o trabalho.
            </p>
            
            <p className="text-sm text-emerald-300 font-bold tracking-wider">
              — M.B.
            </p>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AddMentoradoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddMentorado}
      />
    </DashboardLayout>
  );
}


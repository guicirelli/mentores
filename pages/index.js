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
  FiHeart,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiUsers,
  FiDownload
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

  useEffect(() => {
    setMentorados(getMentorados());
  }, []);

  const handleAddMentorado = (dados) => {
    addMentorado(dados);
    setMentorados(getMentorados());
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
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Ferramentas e recursos para conduzir mentorias de excelência
        </p>
        <div className="mt-5 flex items-start gap-3 text-sm md:text-base text-emerald-700 dark:text-emerald-300 bg-white dark:bg-gray-800 border border-emerald-200 dark:border-emerald-800 px-4 py-3 rounded-2xl shadow-sm">
          <FiHeart size={18} className="mt-0.5" />
          <p className="leading-relaxed">
            “Progresso é constância com direção.” <span className="font-semibold">— Instituto Organizacionista</span>
          </p>
        </div>
      </div>

      {/* Gestão de Mentorados */}
      <div className="mb-10">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center">
                <FiUsers size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gestão de Mentorados</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">{mentorados.length} mentorado(s) cadastrado(s)</p>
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

          {mentorados.length === 0 ? (
            <div className="text-center py-12">
              <FiUsers size={48} className="mx-auto text-gray-400 mb-3" />
              <p className="text-gray-500 dark:text-gray-400">
                Nenhum mentorado cadastrado ainda
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Use o botão "Adicionar" acima para começar
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {mentorados.map((mentorado) => {
                const fasesConcluidas = mentorado.fases.filter(f => f.concluida).length;
                const progresso = (fasesConcluidas / 6) * 100;

                return (
                  <div key={mentorado.id} className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold">{mentorado.nome.charAt(0).toUpperCase()}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white truncate">{mentorado.nome}</h3>
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <span>Fase {fasesConcluidas + 1}/6</span>
                            <span>•</span>
                            <span>{Math.round(progresso)}% completo</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/mentorado/${mentorado.id}`}
                          className="p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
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
        </div>
      </div>

      {/* Seções de Recursos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Fluxo da Mentoria */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center">
              <FiTrendingUp size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Fluxo da Mentoria</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">6 Fases da Trilha Ignição</p>
            </div>
          </div>

          <div className="space-y-3">
            {fasesData.map((fase) => (
              <div 
                key={fase.id}
                className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{fase.id}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                      {fase.titulo}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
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
            <div className="w-12 h-12 bg-gray-800 dark:bg-gray-700 rounded-xl flex items-center justify-center">
              <FiBook size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Materiais Prontos</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Para cada fase da mentoria</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-start gap-3">
                <FiFileText className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Fase 1 - Materiais</h3>
                  <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                    <li>• Manual do Instituto Organizacionista</li>
                    <li>• Prática: Conhecendo Você</li>
                    <li>• Prática: Comercial de 30 Segundos</li>
                    <li>• Gamificação de Hábitos</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
                <div>
                  <p className="text-sm text-gray-800 dark:text-gray-300">
                    <strong>Dica:</strong> Todos os materiais estão disponíveis na página de cada mentorado, organizados por fase
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Perguntas Guia e Desafios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Perguntas Guia */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center">
              <FiHelpCircle size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Perguntas Guia</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Use durante as sessões</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm flex items-center gap-2">
                <FiHelpCircle size={16} className="text-emerald-600" />
                Primeira Sessão (Fase 1):
              </h3>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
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

            <div className="p-3 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs text-gray-700 dark:text-gray-300 flex items-start gap-2">
                <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <span><strong>Todas as perguntas</strong> de cada fase estão disponíveis na aba "Perguntas Guia" do mentorado</span>
              </p>
            </div>
          </div>
        </div>

        {/* Desafios */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-800 dark:bg-gray-700 rounded-xl flex items-center justify-center">
              <FiTarget size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Desafios Práticos</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Para o mentorado executar</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm flex items-center gap-2">
                <FiTarget size={16} className="text-emerald-600" />
                Exemplos de Desafios:
              </h3>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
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

            <div className="p-3 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs text-gray-700 dark:text-gray-300 flex items-start gap-2">
                <FiCheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <span><strong>Acompanhe o progresso</strong> dos desafios nas anotações de cada fase</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Transição Narrativa */}
      <div className="mt-12">
        <div className="card p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Agora que o painel está pronto...</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Reforce sua base visitando o <span className="font-semibold text-emerald-700 dark:text-emerald-300">Manual do Mentor</span> e guarde novos insights em <span className="font-semibold text-emerald-700 dark:text-emerald-300">Meu Conhecimento</span> antes da próxima sessão.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/manual"
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold shadow-md hover:bg-emerald-800 transition-colors"
              >
                Revisar Manual
              </Link>
              <Link
                href="/conhecimento"
                className="px-4 py-2 rounded-lg border border-emerald-600 text-emerald-600 dark:text-emerald-400 text-sm font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
              >
                Atualizar Conhecimento
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Portal dos Mentores - Rodapé Inspiracional */}
      <div className="mt-16">
        <div className="card p-8 md:p-12 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
              <FiHeart size={32} className="text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
              Portal dos Mentores – Instituto Organizacionista
            </h2>

            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p className="text-lg">
                O Portal dos Mentores é o <strong className="text-emerald-700 dark:text-emerald-400">centro estratégico</strong> do Instituto Organizacionista.
                Um espaço exclusivo, reservado e cuidadosamente projetado para guiar quem guia — os mentores que inspiram, orientam e constroem o caminho da transformação.
              </p>

              <p>
                Aqui nasce o ponto de convergência entre <strong className="text-emerald-700 dark:text-emerald-400">conhecimento, prática e propósito</strong>.
                Cada ferramenta, cada manual e cada trilha foi desenvolvida para potencializar o trabalho dos mentores e aprimorar a experiência dos mentorados.
              </p>

              <p>
                O portal reúne materiais completos, dinâmicos e atualizados, com o objetivo de <strong className="text-emerald-700 dark:text-emerald-400">fortalecer a qualidade das mentorias</strong> e garantir consistência, autonomia e resultado em cada jornada.
                É um ambiente de suporte, aprendizado e troca — onde a teoria encontra a prática, e a inspiração se transforma em impacto real.
              </p>

              <div className="p-6 bg-white dark:bg-gray-800/30 rounded-xl border border-emerald-200 dark:border-emerald-700 my-8">
                <p className="text-emerald-800 dark:text-emerald-300 font-semibold italic">
                  "Mais do que um repositório de conteúdos, este portal é um ecossistema vivo de desenvolvimento humano e profissional.
                  Ele foi construído para elevar o padrão da mentoria organizacionista, fornecendo direcionamento, clareza e recursos estratégicos para que cada mentor possa liderar com confiança, sabedoria e empatia."
                </p>
              </div>

              <p>
                A missão deste espaço é simples e profunda: equipar mentores com as melhores ferramentas para <strong className="text-emerald-700 dark:text-emerald-400">transformar vidas com método, sensibilidade e visão de futuro</strong>.
                Ao acessar este ambiente, você se conecta a uma rede de líderes que compartilham o mesmo propósito — evoluir para fazer o outro evoluir.
              </p>

              <p>
                O Portal dos Mentores é uma <strong className="text-emerald-700 dark:text-emerald-400">ponte entre o conhecimento e a ação</strong>.
                Um espaço que celebra o progresso, o comprometimento e o poder da orientação guiada por propósito.
              </p>

              <p>
                Aqui, o mentor encontra o caminho para inspirar, ensinar e crescer junto com seus mentorados.
                E, ao fortalecer cada guia, fortalecemos o Instituto como um todo.
              </p>

              <div
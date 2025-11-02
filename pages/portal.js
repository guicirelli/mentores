import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { FiCompass, FiHeart, FiUsers } from 'react-icons/fi';

export default function Portal() {
  return (
    <DashboardLayout title="Portal do Mentor" noSidebarMargin={true}>
      <div className="md:ml-16">
      {/* Conteúdo Principal */}
      <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
        
        {/* Introdução */}
        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Portal do Mentor
            </h1>
            <p className="text-xl text-emerald-700 font-semibold">
              Instituto Organizacionista
            </p>
          </div>

          <p className="text-lg text-gray-900 leading-relaxed mb-6">
            O Portal do Mentor é o <strong>centro estratégico do Instituto Organizacionista</strong>. 
            Um espaço exclusivo, reservado e cuidadosamente projetado para guiar quem guia — os mentores 
            que inspiram, orientam e constroem o caminho da transformação.
          </p>
          
          <p className="text-lg text-gray-900 leading-relaxed mb-6">
            Aqui nasce o ponto de convergência entre <strong>conhecimento, prática e propósito</strong>. 
            Cada ferramenta, cada manual e cada trilha foi desenvolvida para potencializar o trabalho dos 
            mentores e aprimorar a experiência dos mentorados.
          </p>
          
          <p className="text-lg text-gray-900 leading-relaxed">
            O portal reúne materiais completos, dinâmicos e atualizados, com o objetivo de fortalecer a 
            qualidade das mentorias e garantir <strong>consistência, autonomia e resultado</strong> em cada 
            jornada. É um ambiente de suporte, aprendizado e troca — onde a teoria encontra a prática, e a 
            inspiração se transforma em impacto real.
          </p>
        </div>

        {/* Ecossistema Vivo */}
        <div className="card p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <FiHeart size={24} className="text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Ecossistema Vivo</h2>
              <p className="text-lg text-gray-900 leading-relaxed">
                "Mais do que um repositório de conteúdos, este portal é um <strong>ecossistema vivo de 
                desenvolvimento humano e profissional</strong>. Ele foi construído para elevar o padrão da 
                mentoria organizacionista, fornecendo direcionamento, clareza e recursos estratégicos para 
                que cada mentor possa liderar com confiança, sabedoria e empatia."
              </p>
            </div>
          </div>
        </div>

        {/* Missão */}
        <div className="card p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <FiCompass size={24} className="text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Nossa Missão</h2>
              <p className="text-lg text-gray-900 leading-relaxed">
                A missão deste espaço é simples e profunda: <strong>equipar mentores com as melhores 
                ferramentas para transformar vidas</strong> com método, sensibilidade e visão de futuro.
              </p>
            </div>
          </div>
          
          <p className="text-lg text-gray-900 leading-relaxed">
            Ao acessar este ambiente, você se conecta a uma rede de líderes que compartilham o mesmo 
            propósito — <strong>evoluir para fazer o outro evoluir</strong>.
          </p>
        </div>

        {/* Frase Final */}
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
          <div className="relative p-8 md:p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-full mb-6">
              <FiUsers size={32} className="text-emerald-400" />
            </div>
            
            <p className="text-2xl md:text-3xl text-white font-bold leading-relaxed mb-4">
              Porque quando o mentor se aperfeiçoa,<br />
              o mentorado floresce.
            </p>
            
            <p className="text-xl md:text-2xl text-emerald-400 font-semibold leading-relaxed">
              E quando ambos avançam,<br />
              o mundo se transforma.
            </p>
          </div>
        </div>

      </div>
      </div>
    </DashboardLayout>
  );
}


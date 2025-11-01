import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Link from 'next/link';
import { 
  FiBook, 
  FiTarget, 
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiHeart,
  FiCheckCircle,
  FiMessageSquare
} from 'react-icons/fi';

export default function ManualMentor() {
  return (
    <DashboardLayout title="Manual do Mentor">
      {/* Header */}
      <div className="mb-10 animate-slide-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 gradient-text">
          Manual do Mentor Organizacionista
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Guia completo: filosofia, método e práticas do Instituto Organizacionista
        </p>
        <div className="mt-5 flex items-start gap-3 text-sm md:text-base text-emerald-100 bg-white/10 border border-white/20 px-4 py-3 rounded-2xl shadow-lg">
          <FiHeart size={18} className="mt-0.5 flex-shrink-0" />
          <p className="leading-relaxed">
            “Método sem propósito é mecânico; propósito sem método é dispersão.” <span className="font-semibold">— Milton Bolonha</span>
          </p>
        </div>
      </div>

      {/* Introdução */}
      <div className="card p-8 mb-8 gradient-brand text-white">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <FiBook size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2">1. Introdução</h2>
            <p className="text-emerald-100">O que é ser um Mentor Organizacionista</p>
          </div>
        </div>
        
        <div className="space-y-4 text-base leading-relaxed">
          <p>
            Ser mentor é assumir um <strong>papel de desenvolvimento humano e profissional</strong>. No Instituto Organizacionista, o mentor atua como um guia, um facilitador de crescimento e um agente de progresso.
          </p>
          <p>
            O propósito da mentoria é criar um <strong>espaço de aprendizado mútuo</strong>, onde o mentorado é incentivado a se conhecer, definir metas e agir com clareza e consistência.
          </p>
          <p>
            O mentor não apenas compartilha conhecimento — <strong>ele conduz uma jornada</strong>. Desde o primeiro contato, o papel é entender o perfil do mentorado, suas dores, objetivos e ritmo de aprendizado. Cada encontro é uma oportunidade de gerar percepção e evolução.
          </p>
          <div className="p-4 bg-white/10 rounded-lg mt-6">
            <p className="font-semibold">
              Esta relação é construída com base em confiança, escuta ativa e direcionamento estratégico. O mentor deve equilibrar <strong>empatia e autoridade</strong>, garantindo que o mentorado siga em constante movimento rumo ao progresso.
            </p>
          </div>
        </div>
      </div>

      {/* Fundamentos Organizacionistas */}
      <div className="card p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center">
            <FiHeart size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">2. Fundamentos Organizacionistas</h2>
            <p className="text-gray-600 dark:text-gray-400">Pilares que sustentam toda a metodologia</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            O Instituto Organizacionista se baseia em pilares que unem <strong>comportamento, desenvolvimento e propósito</strong>. Ser "organizacionista" é compreender que cada indivíduo faz parte de um sistema e que o progresso ocorre quando há ordem, clareza e compromisso.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div className="p-4 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2">Autoconhecimento</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">Entender quem se é e onde se quer chegar</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2">Responsabilidade</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">Assumir o próprio crescimento e ações</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2">Ação Contínua</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">Movimento constante rumo ao progresso</p>
            </div>
          </div>

          <p>
            Os fundamentos envolvem <strong>autoconhecimento, responsabilidade e ação contínua</strong>. Cada mentor e mentorado atua dentro de um processo estruturado, com fases bem definidas e objetivos claros.
          </p>

          <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-emerald-600 mt-6">
            <p className="font-semibold text-gray-900 dark:text-white">
              A filosofia organizacionista entende que o crescimento pessoal e profissional só é sustentável quando há <strong>organização interna</strong> e <strong>direcionamento externo</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Três Eixos */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          🎯 Os Três Eixos do Método
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6 border-l-4 border-emerald-500">
            <h3 className="text-xl font-bold mb-3 text-emerald-600 dark:text-emerald-400">
              1. Entrada
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Acolher</li>
              <li>• Diagnosticar</li>
              <li>• Inspirar</li>
            </ul>
          </div>

          <div className="card p-6 border-l-4 border-emerald-500">
            <h3 className="text-xl font-bold mb-3 text-emerald-600 dark:text-emerald-400">
              2. Transformação
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Desenvolver habilidades</li>
              <li>• Trabalhar mentalidade</li>
              <li>• Gerar resultados</li>
            </ul>
          </div>

          <div className="card p-6 border-l-4 border-green-500">
            <h3 className="text-xl font-bold mb-3 text-green-600 dark:text-green-400">
              3. Saída
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Consolidar autonomia</li>
              <li>• Vitrine profissional</li>
              <li>• Recompensas</li>
            </ul>
          </div>
        </div>
      </div>

      {/* As 6 Fases Detalhadas */}
      <div className="space-y-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          🧩 As 6 Fases Principais da Mentoria
        </h2>

        {/* Fase 1 */}
        <div className="card p-6 border-l-4 border-emerald-500">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">1</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Apresentação Inicial e Trilha Ignição
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 italic">
                "Onde tudo começa"
              </p>
            </div>
          </div>

          <div className="ml-16 space-y-4">
            <div>
              <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-2">Objetivos:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Conhecer o mentorado em profundidade (família, contexto, carreira, sonhos, dores)</li>
                <li>• Apresentar o Instituto, a visão de mercado e o plano da jornada</li>
                <li>• Construir o <strong>plano de voo</strong> (metas de curto, médio e longo prazo)</li>
                <li>• Criar <strong>conexão e confiança</strong></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-2">Práticas-Chave:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• <strong>Conhecendo Você</strong> → perguntas pessoais e profissionais</li>
                <li>• <strong>Comercial de 30 segundos</strong> → apresentação clara e persuasiva</li>
                <li>• <strong>Mapa do Projeto (Trello)</strong> → estruturar ideias, metas e desafios</li>
                <li>• <strong>Gamificação de Hábitos</strong> → estimular consistência e autogestão</li>
              </ul>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <p className="text-sm italic text-emerald-800 dark:text-emerald-300">
                <strong>Mentalidade do mentor:</strong><br/>
                "Estou apresentando a casa dos sonhos que vamos construir juntos."
              </p>
            </div>
          </div>
        </div>

        {/* Fase 2 */}
        <div className="card p-6 border-l-4 border-indigo-500">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">2</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Trilha Ignição + Habilidades Técnicas
              </h3>
            </div>
          </div>

          <div className="ml-16 space-y-4">
            <div>
              <h4 className="font-semibold text-indigo-600 dark:text-indigo-400 mb-2">Objetivo:</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Identificar e fortalecer as <strong>skills</strong> (técnicas e comportamentais) necessárias para a meta traçada.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-indigo-600 dark:text-indigo-400 mb-2">Ações:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Parear o que o mentorado sabe com o que o mercado exige</li>
                <li>• Personalizar a trilha de aprendizado</li>
                <li>• Ensinar <strong>autonomia</strong>: onde buscar informação, como estudar, como praticar</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Fase 3 */}
        <div className="card p-6 border-l-4 border-emerald-500">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">3</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Parear Mercado e Treinamentos Especiais
              </h3>
            </div>
          </div>

          <div className="ml-16 space-y-4">
            <div>
              <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-2">Objetivo:</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Conectar o mentorado ao <strong>mercado real</strong>.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-2">Atividades:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Pesquisar tendências e demandas da área</li>
                <li>• Entender o público-alvo, preços e diferenciais</li>
                <li>• Desenvolver habilidades de apresentação e negociação</li>
                <li>• Fixar compromissos e acompanhar performance</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-2">Ferramenta Central:</h4>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Pareamento de Skills</strong> - Perguntas que o mentor guia:
              </p>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300 mt-2">
                <li>• Quais skills o mercado mais deseja?</li>
                <li>• Quais serviços/produtos estão em alta?</li>
                <li>• Quem é o público ideal?</li>
                <li>• Quanto se cobra por isso?</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Fase 4 */}
        <div className="card p-6 border-l-4 border-pink-500">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">4</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Criar a Vitrine do Projeto
              </h3>
            </div>
          </div>

          <div className="ml-16 space-y-4">
            <div>
              <h4 className="font-semibold text-pink-600 dark:text-pink-400 mb-2">Objetivo:</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Posicionar o mentorado no mercado.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-pink-600 dark:text-pink-400 mb-2">Ações Práticas:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Montar portfólio online (LinkedIn, Upwork, site)</li>
                <li>• Criar textos de apresentação e títulos fortes</li>
                <li>• Montar cases, depoimentos e provas sociais</li>
                <li>• Ajudar o mentorado a comunicar <strong>valor</strong> e não só habilidade</li>
              </ul>
            </div>

            <div className="p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg border border-pink-200 dark:border-pink-800">
              <p className="text-sm italic text-pink-800 dark:text-pink-300">
                "A vitrine não é o que você sabe fazer, mas o que o mercado percebe que você pode entregar."
              </p>
            </div>
          </div>
        </div>

        {/* Fase 5 */}
        <div className="card p-6 border-l-4 border-teal-500">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">5</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Mínimo Viável do Produto (MVP)
              </h3>
            </div>
          </div>

          <div className="ml-16 space-y-4">
            <div>
              <h4 className="font-semibold text-teal-600 dark:text-teal-400 mb-2">Objetivo:</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Transformar aprendizado em <strong>entrega real</strong>.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-teal-600 dark:text-teal-400 mb-2">Ações:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Definir <strong>KPI's</strong> (indicadores de performance)</li>
                <li>• Criar um projeto real, funcional, simples — mas tangível</li>
                <li>• Aplicar metodologias ágeis (Kanban, Scrum, gestão de tarefas)</li>
                <li>• Inserir treinamentos técnicos (programação web, templates, automações)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Fase 6 */}
        <div className="card p-6 border-l-4 border-green-500">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">6</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Divulgação e Nova Tração
              </h3>
            </div>
          </div>

          <div className="ml-16 space-y-4">
            <div>
              <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">Objetivo:</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Gerar <strong>resultados e oportunidades reais</strong>.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">Ações:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Monitorar resultados e apresentar <strong>relatórios de impacto</strong></li>
                <li>• Ensinar estratégias de marketing pessoal, funil de vendas e empreendedorismo</li>
                <li>• Introduzir o uso da <strong>Inteligência Artificial</strong> como diferencial</li>
                <li>• Ajudar o mentorado a conseguir contratos, freelas ou recolocações</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bushido 3.0 */}
      <div className="card p-8 mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
            <FiHeart size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
              🔱 Bushido 3.0
            </h2>
            <p className="text-emerald-700 dark:text-emerald-400">O Eixo de Mentalidade</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <strong>Essa parte é o coração filosófico do método.</strong><br/>
            Mostra que a verdadeira performance vem do equilíbrio entre:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {['Espiritualidade', 'Emoções', 'Pensamentos', 'Ações', 'Desejos', 'Sensações'].map((item, idx) => (
              <div key={idx} className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3">Código de Conduta:</h4>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• <strong>Obediência</strong> (disciplina com o processo)</li>
                <li>• <strong>Relacionamento</strong> (com mentor e consigo mesmo)</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3">Ferramentas:</h4>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Esforço</li>
                <li>• Capacidade</li>
                <li>• Superação</li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3">Escala de Resultados:</h4>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className="w-32 text-right text-sm font-medium text-green-600">100% →</div>
                <div className="flex-1 p-2 bg-green-100 dark:bg-green-900/30 rounded-lg border-l-4 border-green-500">
                  <span className="font-bold text-green-700 dark:text-green-400">ÊXITO</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 text-right text-sm font-medium text-emerald-600">90% →</div>
                <div className="flex-1 p-2 bg-white dark:bg-gray-800/20 rounded-lg">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">EXCELÊNCIA</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 text-right text-sm font-medium text-emerald-600">80% →</div>
                <div className="flex-1 p-2 bg-white dark:bg-gray-800 rounded-lg">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">ACIMA DA MÉDIA</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 text-right text-sm font-medium text-gray-600">50% →</div>
                <div className="flex-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">MEDÍOCRE</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 text-right text-sm font-medium text-red-600">10% →</div>
                <div className="flex-1 p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <span className="text-red-600 dark:text-red-400">FRACASSO</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-emerald-200 dark:border-emerald-700 mt-4">
            <p className="text-sm text-emerald-900 dark:text-emerald-300">
              <strong>O mentor ajuda o mentorado a transitar nesses níveis,</strong> transformando aprendizado em resultado e recompensa.
            </p>
          </div>
        </div>
      </div>

      {/* Papel do Mentor */}
      <div className="card p-8 mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-lg">
            <FiUsers size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
              🧗‍♂️ O Papel do Mentor
            </h2>
            <p className="text-emerald-700 dark:text-emerald-400">A Lição Central do Manual</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Apresenta o caminho</strong> (visão e método)
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Personaliza a trilha</strong> (diagnóstico e plano de ação)
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Cria desafios e cobra resultados</strong> (autoridade + empatia)
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Forma autonomia</strong> (ensina o mentorado a aprender)
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Desperta propósito</strong> (alinha profissional e pessoal)
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Celebra e reconhece</strong> a evolução
            </p>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl mt-6">
          <p className="text-xl font-bold text-center leading-relaxed">
            "Ser mentor não é ensinar tudo, é guiar alguém a descobrir e conquistar o próprio caminho."
          </p>
        </div>
      </div>

      {/* Trilha do Desenvolvedor da Luz */}
      <div className="card p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
            <FiAward size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
              ⚔️ A Mentoria Como Transformação
            </h2>
            <p className="text-emerald-700 dark:text-emerald-400">Trilha do Desenvolvedor da Luz</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            O Instituto chama de <strong>Trilha do Desenvolvedor da Luz</strong>, pois quer unir <strong>técnica e consciência</strong> — a pessoa se desenvolve como profissional e como ser humano.
          </p>
          
          <p>
            É a ideia de que o <strong>sucesso profissional</strong> só é sustentável quando vem com <strong>autoconhecimento, disciplina e propósito</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg text-center">
              <h4 className="font-bold text-emerald-800 dark:text-emerald-400 mb-2">Técnica</h4>
              <p className="text-sm text-emerald-700 dark:text-emerald-300">Habilidades profissionais</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg text-center">
              <h4 className="font-bold text-amber-800 dark:text-amber-400 mb-2">Consciência</h4>
              <p className="text-sm text-amber-700 dark:text-amber-300">Autoconhecimento</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg text-center">
              <h4 className="font-bold text-teal-800 dark:text-teal-400 mb-2">Propósito</h4>
              <p className="text-sm text-teal-700 dark:text-teal-300">Alinhamento de vida</p>
            </div>
          </div>
        </div>
      </div>

      {/* Como Conduzir Tópicos */}
      <div className="card p-8 mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gray-800 dark:bg-gray-700 rounded-2xl flex items-center justify-center">
            <FiMessageSquare size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Como Conduzir Tópicos e Conversas</h2>
            <p className="text-gray-600 dark:text-gray-400">Estrutura para guiar diálogos efetivos</p>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            O mentor deve saber como conduzir um tópico de forma estruturada. Esta técnica se aplica tanto em conversas quanto em materiais que você criar:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-emerald-600">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold">1</span>
                Início
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                <strong>Contextualiza e desperta atenção.</strong>
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Apresenta a ideia principal sem entrar em detalhes ainda.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-emerald-600">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold">2</span>
                Meio
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                <strong>Aprofunda no conteúdo.</strong>
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Aplicando exemplos, técnicas e argumentos concretos.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-emerald-600">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold">3</span>
                Fim
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                <strong>Fecha com conclusão prática.</strong>
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Síntese ou reflexão que consolida o aprendizado.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-emerald-600">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold">4</span>
                Transição
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                <strong>Conecta ao próximo assunto.</strong>
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Mantém a fluidez da conversa sem quebrar o ritmo.
              </p>
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800 mt-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Durante as mentorias, o mentor deve:</h4>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Fazer <strong>leitura das dores</strong> do mentorado</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span><strong>Parear skills e metas</strong> de carreira com os objetivos da mentoria</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Criar <strong>compromissos reais</strong> — definir prazos, desafios e metas semanais</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Deixar a conversa <strong>fluir naturalmente</strong>, dando espaço para o mentorado se expressar</span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gray-800 text-white rounded-lg">
            <p className="text-center italic">
              "O equilíbrio está em permitir o diálogo sem perder a direção. Comunicação assertiva, empatia e ritmo são essenciais."
            </p>
          </div>
        </div>
      </div>

      {/* Primeiras 2 Semanas */}
      <div className="card p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center">
            <FiUsers size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">As Primeiras 2 Semanas</h2>
            <p className="text-gray-600 dark:text-gray-400">Conhecendo o Mentorado</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            O processo começa nas <strong>duas primeiras semanas</strong>, com o momento de estabelecer vínculo, identificar o perfil, escutar metas e entender o que o mentorado busca.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div className="p-5 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3">Etapa 1: Venda e Apresentação</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                O mentor conduz o mentorado a apresentar quem é, o que busca e como se posiciona. É o momento de criar o <strong>Comercial de 30 Segundos</strong> e definir claramente sua identidade profissional.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3">Etapa 2: Após a Venda</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                O mentorado entra em sua <strong>trilha personalizada</strong>. Foco no tempo de adaptação, entendimento das dores e <strong>pareamento de skills</strong> entre mentor e mentorado.
              </p>
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-emerald-600">
            <p className="font-semibold text-gray-900 dark:text-white">
              Cada pessoa tem um ritmo. O mentor precisa reconhecer o <strong>tempo e o estilo de aprendizado</strong> de cada mentorado, ajustando sua condução conforme necessário.
            </p>
          </div>
        </div>
      </div>

      {/* Método e Ferramentas (IA) */}
      <div className="card p-8 mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center">
            <FiTarget size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Método e Ferramentas</h2>
            <p className="text-gray-600 dark:text-gray-400">Tecnologia como aliada do desenvolvimento</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            O Instituto Organizacionista valoriza o <strong>uso inteligente da tecnologia</strong> como aliada do desenvolvimento humano.
          </p>

          <div className="p-5 bg-white dark:bg-gray-800 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
              <FiTarget size={18} />
              Inteligência Artificial como Ferramenta
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              O mentor pode utilizar ferramentas como a <strong>IA do Cursor</strong> para capturar contextos, gerar insights e enviar ao GPT, obtendo análises mais profundas, materiais de apoio ou ideias para evolução do mentorado.
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              A <strong>@goshDev</strong> (IA exclusiva do Instituto) oferece suporte ilimitado para dúvidas técnicas e de carreira, funcionando como assistente virtual personalizado.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <p className="font-semibold text-gray-900 dark:text-white">
              ⚠️ Importante: Essas ferramentas <strong>não substituem o mentor</strong> — elas ampliam sua capacidade de análise e personalização. A tecnologia deve ser usada como extensão da visão estratégica do mentor, nunca como atalho.
            </p>
          </div>
        </div>
      </div>

      {/* Encerramento e Transição */}
      <div className="card p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gray-800 dark:bg-gray-700 rounded-2xl flex items-center justify-center">
            <FiAward size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Encerramento e Transição</h2>
            <p className="text-gray-600 dark:text-gray-400">Como concluir ciclos com consciência</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            Encerrar uma mentoria é <strong>reconhecer o progresso</strong> e preparar o mentorado para caminhar com autonomia.
          </p>

          <div className="p-5 bg-white dark:bg-gray-800 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">O mentor deve:</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Revisar as <strong>metas alcançadas</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Reforçar os <strong>aprendizados</strong> principais</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Discutir os <strong>próximos passos</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span><strong>Celebrar conquistas</strong> e reconhecer evolução</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
                <span>Indicar <strong>novas direções</strong> para crescimento contínuo</span>
              </li>
            </ul>
          </div>

          <p>
            A transição deve ser leve, mostrando que o <strong>fim de um ciclo é, na verdade, o início de outro estágio</strong> de crescimento.
          </p>

          <div className="p-5 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <p className="font-semibold text-gray-900 dark:text-white">
              O papel do mentor não termina — ele se transforma. O verdadeiro impacto está em ver o mentorado <strong>aplicando o que aprendeu e inspirando outros</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Transição Narrativa */}
      <div className="card p-6 mb-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Transforme teoria em prática</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Registre os principais aprendizados em <span className="font-semibold text-emerald-700 dark:text-emerald-300">Meu Conhecimento</span> e prepare os próximos encontros no painel de cada mentorado.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/conhecimento"
              className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold shadow-md hover:bg-emerald-800 transition-colors"
            >
              Atualizar Conhecimento
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-lg border border-emerald-600 text-emerald-600 dark:text-emerald-400 text-sm font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
            >
              Ir para Home
            </Link>
          </div>
        </div>
      </div>

      {/* Footer - Citação Final */}
      <div className="card p-8 text-center gradient-brand text-white">
        <FiAward size={48} className="mx-auto mb-4 opacity-80" />
        <blockquote className="text-2xl font-bold mb-4 leading-relaxed">
          "Acompanhamento e compromissos são as chaves para destravar o potencial do mentorado"
        </blockquote>
        <p className="text-emerald-100">
          — Manual do Mentor, Instituto Organizacionista
        </p>
        <p className="text-sm text-emerald-200 mt-4">
          Por Milton Bolonha
        </p>
      </div>
    </DashboardLayout>
  );
}


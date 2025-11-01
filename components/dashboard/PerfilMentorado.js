import { useState } from 'react';
import { FiEdit2, FiSave, FiX, FiUser, FiTarget, FiAlertCircle, FiMessageSquare } from 'react-icons/fi';

export default function PerfilMentorado({ mentorado, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [perfil, setPerfil] = useState({
    dor: mentorado.perfil?.dor || '',
    metaCurtoPrazo: mentorado.perfil?.metaCurtoPrazo || '',
    metaMedioPrazo: mentorado.perfil?.metaMedioPrazo || '',
    metaLongoPrazo: mentorado.perfil?.metaLongoPrazo || '',
    habilidadesAtuais: mentorado.perfil?.habilidadesAtuais || '',
    situacaoAtual: mentorado.perfil?.situacaoAtual || '',
    comercialSkills: mentorado.perfil?.comercialSkills || '',
    textoLinkedIn: mentorado.perfil?.textoLinkedIn || '',
    textoInstagram: mentorado.perfil?.textoInstagram || '',
    referenciasExemplos: mentorado.perfil?.referenciasExemplos || '',
    skillsNecessarias: mentorado.perfil?.skillsNecessarias || '',
    skillsQueTemAtual: mentorado.perfil?.skillsQueTemAtual || '',
    skillsParaDesenvolverPrioridade: mentorado.perfil?.skillsParaDesenvolverPrioridade || ''
  });

  const handleSave = () => {
    onUpdate(mentorado.id, { perfil });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setPerfil({
      dor: mentorado.perfil?.dor || '',
      metaCurtoPrazo: mentorado.perfil?.metaCurtoPrazo || '',
      metaMedioPrazo: mentorado.perfil?.metaMedioPrazo || '',
      metaLongoPrazo: mentorado.perfil?.metaLongoPrazo || '',
      habilidadesAtuais: mentorado.perfil?.habilidadesAtuais || '',
      situacaoAtual: mentorado.perfil?.situacaoAtual || '',
      comercialSkills: mentorado.perfil?.comercialSkills || '',
      textoLinkedIn: mentorado.perfil?.textoLinkedIn || '',
      textoInstagram: mentorado.perfil?.textoInstagram || '',
      referenciasExemplos: mentorado.perfil?.referenciasExemplos || '',
      skillsNecessarias: mentorado.perfil?.skillsNecessarias || '',
      skillsQueTemAtual: mentorado.perfil?.skillsQueTemAtual || '',
      skillsParaDesenvolverPrioridade: mentorado.perfil?.skillsParaDesenvolverPrioridade || ''
    });
    setIsEditing(false);
  };

  const temPerfil = mentorado.perfil && (
    mentorado.perfil.dor || 
    mentorado.perfil.metaCurtoPrazo || 
    mentorado.perfil.metaMedioPrazo || 
    mentorado.perfil.metaLongoPrazo
  );

  return (
      <div className="card p-6 mb-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center">
            <FiUser size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Conhecendo Você</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Informações essenciais do mentorado
            </p>
          </div>
        </div>
        
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="btn btn-outline btn-sm flex items-center gap-2"
          >
            <FiEdit2 size={16} />
            {temPerfil ? 'Editar' : 'Preencher'}
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-semibold text-sm flex items-center gap-2"
            >
              <FiX size={16} />
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="btn btn-primary btn-sm flex items-center gap-2"
            >
              <FiSave size={16} />
              Salvar
            </button>
          </div>
        )}
      </div>

      {/* Conteúdo */}
      {!isEditing ? (
        // Visualização
        <div className="space-y-4">
          {!temPerfil ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAlertCircle className="text-gray-400" size={40} />
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Ainda não há informações preenchidas
              </p>
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-primary flex items-center gap-2 mx-auto"
              >
                <FiEdit2 size={18} />
                Preencher Agora
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Dor/Desafio */}
              {perfil.dor && (
                <div className="lg:col-span-2 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-start gap-3">
                    <FiAlertCircle className="text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" size={20} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">
                        Dor/Desafio Principal
                      </h3>
                      <p className="text-sm text-red-800 dark:text-red-300 whitespace-pre-wrap">
                        {perfil.dor}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Situação Atual */}
              {perfil.situacaoAtual && (
                <div className="lg:col-span-2 p-4 bg-white dark:bg-gray-800 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <h3 className="font-semibold text-emerald-900 dark:text-emerald-300 mb-2">
                    Situação Atual
                  </h3>
                  <p className="text-sm text-emerald-800 dark:text-emerald-300 whitespace-pre-wrap">
                    {perfil.situacaoAtual}
                  </p>
                </div>
              )}

              {/* Habilidades Atuais */}
              {perfil.habilidadesAtuais && (
                <div className="lg:col-span-2 p-4 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <h3 className="font-semibold text-emerald-900 dark:text-emerald-300 mb-2">
                    Habilidades Atuais
                  </h3>
                  <p className="text-sm text-emerald-800 dark:text-emerald-300 whitespace-pre-wrap">
                    {perfil.habilidadesAtuais}
                  </p>
                </div>
              )}

              {/* Metas */}
              {perfil.metaCurtoPrazo && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-start gap-2 mb-2">
                    <FiTarget className="text-green-600 dark:text-green-400 mt-0.5" size={18} />
                    <h3 className="font-semibold text-green-900 dark:text-green-300">
                      Meta Curto Prazo (1-3 meses)
                    </h3>
                  </div>
                  <p className="text-sm text-green-800 dark:text-green-300 whitespace-pre-wrap">
                    {perfil.metaCurtoPrazo}
                  </p>
                </div>
              )}

              {perfil.metaMedioPrazo && (
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <div className="flex items-start gap-2 mb-2">
                    <FiTarget className="text-yellow-600 dark:text-yellow-400 mt-0.5" size={18} />
                    <h3 className="font-semibold text-yellow-900 dark:text-yellow-300">
                      Meta Médio Prazo (3-6 meses)
                    </h3>
                  </div>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300 whitespace-pre-wrap">
                    {perfil.metaMedioPrazo}
                  </p>
                </div>
              )}

              {perfil.metaLongoPrazo && (
                <div className="lg:col-span-2 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                  <div className="flex items-start gap-2 mb-2">
                    <FiTarget className="text-indigo-600 dark:text-indigo-400 mt-0.5" size={18} />
                    <h3 className="font-semibold text-indigo-900 dark:text-indigo-300">
                      Meta Longo Prazo (6-12 meses)
                    </h3>
                  </div>
                  <p className="text-sm text-indigo-800 dark:text-indigo-300 whitespace-pre-wrap">
                    {perfil.metaLongoPrazo}
                  </p>
                </div>
              )}

              {/* Comercial de Skills */}
              {perfil.comercialSkills && (
                <div className="lg:col-span-2 p-4 bg-white dark:bg-gray-800/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <FiMessageSquare size={18} className="text-emerald-600" />
                    Comercial de Skills (30 segundos)
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap italic">
                    "{perfil.comercialSkills}"
                  </p>
                </div>
              )}

              {/* Textos Redes Sociais */}
              {perfil.textoLinkedIn && (
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <FiFileText size={16} className="text-emerald-600" />
                    Texto LinkedIn
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {perfil.textoLinkedIn}
                  </p>
                </div>
              )}

              {perfil.textoInstagram && (
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <FiFileText size={16} className="text-emerald-600" />
                    Bio Instagram/Redes
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {perfil.textoInstagram}
                  </p>
                </div>
              )}

              {/* Referências */}
              {perfil.referenciasExemplos && (
                <div className="lg:col-span-2 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <FiTarget size={16} className="text-emerald-600" />
                    Referências/Exemplos para Seguir
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {perfil.referenciasExemplos}
                  </p>
                </div>
              )}

              {/* Pareamento de Skills */}
              {(perfil.skillsNecessarias || perfil.skillsQueTemAtual || perfil.skillsParaDesenvolverPrioridade) && (
                <div className="lg:col-span-2 p-5 bg-white dark:bg-gray-800/20 rounded-lg border-2 border-emerald-200 dark:border-emerald-800">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-lg flex items-center gap-2">
                    <FiTarget size={20} className="text-emerald-600" />
                    Pareamento de Skills
                  </h3>
                  
                  <div className="space-y-4">
                    {perfil.skillsNecessarias && (
                      <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm flex items-center gap-2">
                          <FiCheckCircle size={14} className="text-emerald-600" />
                          Skills Necessárias (para atingir objetivo):
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                          {perfil.skillsNecessarias}
                        </p>
                      </div>
                    )}

                    {perfil.skillsQueTemAtual && (
                      <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm flex items-center gap-2">
                          <FiCheckCircle size={14} className="text-green-600" />
                          Skills que JÁ TEM:
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                          {perfil.skillsQueTemAtual}
                        </p>
                      </div>
                    )}

                    {perfil.skillsParaDesenvolverPrioridade && (
                      <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm flex items-center gap-2">
                          <FiTarget size={14} className="text-emerald-600" />
                          Skills para Desenvolver (PRIORIDADE):
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                          {perfil.skillsParaDesenvolverPrioridade}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        // Edição
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiAlertCircle size={16} className="text-red-600" />
              Qual a principal DOR/DESAFIO do mentorado?
            </label>
            <textarea
              value={perfil.dor}
              onChange={(e) => setPerfil({ ...perfil, dor: e.target.value })}
              className="textarea"
              rows="3"
              placeholder="Ex: Está desempregado há 6 meses e precisa urgentemente de uma fonte de renda..."
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              O problema principal que ele quer resolver
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiTarget size={16} className="text-emerald-600" />
              Situação Atual (Carreira/Vida)
            </label>
            <textarea
              value={perfil.situacaoAtual}
              onChange={(e) => setPerfil({ ...perfil, situacaoAtual: e.target.value })}
              className="textarea"
              rows="3"
              placeholder="Ex: Trabalhando como freelancer, mas renda instável. Formado em Ciência da Computação..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              💪 Habilidades/Experiências Atuais
            </label>
            <textarea
              value={perfil.habilidadesAtuais}
              onChange={(e) => setPerfil({ ...perfil, habilidadesAtuais: e.target.value })}
              className="textarea"
              rows="2"
              placeholder="Ex: Python intermediário, Excel avançado, inglês básico..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                🎯 Meta CURTO Prazo (1-3 meses)
              </label>
              <textarea
                value={perfil.metaCurtoPrazo}
                onChange={(e) => setPerfil({ ...perfil, metaCurtoPrazo: e.target.value })}
                className="textarea"
                rows="3"
                placeholder="Ex: Conseguir primeiro cliente freelancer e faturar R$ 2.000"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                🎯 Meta MÉDIO Prazo (3-6 meses)
              </label>
              <textarea
                value={perfil.metaMedioPrazo}
                onChange={(e) => setPerfil({ ...perfil, metaMedioPrazo: e.target.value })}
                className="textarea"
                rows="3"
                placeholder="Ex: Ter 5 clientes recorrentes e faturar R$ 5.000/mês"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              🎯 Meta LONGO Prazo (6-12 meses)
            </label>
            <textarea
              value={perfil.metaLongoPrazo}
              onChange={(e) => setPerfil({ ...perfil, metaLongoPrazo: e.target.value })}
              className="textarea"
              rows="3"
              placeholder="Ex: Trabalhar remoto para empresa internacional ganhando $3.000 USD"
            />
          </div>

          {/* Divisor */}
          <div className="border-t-2 border-gray-300 dark:border-gray-600 pt-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FiMessageSquare size={20} className="text-emerald-600" />
              Comunicação e Posicionamento
            </h3>
          </div>

          {/* Comercial de Skills */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiMessageSquare size={16} className="text-emerald-600" />
              Comercial de Skills (30 segundos)
            </label>
            <textarea
              value={perfil.comercialSkills}
              onChange={(e) => setPerfil({ ...perfil, comercialSkills: e.target.value })}
              className="textarea"
              rows="4"
              placeholder="Ex: 'Sou desenvolvedor Python com 3 anos de experiência em automação. Já ajudei 15 empresas a reduzirem custos em 40% automatizando processos. Especialista em web scraping e APIs.'"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Como o mentorado se apresentaria em 30 segundos para um cliente ou recrutador
            </p>
          </div>

          {/* Textos Redes Sociais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                <FiFileText size={16} className="text-emerald-600" />
                Texto/Bio LinkedIn
              </label>
              <textarea
                value={perfil.textoLinkedIn}
                onChange={(e) => setPerfil({ ...perfil, textoLinkedIn: e.target.value })}
                className="textarea"
                rows="5"
                placeholder="Ex: Desenvolvedor Python | Automação de Processos | Ajudando empresas a economizar tempo e dinheiro com soluções inteligentes 🚀"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                <FiFileText size={16} className="text-emerald-600" />
                Bio Instagram/Redes Sociais
              </label>
              <textarea
                value={perfil.textoInstagram}
                onChange={(e) => setPerfil({ ...perfil, textoInstagram: e.target.value })}
                className="textarea"
                rows="5"
                placeholder="Ex: 💻 Dev Python | 🤖 Automação | 🌎 Freelancer Internacional | Transformando ideias em código"
              />
            </div>
          </div>

          {/* Referências */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiTarget size={16} className="text-emerald-600" />
              Referências/Exemplos para Seguir
            </label>
            <textarea
              value={perfil.referenciasExemplos}
              onChange={(e) => setPerfil({ ...perfil, referenciasExemplos: e.target.value })}
              className="textarea"
              rows="4"
              placeholder="Ex: Perfis no LinkedIn: @fulano (dev freelancer), @ciclano (posicionamento)&#10;Canais YouTube: Tech com Fulano&#10;Pessoas/empresas como referência de posicionamento"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Pessoas, perfis ou empresas que o mentorado pode estudar e usar como inspiração
            </p>
          </div>

          {/* Divisor */}
          <div className="border-t-2 border-gray-300 dark:border-gray-600 pt-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FiTarget size={20} className="text-emerald-600" />
              Pareamento de Skills
            </h3>
          </div>

          {/* Skills Necessárias */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiCheckCircle size={16} className="text-emerald-600" />
              Skills NECESSÁRIAS (para atingir o objetivo)
            </label>
            <textarea
              value={perfil.skillsNecessarias}
              onChange={(e) => setPerfil({ ...perfil, skillsNecessarias: e.target.value })}
              className="textarea"
              rows="4"
              placeholder="Ex:&#10;- Python avançado&#10;- React básico&#10;- Inglês intermediário&#10;- SQL&#10;- Git/GitHub&#10;- APIs REST"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Liste todas as skills necessárias para o mentorado atingir seu objetivo
            </p>
          </div>

          {/* Skills que TEM */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiCheckCircle size={16} className="text-green-600" />
              Skills que JÁ TEM (atualmente)
            </label>
            <textarea
              value={perfil.skillsQueTemAtual}
              onChange={(e) => setPerfil({ ...perfil, skillsQueTemAtual: e.target.value })}
              className="textarea"
              rows="4"
              placeholder="Ex:&#10;- Python intermediário ✓&#10;- SQL básico ✓&#10;- Git básico ✓&#10;- Inglês básico ✓"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Das skills necessárias, quais o mentorado JÁ possui (mesmo que em nível básico)
            </p>
          </div>

          {/* Skills para Desenvolver PRIORIDADE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FiTarget size={16} className="text-emerald-600" />
              Skills para Desenvolver (PRIORIDADE)
            </label>
            <textarea
              value={perfil.skillsParaDesenvolverPrioridade}
              onChange={(e) => setPerfil({ ...perfil, skillsParaDesenvolverPrioridade: e.target.value })}
              className="textarea"
              rows="4"
              placeholder="Ex:&#10;1. Python avançado (evoluir de intermediário) - URGENTE&#10;2. React básico (começar do zero) - ALTA&#10;3. Inglês intermediário (evoluir) - MÉDIA&#10;4. APIs REST (aprender) - MÉDIA"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              GAP de skills: o que falta desenvolver, em ordem de prioridade
            </p>
          </div>
        </div>
      )}
    </div>
  );
}


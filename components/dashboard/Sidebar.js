import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiHome, FiUsers, FiBook, FiChevronDown, FiChevronRight, FiMenu } from 'react-icons/fi';
import { getMentorados } from '@/lib/storage';

export default function Sidebar({ isOpen, onClose, onExpandChange }) {
  const router = useRouter();
  const [mentorados, setMentorados] = useState([]);
  const [mentoradosOpen, setMentoradosOpen] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  // Notifica o parent quando a sidebar expande/recolhe
  useEffect(() => {
    if (onExpandChange) {
      onExpandChange(isExpanded);
    }
  }, [isExpanded, onExpandChange]);

  useEffect(() => {
    setMentorados(getMentorados());
  }, [router.asPath]); // Recarrega quando muda de página

  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      {/* Overlay Mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed top-0 left-0 h-screen
          ${isExpanded ? 'w-64' : 'w-16'} bg-black text-white
          ${isExpanded ? 'p-6' : 'px-1 py-6'} border-r border-gray-800 shadow-2xl z-[90]
          flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        style={{
          transition: 'width 400ms ease-in-out, padding 400ms ease-in-out'
        }}
      >
        {/* Botão Toggle no Topo */}
        <div className={`flex items-center ${isExpanded ? 'justify-between px-2' : 'justify-center'} mb-8 flex-shrink-0`}>
          {isExpanded && (
            <h2 className="text-base font-bold text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text whitespace-nowrap tracking-wide">
              Painel do Mentor
            </h2>
          )}
          <button
            onClick={toggleSidebar}
            className="p-2.5 hover:bg-gray-800/60 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
            title={isExpanded ? 'Fechar menu' : 'Abrir menu'}
          >
            <FiMenu size={22} className="text-white" />
          </button>
        </div>

        <nav className="space-y-2 overflow-y-auto custom-scrollbar flex-1" style={{minHeight: 0}}>
          {/* Home */}
          <Link
            href="/"
            onClick={(e) => {
              if (!isExpanded) {
                e.preventDefault();
                return;
              }
              onClose?.();
            }}
            className={`
              group flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 overflow-hidden
              ${router.pathname === '/'
                ? 'bg-emerald-700 text-white shadow-lg'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }
              ${!isExpanded ? 'cursor-default' : 'cursor-pointer'}
            `}
            title={!isExpanded ? 'Recursos' : ''}
          >
            <FiHome size={20} className="flex-shrink-0" />
            <span className={`font-medium whitespace-nowrap transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>Recursos</span>
          </Link>

          {/* Meu Conhecimento */}
          <Link
            href="/conhecimento"
            onClick={(e) => {
              if (!isExpanded) {
                e.preventDefault();
                return;
              }
              onClose?.();
            }}
            className={`
              group flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 overflow-hidden
              ${router.pathname === '/conhecimento'
                ? 'bg-emerald-700 text-white shadow-lg'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }
              ${!isExpanded ? 'cursor-default' : 'cursor-pointer'}
            `}
            title={!isExpanded ? 'Conhecimento' : ''}
          >
            <FiBook size={20} className="flex-shrink-0" />
            <span className={`font-medium whitespace-nowrap transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>Conhecimento</span>
          </Link>

          {/* Divisor */}
          <div className="border-t border-gray-700 my-4"></div>

          {/* Mentorados - Expansível */}
          <div>
            <button
              onClick={(e) => {
                if (!isExpanded) {
                  e.preventDefault();
                  return;
                }
                setMentoradosOpen(!mentoradosOpen);
              }}
              className={`w-full group flex items-center justify-between px-4 py-3 rounded-xl transition-colors duration-200 text-gray-400 hover:bg-gray-800/50 hover:text-white ${!isExpanded ? 'cursor-default' : 'cursor-pointer'}`}
              title={!isExpanded ? `Mentorados (${mentorados.length})` : ''}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <FiUsers size={20} className="flex-shrink-0" />
                <span className={`font-medium whitespace-nowrap transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
                  Mentorados ({mentorados.length})
                </span>
              </div>
              <div className={`transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
                {mentoradosOpen ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
              </div>
            </button>

            {/* Lista de Mentorados */}
            <div 
              className={`mt-1 ml-4 pl-4 border-l-2 border-gray-700 space-y-1 overflow-hidden transition-all duration-300 ${
                mentoradosOpen && isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              {mentorados.length === 0 ? (
                <p className="text-xs text-gray-500 py-2 px-4">Nenhum mentorado ainda</p>
              ) : (
                mentorados.map((mentorado) => (
                  <Link
                    key={mentorado.id}
                    href={`/mentorado/${mentorado.id}`}
                    onClick={(e) => {
                      if (!isExpanded) {
                        e.preventDefault();
                        return;
                      }
                      onClose?.();
                    }}
                    className={`
                      block px-4 py-2 rounded-lg text-sm transition-colors truncate
                      ${router.asPath === `/mentorado/${mentorado.id}`
                        ? 'bg-emerald-600/20 text-emerald-400 font-medium'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/30'
                      }
                    `}
                    title={mentorado.nome}
                  >
                    {mentorado.nome}
                  </Link>
                ))
              )}
            </div>
          </div>
        </nav>

        {/* Divisor separando a navegação principal do Manual */}
        <div className="border-t border-gray-700 my-4 flex-shrink-0"></div>

        {/* Manual do Mentor - Fixado no fundo */}
        <div className="flex-shrink-0 pb-2">
          <Link
            href="/manual"
            onClick={(e) => {
              if (!isExpanded) {
                e.preventDefault();
                return;
              }
              onClose?.();
            }}
            className={`
              group flex items-center ${isExpanded ? 'gap-3 px-4' : 'justify-center px-1'} py-3 rounded-xl transition-colors duration-200
              ${router.pathname === '/manual'
                ? 'bg-emerald-700 text-white shadow-lg'
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }
              ${!isExpanded ? 'cursor-default' : 'cursor-pointer'}
            `}
            title={!isExpanded ? 'Manual do Mentor' : ''}
          >
            <FiBook size={20} className="flex-shrink-0" />
            {isExpanded && <span className="font-medium">Manual do Mentor</span>}
          </Link>
        </div>
      </aside>
    </>
  );
}


import Link from 'next/link';
import { FiUser, FiClock, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

export default function MentoradoCard({ mentorado }) {
  const fasesConcluidas = mentorado.fases.filter(f => f.concluida).length;
  const progresso = (fasesConcluidas / 6) * 100;
  const faseAtual = mentorado.fases.findIndex(f => !f.concluida) + 1 || 6;

  return (
    <Link href={`/mentorado/${mentorado.id}`}>
      <div className="card-interactive p-6 group animate-fade-in">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-xl">
                  {mentorado.nome.charAt(0).toUpperCase()}
                </span>
              </div>
              {progresso === 100 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <FiCheckCircle size={12} className="text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
              {mentorado.nome}
            </h3>
              {mentorado.email && (
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                  {mentorado.email}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-1 ml-2">
            <div className="badge badge-info flex items-center gap-1">
              <FiClock size={12} />
              Fase {faseAtual}/6
            </div>
            <FiArrowRight className="text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
          </div>
        </div>

        {/* Barra de Progresso Melhorada */}
        <div className="mb-4">
          <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
            <span>Progresso Geral</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              {Math.round(progresso)}%
            </span>
          </div>
          <div className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progresso}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Info Adicional Melhorada */}
        <div className="flex items-center justify-between text-sm pt-3 border-t border-gray-100 dark:border-gray-700">
          <span className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <FiCheckCircle size={16} className={fasesConcluidas > 0 ? "text-green-500" : "text-gray-400"} />
            <span className="font-medium">{fasesConcluidas}/6 completas</span>
          </span>
          {progresso === 100 && (
            <span className="badge badge-success flex items-center gap-1">
              <FiCheckCircle size={12} />
              Concluído
            </span>
          )}
          {progresso > 0 && progresso < 100 && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              Em progresso
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}


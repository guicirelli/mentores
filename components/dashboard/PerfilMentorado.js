import { useState, useEffect } from 'react';
import { FiEdit2, FiUser } from 'react-icons/fi';

export default function PerfilMentorado({ mentorado, onUpdate }) {
  const [showEscrita, setShowEscrita] = useState(false);
  const [perfilTemp, setPerfilTemp] = useState(mentorado.perfilTexto || '');

  // Sincroniza quando o mentorado é atualizado
  useEffect(() => {
    setPerfilTemp(mentorado.perfilTexto || '');
    // Se já tem conteúdo, mostrar automaticamente
    if (mentorado.perfilTexto && mentorado.perfilTexto.trim()) {
      setShowEscrita(true);
    }
  }, [mentorado.perfilTexto]);

  const handleSavePerfil = () => {
    if (perfilTemp !== mentorado.perfilTexto) {
      onUpdate(mentorado.id, { perfilTexto: perfilTemp });
    }
  };

  return (
    <div className="card p-6 mb-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
            <FiUser size={24} className="text-emerald-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Conhecendo Você</h2>
            <p className="text-sm text-gray-900">
              Informações essenciais do mentorado
            </p>
          </div>
        </div>
        
        <button
          onClick={() => {
            if (showEscrita) {
              handleSavePerfil();
              setShowEscrita(false);
            } else {
              setShowEscrita(true);
            }
          }}
          className="px-4 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-lg hover:bg-emerald-800 transition-colors shadow-md"
        >
          {showEscrita ? 'Salvar' : 'Escrever'}
        </button>
      </div>

      {/* Área de Texto */}
      <textarea
        value={perfilTemp}
        onChange={(e) => setPerfilTemp(e.target.value)}
        onBlur={handleSavePerfil}
        placeholder="Digite aqui as informações sobre o mentorado..."
        className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-0 focus:border-gray-300 text-gray-900 text-sm min-h-[200px] resize-y ${showEscrita ? 'bg-white cursor-text' : 'bg-gray-50 cursor-default'}`}
        readOnly={!showEscrita}
      />
    </div>
  );
}

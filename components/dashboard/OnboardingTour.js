import { useEffect, useMemo, useState } from 'react';
import {
  FiBook,
  FiCheckCircle,
  FiHome,
  FiUsers,
  FiArrowRight,
} from 'react-icons/fi';

const STORAGE_KEY = 'io-mentor-onboarding-v1';

const stepsConfig = [
  {
    id: 'home',
    title: 'Bem-vindo ao Painel do Mentor',
    description:
      'Aqui você acompanha os mentorados ativos, vê o progresso geral e inicia rapidamente novas jornadas. Pense na Home como seu centro de comando diário.',
    icon: FiHome,
    highlights: [
      'Revise o progresso dos mentorados e abra os detalhes em um clique',
      'Comece novos cadastros com "Adicionar Novo Mentorado"',
      'Confira cards com próximos passos sugeridos antes das sessões',
    ],
  },
  {
    id: 'manual',
    title: 'Fundamentos e Narrativa do Método',
    description:
      'O Manual do Mentor reúne filosofia, ritmo das fases e técnicas de condução. Visite sempre que precisar se alinhar com o propósito do Instituto.',
    icon: FiBook,
    highlights: [
      'Conheça a visão Organizacionista e os 3 eixos da jornada',
      'Revise a estrutura dos encontros e das fases da mentoria',
      'Use as transições sugeridas para conectar teoria e prática',
    ],
  },
  {
    id: 'mentorado',
    title: 'Construa Evolução com Seus Mentorados',
    description:
      'Registre diagnósticos, metas, desafios e notas por fase. Cada mentorado possui um painel exclusivo para acompanhar a trilha completa.',
    icon: FiUsers,
    highlights: [
      'Acesse os mentorados pelo menu lateral e veja a jornada por fases',
      'Use as abas de cada fase para anotações, materiais e desafios',
      'Salve aprendizados no Meu Conhecimento para reutilizar com o grupo',
    ],
  },
  {
    id: 'fechamento',
    title: 'Bora começar?',
    description:
      'Agora que você conhece os pilares do painel, coloque em prática com propósito. Use o conhecimento do Instituto para guiar transformações reais.',
    icon: FiCheckCircle,
    highlights: [
      'Defina seu ritual de revisão: Manual → Conhecimento → Mentorados',
      'Capture insights logo após cada sessão para manter o histórico vivo',
      'Volte ao tour quando quiser — ele está sempre disponível no menu',
    ],
  },
];

export default function OnboardingTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const steps = useMemo(() => stepsConfig, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hasSeenTour = window.localStorage.getItem(STORAGE_KEY);

    if (!hasSeenTour) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 600);

      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleManualOpen = () => {
      restartTour();
    };

    window.addEventListener('io-tour-open', handleManualOpen);

    return () => {
      window.removeEventListener('io-tour-open', handleManualOpen);
    };
  }, []);

  const handleClose = (persist = true) => {
    setIsOpen(false);
    if (persist && typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, 'completed');
    }
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const restartTour = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setStepIndex(0);
    setIsOpen(true);
  };

  if (!isOpen) {
    return null;
  }

  const step = steps[stepIndex];
  const StepIcon = step.icon;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm" aria-hidden="true" />

      <div className="relative max-w-2xl w-full bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden animate-scale-in">
        <div className="px-8 py-10 md:px-12 md:py-12 space-y-8">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-xl">
              <StepIcon size={32} className="text-white" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-semibold mb-1">
                Passo {stepIndex + 1} de {steps.length}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                {step.title}
              </h2>
            </div>
          </div>

          <p className="text-gray-900 leading-relaxed text-base md:text-lg">
            {step.description}
          </p>

          {step.highlights && step.highlights.length > 0 && (
            <ul className="space-y-3">
              {step.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm md:text-base text-gray-900"
                >
                  <FiArrowRight className="mt-1 text-emerald-500" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-8 py-6 md:px-12 md:py-6 bg-gray-50 border-t border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-2">
            {steps.map((s, index) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStepIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === stepIndex
                    ? 'w-8 bg-emerald-600'
                    : 'w-2.5 bg-gray-300 hover:bg-emerald-400'
                }`}
                aria-label={`Ir para passo ${index + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center justify-end gap-3">
            {stepIndex < steps.length - 1 && (
              <button
                type="button"
                onClick={() => handleClose()}
                className="text-sm text-gray-700 hover:text-emerald-500 transition-colors"
              >
                Pular
              </button>
            )}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={stepIndex === 0}
                className="px-4 py-2 text-sm font-semibold rounded-lg border border-gray-300 text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed hover:border-emerald-400 hover:text-emerald-600 transition-colors"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
              >
                {stepIndex === steps.length - 1 ? 'Começar agora' : 'Avançar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



// Sistema de armazenamento para o Banco de Conhecimento do Mentor
const MENTOR_STORAGE_KEY = 'mentor_conhecimento';

export function getConhecimentos() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(MENTOR_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveConhecimentos(conhecimentos) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MENTOR_STORAGE_KEY, JSON.stringify(conhecimentos));
}

export function addConhecimento(conhecimento) {
  const conhecimentos = getConhecimentos();
  const novo = {
    id: Date.now().toString(),
    ...conhecimento,
    dataCriacao: new Date().toISOString()
  };
  conhecimentos.unshift(novo); // Adiciona no início
  saveConhecimentos(conhecimentos);
  return novo;
}

export function updateConhecimento(id, updates) {
  const conhecimentos = getConhecimentos();
  const index = conhecimentos.findIndex(c => c.id === id);
  if (index !== -1) {
    conhecimentos[index] = { ...conhecimentos[index], ...updates };
    saveConhecimentos(conhecimentos);
    return conhecimentos[index];
  }
  return null;
}

export function deleteConhecimento(id) {
  const conhecimentos = getConhecimentos();
  const filtered = conhecimentos.filter(c => c.id !== id);
  saveConhecimentos(filtered);
}

export function getConhecimentosByCategoria(categoria) {
  const conhecimentos = getConhecimentos();
  if (!categoria) return conhecimentos;
  return conhecimentos.filter(c => c.categoria === categoria);
}


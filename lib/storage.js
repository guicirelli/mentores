// Sistema de armazenamento local para mentorados
const STORAGE_KEY = 'mentores_data';

export function getMentorados() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveMentorados(mentorados) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mentorados));
}

export function getMentoradoById(id) {
  const mentorados = getMentorados();
  return mentorados.find(m => m.id === id);
}

export function addMentorado(mentorado) {
  const mentorados = getMentorados();
  const novoMentorado = {
    ...mentorado,
    id: Date.now().toString(),
    dataCriacao: new Date().toISOString(),
    dataInicio: mentorado.dataInicio || new Date().toISOString().split('T')[0],
    fases: [] // Começa sem fases - serão adicionadas dinamicamente
  };
  mentorados.push(novoMentorado);
  saveMentorados(mentorados);
  return novoMentorado;
}

export function updateMentorado(id, updates) {
  const mentorados = getMentorados();
  const index = mentorados.findIndex(m => m.id === id);
  if (index !== -1) {
    mentorados[index] = { ...mentorados[index], ...updates };
    saveMentorados(mentorados);
    return mentorados[index];
  }
  return null;
}

export function deleteMentorado(id) {
  const mentorados = getMentorados();
  const filtered = mentorados.filter(m => m.id !== id);
  saveMentorados(filtered);
}

export function addAnotacao(mentoradoId, faseId, anotacao) {
  const mentorados = getMentorados();
  const mentorado = mentorados.find(m => m.id === mentoradoId);
  
  if (mentorado) {
    const fase = mentorado.fases.find(f => f.id === faseId);
    if (fase) {
      const novaAnotacao = {
        id: Date.now().toString(),
        texto: anotacao,
        data: new Date().toISOString()
      };
      fase.anotacoes.push(novaAnotacao);
      saveMentorados(mentorados);
      return novaAnotacao;
    }
  }
  return null;
}

export function deleteAnotacao(mentoradoId, faseId, anotacaoId) {
  const mentorados = getMentorados();
  const mentorado = mentorados.find(m => m.id === mentoradoId);
  
  if (mentorado) {
    const fase = mentorado.fases.find(f => f.id === faseId);
    if (fase) {
      fase.anotacoes = fase.anotacoes.filter(a => a.id !== anotacaoId);
      saveMentorados(mentorados);
    }
  }
}

export function toggleFaseConcluida(mentoradoId, faseId) {
  const mentorados = getMentorados();
  const mentorado = mentorados.find(m => m.id === mentoradoId);
  
  if (mentorado) {
    const fase = mentorado.fases.find(f => f.id === faseId);
    if (fase) {
      fase.concluida = !fase.concluida;
      saveMentorados(mentorados);
      return fase.concluida;
    }
  }
  return null;
}

// Adicionar nova fase/sessão de mentoria
export function addFase(mentoradoId, faseData) {
  const mentorados = getMentorados();
  const mentorado = mentorados.find(m => m.id === mentoradoId);
  
  if (mentorado) {
    const novaFase = {
      id: Date.now().toString(),
      data: faseData.data || new Date().toISOString().split('T')[0],
      titulo: faseData.titulo || '',
      anotacoes: [],
      rascunho: '', // Campo para rascunho da sessão
      concluida: false,
      dataCriacao: new Date().toISOString()
    };
    mentorado.fases.push(novaFase);
    saveMentorados(mentorados);
    return novaFase;
  }
  return null;
}

// Remover fase/sessão
export function deleteFase(mentoradoId, faseId) {
  const mentorados = getMentorados();
  const mentorado = mentorados.find(m => m.id === mentoradoId);
  
  if (mentorado) {
    mentorado.fases = mentorado.fases.filter(f => f.id !== faseId);
    saveMentorados(mentorados);
  }
}

// Atualizar dados da fase
export function updateFase(mentoradoId, faseId, updates) {
  const mentorados = getMentorados();
  const mentorado = mentorados.find(m => m.id === mentoradoId);
  
  if (mentorado) {
    const fase = mentorado.fases.find(f => f.id === faseId);
    if (fase) {
      Object.assign(fase, updates);
      saveMentorados(mentorados);
      return fase;
    }
  }
  return null;
}


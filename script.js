// 🔑 Senha para operações sensíveis
const SENHA_CORRETA = "will123";

// Elementos
const frenteInput = document.getElementById('frente-input');
const meioInput = document.getElementById('meio-input');
const trasInput = document.getElementById('tras-input');
const nomeSalvoInput = document.getElementById('nome-salvo');
const salvarBtn = document.getElementById('salvar-btn');
const listaSalvosEl = document.getElementById('lista-salvos');

/**
 * Solicita senha via prompt com tratamento de cancelamento
 */
function solicitarSenha() {
  const senha = prompt("🔐 Digite a senha para continuar:");
  if (senha === null) return false; // usuário clicou em "Cancelar"
  return senha.trim() === SENHA_CORRETA;
}

/**
 * Salva nova configuração (com senha)
 */
function salvarConfiguracao() {
  if (!solicitarSenha()) {
    alert("❌ Acesso negado. Senha incorreta ou cancelada.");
    return;
  }

  const nome = nomeSalvoInput.value.trim();
  const f = frenteInput.value.trim();
  const m = meioInput.value.trim();
  const t = trasInput.value.trim();

  if (!nome) {
    alert("⚠️ Por favor, digite um nome para a configuração.");
    nomeSalvoInput.focus();
    return;
  }

  if (!f || !m || !t) {
    alert("⚠️ Preencha todos os campos de medida.");
    return;
  }

  try {
    let salvos = JSON.parse(localStorage.getItem('correntesSalvas') || '[]');
    salvos.push({
      nome: nome,
      frente: f,
      meio: m,
      tras: t,
      data: new Date().toLocaleDateString('pt-BR')
    });

    localStorage.setItem('correntesSalvas', JSON.stringify(salvos));
    renderizarSalvos();
    nomeSalvoInput.value = '';
    // Opcional: limpar campos de medida
    // frenteInput.value = ''; meioInput.value = ''; trasInput.value = '';
  } catch (e) {
    alert("❌ Erro ao salvar. Tente novamente.");
    console.error(e);
  }
}

/**
 * Exclui configuração por índice (com senha e confirmação)
 */
function excluirConfiguracao(index) {
  if (!solicitarSenha()) {
    alert("❌ Acesso negado. Senha incorreta ou cancelada.");
    return;
  }

  if (!confirm("⚠️ Deseja realmente excluir esta configuração?")) {
    return;
  }

  try {
    let salvos = JSON.parse(localStorage.getItem('correntesSalvas') || '[]');
    if (index < 0 || index >= salvos.length) {
      alert("❌ Item não encontrado.");
      return;
    }
    salvos.splice(index, 1);
    localStorage.setItem('correntesSalvas', JSON.stringify(salvos));
    renderizarSalvos();
  } catch (e) {
    alert("❌ Erro ao excluir. Tente novamente.");
    console.error(e);
  }
}

/**
 * Renderiza a lista de configurações salvas
 */
function renderizarSalvos() {
  try {
    const salvos = JSON.parse(localStorage.getItem('correntesSalvas') || '[]');
    listaSalvosEl.innerHTML = '';

    if (salvos.length === 0) {
      listaSalvosEl.innerHTML = '<p style="text-align:center;color:#888;">Nenhuma configuração salva ainda.</p>';
      return;
    }

    salvos.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'salvo-item';
      div.innerHTML = `
        <div class="salvo-info">
          <span class="salvo-nome" title="${item.nome}">${item.nome}</span>
          <span class="salvo-medidas" title="F: ${item.frente} | M: ${item.meio} | T: ${item.tras}">${item.frente} | ${item.meio} | ${item.tras}</span>
        </div>
        <button class="excluir-btn" title="Excluir (senha necessária)">×</button>
      `;

      const btnExcluir = div.querySelector('.excluir-btn');
      btnExcluir.addEventListener('click', () => excluirConfiguracao(index));

      listaSalvosEl.appendChild(div);
    });
  } catch (e) {
    listaSalvosEl.innerHTML = '<p style="text-align:center;color:#d32f2f;">Erro ao carregar configurações.</p>';
    console.error(e);
  }
}

// Eventos
salvarBtn.addEventListener('click', salvarConfiguracao);
document.addEventListener('DOMContentLoaded', renderizarSalvos);
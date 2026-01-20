// 🔑 Senha para salvar/excluir (altere se quiser)
const SENHA_CORRETA = "will186716";

const frenteInput = document.getElementById('frente-input');
const meioInput = document.getElementById('meio-input');
const trasInput = document.getElementById('tras-input');
const nomeSalvoInput = document.getElementById('nome-salvo');
const salvarBtn = document.getElementById('salvar-btn');
const listaSalvosEl = document.getElementById('lista-salvos');

// Função para pedir senha
function solicitarSenha() {
  const senha = prompt("🔐 Digite a senha para continuar:");
  return senha === SENHA_CORRETA;
}

// Salvar com senha
function salvarConfiguracao() {
  if (!solicitarSenha()) {
    alert("❌ Senha incorreta ou cancelada.");
    return;
  }

  const nome = nomeSalvoInput.value.trim();
  const f = frenteInput.value.trim();
  const m = meioInput.value.trim();
  const t = trasInput.value.trim();

  if (!nome) {
    alert("⚠️ Digite um nome para salvar!");
    return;
  }
  if (!f || !m || !t) {
    alert("⚠️ Preencha todos os campos de medida!");
    return;
  }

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
}

// Excluir com senha
function excluirConfiguracao(index) {
  if (!solicitarSenha()) {
    alert("❌ Senha incorreta ou cancelada.");
    return;
  }

  if (!confirm("⚠️ Confirmar exclusão?")) return;

  let salvos = JSON.parse(localStorage.getItem('correntesSalvas') || '[]');
  salvos.splice(index, 1);
  localStorage.setItem('correntesSalvas', JSON.stringify(salvos));
  renderizarSalvos();
}

// Renderizar lista
function renderizarSalvos() {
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
        <span class="salvo-nome">${item.nome}</span>
        <span class="salvo-medidas">F: ${item.frente} | M: ${item.meio} | T: ${item.tras}</span>
      </div>
      <button class="excluir-btn" title="Excluir (senha necessária)">×</button>
    `;
    
    const btnExcluir = div.querySelector('.excluir-btn');
    btnExcluir.addEventListener('click', () => {
      excluirConfiguracao(index);
    });

    listaSalvosEl.appendChild(div);
  });
}

// Eventos
salvarBtn.addEventListener('click', salvarConfiguracao);
renderizarSalvos();
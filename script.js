let projetos = [];
let editingIndex = null;

function addTask() {
  const nome = document.getElementById("nome").value.trim();
  const prazoSelect = document.getElementById("prazo");
  const prazoMultiplier = Number(prazoSelect.value);
  const prazoText = prazoSelect.options[prazoSelect.selectedIndex].text;
  const select = document.getElementById("servico");

  const servicoText = select.options[select.selectedIndex].text;
  const servico = servicoText.split(' - ')[0];
  const estimativa = select.options[select.selectedIndex].dataset.estimativa;
  const valor = Number(select.value);

  if (!nome || !valor || !prazoMultiplier) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  const total = valor * prazoMultiplier;

  if (editingIndex !== null) {
    projetos[editingIndex] = {
      id: projetos[editingIndex].id,
      nome,
      servico,
      estimativa,
      valor,
      prazoValue: prazoMultiplier,
      prazoText,
      total
    };
    editingIndex = null;
  } else {
    projetos.push({
      id: Date.now(),
      nome,
      servico,
      estimativa,
      valor,
      prazoValue: prazoMultiplier,
      prazoText,
      total
    });
  }

  limparCampos();
  render();
  document.querySelector("button[onclick='addTask()']").innerText = "+ Adicionar Projeto";
  document.querySelector("button[onclick='addTask()']").style.background = "white";
}

function removeTask(index) {
  projetos.splice(index, 1);
  render();
}

function render() {
  const lista = document.getElementById("lista");
  const totalElemento = document.getElementById("total");
  const contador = document.getElementById("contador");

  if (projetos.length === 0) {
    lista.innerHTML = '<div class="empty">Nenhum projeto adicionado</div>';
    totalElemento.innerText = "R$ 0,00";
    contador.innerText = "0 projetos cadastrados";
    return;
  }

  lista.innerHTML = "";

  let soma = 0;

  projetos.forEach((projeto, index) => {
    soma += projeto.total;

    lista.innerHTML += `
      <div class="task">
        <div>
          <h3>${projeto.nome}</h3>
          <small>
            ${projeto.servico} • ${projeto.estimativa} estimado • Prazo: ${projeto.prazoText} •
            Total: R$ ${projeto.total.toFixed(2)}
          </small>
        </div>
        <div class="actions">
          <button class="edit" onclick="editTask(${index})">
            Editar
          </button>
          <button class="del" onclick="removeTask(${index})">
            Excluir
          </button>
        </div>
      </div>
    `;
  });

  totalElemento.innerText = soma.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  contador.innerText = `${projetos.length} projeto(s) cadastrado(s)`;
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("prazo").value = "";
  document.getElementById("servico").value = "";
}

function editTask(index) {
  const projeto = projetos[index];
  document.getElementById("nome").value = projeto.nome;
  document.getElementById("prazo").value = projeto.prazoValue;
  document.getElementById("servico").value = projeto.valor;
  editingIndex = index;
  
  document.querySelector("button[onclick='addTask()']").innerText = "✓ Salvar Alterações";
  document.querySelector("button[onclick='addTask()']").style.background = "#10b981";
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
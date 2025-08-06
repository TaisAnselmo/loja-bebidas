// Validação do formulário inicial
document.getElementById('form-usuario').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const idade = parseInt(document.getElementById('idade').value.trim());
  const cep = document.getElementById('cep').value.trim();

  if (!nome || isNaN(idade) || !cep) {
    alert('Preencha todos os campos corretamente.');
    return;
  }

  if (idade < 18) {
    alert('Você deve ter 18 anos ou mais para comprar bebidas alcoólicas.');
    return;
  }

  document.getElementById('form-usuario').style.display = 'none';
  document.getElementById('produtos').style.display = 'block';
});

// Mostrar/esconder opções da categoria
function mostrarOpcoesCategoria(categoria) {
  const categorias = ['cerveja', 'agua', 'refrigerante', 'cigarro'];
  categorias.forEach(cat => {
    const div = document.getElementById('opcoes-' + cat);
    if (cat === categoria) {
      div.style.display = div.style.display === 'block' ? 'none' : 'block';
    } else {
      div.style.display = 'none';
    }
  });
}

// Eventos botões categorias
document.getElementById('btn-cerveja').addEventListener('click', () => mostrarOpcoesCategoria('cerveja'));
document.getElementById('btn-agua').addEventListener('click', () => mostrarOpcoesCategoria('agua'));
document.getElementById('btn-refrigerante').addEventListener('click', () => mostrarOpcoesCategoria('refrigerante'));
document.getElementById('btn-cigarro').addEventListener('click', () => mostrarOpcoesCategoria('cigarro'));

// Habilita/desabilita input quantidade ao marcar/desmarcar checkbox
document.querySelectorAll('.produto-checkbox').forEach(checkbox => {
  checkbox.addEventListener('change', () => {
    const quantidadeInput = checkbox.parentElement.nextElementSibling;
    if (checkbox.checked) {
      quantidadeInput.disabled = false;
      quantidadeInput.value = 1;
      quantidadeInput.focus();
    } else {
      quantidadeInput.disabled = true;
      quantidadeInput.value = 0;
    }
  });
});

// Finalizar pedido com cálculo do total
document.getElementById('form-pagamento').addEventListener('submit', function (e) {
  e.preventDefault();

  const metodoSelecionado = document.querySelector('input[name="pagamento"]:checked');
  if (!metodoSelecionado) {
    alert('Selecione um método de pagamento antes de finalizar.');
    return;
  }

  const checkboxes = document.querySelectorAll('.produto-checkbox');
  let total = 0;
  const listaProdutos = [];

  checkboxes.forEach(checkbox => {
    if (checkbox.checked) {
      const preco = parseFloat(checkbox.getAttribute('data-preco'));
      const quantidadeInput = checkbox.parentElement.nextElementSibling;
      let quantidade = parseInt(quantidadeInput.value);
      if (isNaN(quantidade) || quantidade < 1) {
        quantidade = 1;
      }

      total += preco * quantidade;
      listaProdutos.push(`${checkbox.value} (x${quantidade})`);
    }
  });

  if (listaProdutos.length === 0) {
    alert('Selecione pelo menos um produto antes de finalizar.');
    return;
  }

  alert(`Pedido finalizado!\n\nProdutos:\n${listaProdutos.join('\n')}\n\nTotal: R$ ${total.toFixed(2)}\nPagamento: ${metodoSelecionado.value}`);
});

document.addEventListener('DOMContentLoaded', carregarIntencoes);

function carregarIntencoes() {
    const lista = document.getElementById('lista-intencoes');
    const intencoesSalvas = JSON.parse(localStorage.getItem('minhasIntencoes')) || [];

    lista.innerHTML = ''; // Limpa a lista antes de renderizar

    // Passa o texto E o índice (posição) de cada item
    intencoesSalvas.forEach((texto, index) => {
        adicionarNaTela(texto, index);
    });
}

function guardar() {
    const input = document.getElementById('txt');
    const texto = input.value.trim();

    if (texto === '') {
        alert('Por favor, digite uma intenção antes de salvar.');
        return;
    }

    
    const intencoesSalvas = JSON.parse(localStorage.getItem('minhasIntencoes')) || [];
    intencoesSalvas.push(texto);
    localStorage.setItem('minhasIntencoes', JSON.stringify(intencoesSalvas));

    // Recarrega a lista para garantir que os índices fiquem sincronizados
    carregarIntencoes();

    input.value = '';
    input.focus();
}

function adicionarNaTela(texto, index) {
    const lista = document.getElementById('lista-intencoes');
    const novoItem = document.createElement('li');

    // Cria um span para o texto não se misturar com o botão
    const spanTexto = document.createElement('span');
    spanTexto.textContent = texto + ' ';

    // Cria o botão de excluir
    const btnExcluir = document.createElement('button');
btnExcluir.classList.add('btn-excluir'); // Adiciona uma classe para o CSS
btnExcluir.title = 'Excluir intenção'; // Texto que aparece ao passar o mouse

// Insere o SVG da lixeira dentro do botão
btnExcluir.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6h18"></path>
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
        <line x1="10" y1="11" x2="10" y2="17"></line>
        <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>`;

btnExcluir.onclick = () => deletarIntencao(index);

    novoItem.appendChild(spanTexto);
    novoItem.appendChild(btnExcluir);
    lista.appendChild(novoItem);
}

// Nova função para deletar
function deletarIntencao(index) {
    const intencoesSalvas = JSON.parse(localStorage.getItem('minhasIntencoes')) || [];

    // Remove 1 item a partir da posição 'index'
    intencoesSalvas.splice(index, 1);

    // Salva o array atualizado de volta no localStorage
    localStorage.setItem('minhasIntencoes', JSON.stringify(intencoesSalvas));

    // Atualiza a tela e reorganiza os índices dos itens restantes
    carregarIntencoes();
}
const navTela = document.getElementById('tela');

navTela.addEventListener('click', (event) => {
    // Garante que pegamos a tag <a>, mesmo se o clique for na tag <img> dentro dela
    const link = event.target.closest('a');

    // Se o clique não foi em um link dentro da nav, não faz nada
    if (!link) return;

    // Evita que o href="#" recarregue ou role a página para o topo
    event.preventDefault();

    // Captura o valor do atributo data-id ("a", "b" ou "c")
    const id = link.dataset.id;

    console.log('Link clicado:', id);

    // A partir daqui, você pode executar a ação desejada para cada tela:
    switch (id) {
        case 'a':
            // lógica para a tela A (house)
            document.getElementById("tela-a").style.display = "block";
            document.getElementById("tela-b").style.display = "none";
            document.getElementById("tela-c").style.display = "none";
            break;
        case 'b':
            // lógica para a tela B (list-task)
            document.getElementById("tela-a").style.display = "none";
            document.getElementById("tela-b").style.display = "block";
            document.getElementById("tela-c").style.display = "none";
            break;
        case 'c':
            // lógica para a tela C (info-circle)
            document.getElementById("tela-a").style.display = "none";
            document.getElementById("tela-b").style.display = "none";
            document.getElementById("tela-c").style.display = "block";
            break;
    }
});
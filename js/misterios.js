const misterios = [
    "Anúncio do Anjo",
    "Maria visita Isabel",
    "Nascimento de Jesus",
    "Apresentação de Jesus no templo",
    "A perda e o encontro de Jesus",
    "Batismo de Jesus",
    "As Bodas de Caná",
    "Anúncio do reino do céu",
    "A Transfiguração de Jesus",
    "A Instituição da Eucaristia",
    "A Agonia de Jesus",
    "A Flagelação de Jesus",
    "A Coroa de Espinhos",
    "Jesus carrega a Cruz",
    "A Crucificação de Jesus",
    "A Ressurreição de Jesus",
    "A Ascensão de Jesus",
    "A Vinda do Espírito Santo",
    "A Assunção de Maria",
    "A Coroação de Maria",
    "Rosário Concluído"
];
const coroa = [
    "Mistérios Gozosos",
    "Mistérios Luminosos",
    "Mistérios Dolorosos",
    "Mistérios Gloriosos"
];

let qtdCliques = 0;
let qtdCoroa = 0;

function avancar(){
    if(qtdCliques < 20){
        qtdCliques++;
    }
    atualizarTela();
    verificarRange();
    atualizarBarra();
}
function voltar(){
    if(qtdCliques > 0){
        qtdCliques--;
    }
    atualizarTela();
    verificarRange();
    atualizarBarra();
}
function reiniciar(){
    qtdCliques = 0;
    atualizarTela();
    verificarRange();
    atualizarBarra();
}
function atualizarTela() {
    if(qtdCliques < 20){
        let posicao = qtdCliques * 100;
        // Move todas as imagens para a esquerda conforme o clique avança
    const imagens = document.querySelectorAll("figure img");
    imagens.forEach((img) => {
        img.style.transform = `translateX(-${posicao}%)`;
    });
    }
    document.getElementById("misterio").textContent = misterios[qtdCliques];
    
}
atualizarTela();
verificarRange();

function verificarRange() {
    if (qtdCliques >= 0 && qtdCliques <= 4) {
        document.getElementById('coroa').innerHTML = coroa[0];
    } else if (qtdCliques >= 5 && qtdCliques <= 9) {
        document.getElementById('coroa').innerHTML = coroa[1];
    } else if (qtdCliques >= 10 && qtdCliques <= 14) {
        document.getElementById('coroa').innerHTML = coroa[2];
    } else {
        document.getElementById('coroa').innerHTML = coroa[3];
    }
}
function atualizarBarra(){
    document.getElementById("progresso").style.width = qtdCliques * 5 + "%";
}
// Perguntas do Quiz do Agrinho
const perguntas = [
    {
        pergunta: "Qual é a principal função do campo na relação com a cidade?",
        opcoes: [
            "Produzir carros e eletrônicos.",
            "Fornecer alimentos, água e matérias-primas.",
            "Concentrar o maior número de indústrias de tecnologia."
        ],
        correta: 1 // Segunda opção (começa do 0)
    },
    {
        pergunta: "Como a cidade contribui diretamente para o desenvolvimento do campo?",
        opcoes: [
            "Enviando poluição e lixo.",
            "Produzindo sementes naturais sem nenhuma tecnologia.",
            "Desenvolvendo máquinas, pesquisas científicas e ferramentas."
        ],
        correta: 2 // Terceira opção
    },
    {
        pergunta: "O que o programa Agrinho busca defender nas escolas?",
        opcoes: [
            "A separação total entre quem vive no campo e quem vive na cidade.",
            "A sustentabilidade, cidadania e a conexão saudável entre campo e cidade.",
            "A substituição de todas as florestas por prédios."
        ],
        correta: 1 // Segunda opção
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

function carregarPergunta() {
    const p = perguntas[perguntaAtual];
    document.getElementById("pergunta").innerText = p.pergunta;
    
    let opcoesDiv = document.getElementById("opcoes");
    opcoesDiv.innerHTML = ""; // Limpa opções anteriores
    document.getElementById("resultado").innerText = "";
    document.getElementById("btn-proximo").style.display = "none";

    // Cria os botões para cada resposta
    p.opcoes.forEach((opcao, index) => {
        let botao = document.createElement("button");
        botao.innerText = opcao;
        botao.style.display = "block";
        botao.style.margin = "10px auto";
        botao.style.backgroundColor = "#66bb6a";
        botao.onclick = () => verificarResposta(index);
        opcoesDiv.appendChild(botao);
    });
}

function verificarResposta(selecionada) {
    const p = perguntas[perguntaAtual];
    let resultadoP = document.getElementById("resultado");
    
    // Desabilita os botões após responder
    let botoes = document.getElementById("opcoes").getElementsByTagName("button");
    for (let i = 0; i < botoes.length; i++) {
        botoes[i].disabled = true;
    }

    if (selecionada === p.correta) {
        resultadoP.innerText = "Parabéns! Resposta Correta! 🌱";
        resultadoP.style.color = "green";
        pontuacao++;
    } else {
        resultadoP.innerText = "Ops! Resposta errada. A correta era: " + p.opcoes[p.correta];
        resultadoP.style.color = "red";
    }

    document.getElementById("btn-proximo").style.display = "inline-block";
}

function proximaPergunta() {
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
    } else {
        // Fim do quiz
        document.getElementById("pergunta").innerText = "Quiz Concluído!";
        document.getElementById("opcoes").innerHTML = "";
        document.getElementById("btn-proximo").style.display = "none";
        document.getElementById("resultado").innerText = `Você acertou ${pontuacao} de ${perguntas.length} perguntas. Parabéns pelo aprendizado com o Agrinho!`;
        document.getElementById("resultado").style.color = "#2e7d32";
    }
}

// Inicia o quiz assim que a página carrega
window.onload = carregarPergunta;
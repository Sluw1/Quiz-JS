const perguntas = [
    {
        pergunta: "O que o typeof null retorna?",
        alternativas: ["object", "null", "undefined", "boolean"],
        resposta: "A"
    },
    {
        pergunta: "Qual método transforma uma string em um array?",
        alternativas: ["split()", "join()", "toArray()", "arrayify()"],
        resposta: "A"
    },
    {
        pergunta: "Qual é a saída de console.log(0.1 + 0.2 === 0.3)?",
        alternativas: ["true", "false", "undefined", "TypeError"],
        resposta: "B"
    },
    {
        pergunta: "Qual operador verifica valor E tipo?",
        alternativas: ["==", "===", "!=", "!=="],
        resposta: "B"
    },
    {
        pergunta: "Qual método é usado para adicionar um elemento ao final de um array?",
        alternativas: ["push()", "pop()", "shift()", "unshift()"],
        resposta: "A"
    }
];

let atual = 0;
let pontos = 0;

const questionEl = document.getElementById("question");
const scoreEl = document.getElementById("score");
const buttons = document.querySelectorAll(".alt");
const restartBtn = document.getElementById("restart");

randomizarPerguntas(perguntas);

function carregarPergunta() {
    const q = perguntas[atual];

    questionEl.textContent = q.pergunta;

    buttons.forEach((btn, i) => {
        btn.textContent = `${String.fromCharCode(65 + i)}. ${q.alternativas[i]}`;
        btn.className = "alt"; 
        btn.disabled = false;
    });
}

buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {

        const letra = String.fromCharCode(65 + index);
        const correta = perguntas[atual].resposta;

        
        buttons.forEach(b => b.disabled = true);

        if (letra === correta) {
            btn.classList.add("correct");
            pontos++;
        } else {
            btn.classList.add("wrong");

            
            buttons.forEach((b, i) => {
                const l = String.fromCharCode(65 + i);
                if (l === correta) {
                    b.classList.add("correct");
                }
            });
        }

        scoreEl.textContent = `Pontuação: ${pontos}`;

        setTimeout(() => {
            atual++;

            if (atual < perguntas.length) {
             carregarPergunta();
            } else {
    questionEl.textContent = "Fim do Quiz!";

    document.querySelector(".alternatives").innerHTML = "";

    scoreEl.textContent = `Você acertou ${pontos} de ${perguntas.length}`;

    restartBtn.style.display = "block";
}
        }, 1000);
    });
});

function randomizarPerguntas(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

restartBtn.addEventListener("click", () => {
    pontos = 0;
    atual = 0;

    randomizarPerguntas(perguntas);

    scoreEl.textContent = "Pontuação: 0";
    questionEl.textContent = "";

    const container = document.querySelector(".alternatives");
    container.style.display = "flex";

        carregarPergunta();

    restartBtn.style.display = "none";
});

carregarPergunta();
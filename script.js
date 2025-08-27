// Selecionando os elementos do HTML
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const startButton = document.getElementById('start-button');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-button');
const quizSection = document.getElementById('quiz');
const resultsSection = document.getElementById('results');
const scoreText = document.getElementById('score-text');
const restartButton = document.getElementById('restart-button');

// Array de 30 perguntas
const questions = [
    // 1-10
    { question: "O que o método 'Array.prototype.push()' faz?", answers: [{ text: "Adiciona um elemento no final do array.", correct: true }, { text: "Remove o último elemento do array.", correct: false }, { text: "Inverte a ordem dos elementos do array.", correct: false }] },
    { question: "Qual a diferença entre '==' e '==='?", answers: [{ text: "Um compara valor, o outro compara valor e tipo.", correct: true }, { text: "Não há diferença.", correct: false }, { text: "Um é para strings, o outro para números.", correct: false }] },
    { question: "Qual o operador de 'igual a' estrito?", answers: [{ text: "===", correct: true }, { text: "==", correct: false }, { text: "!=", correct: false }] },
    { question: "O que é 'hoisting' em JavaScript?", answers: [{ text: "É o comportamento de mover declarações para o topo.", correct: true }, { text: "É uma forma de otimizar o código.", correct: false }, { text: "É uma sintaxe para funções.", correct: false }] },
    { question: "Qual a forma correta de criar um objeto vazio?", answers: [{ text: "const obj = {};", correct: true }, { text: "const obj = new Object;", correct: false }, { text: "const obj = [];", correct: false }] },
    { question: "O que é um 'callback'?", answers: [{ text: "Uma função passada como argumento para outra função.", correct: true }, { text: "Uma função que chama a si mesma.", correct: false }, { text: "Uma função que retorna outra função.", correct: false }] },
    { question: "Qual método converte um objeto JavaScript para uma string JSON?", answers: [{ text: "JSON.stringify()", correct: true }, { text: "JSON.parse()", correct: false }, { text: "JSON.convert()", correct: false }] },
    { question: "O que 'DOM' significa?", answers: [{ text: "Document Object Model.", correct: true }, { text: "Data Object Model.", correct: false }, { text: "Document Order Model.", correct: false }] },
    { question: "Qual a palavra-chave para criar uma constante?", answers: [{ text: "const", correct: true }, { text: "let", correct: false }, { text: "var", correct: false }] },
    { question: "Qual a sintaxe para um comentário de uma linha?", answers: [{ text: "// comentário", correct: true }, { text: "/* comentário */", correct: false }, { text: "", correct: false }] },
    // 11-20
    { question: "Como se chama o processo de pegar o valor de uma propriedade de um objeto?", answers: [{ text: "Acesso de propriedade", correct: true }, { text: "Desestruturação", correct: false }, { text: "Iteração", correct: false }] },
    { question: "Qual método de array cria um novo array com os resultados da chamada de uma função para cada elemento?", answers: [{ text: "map()", correct: true }, { text: "forEach()", correct: false }, { text: "filter()", correct: false }] },
    { question: "O que o método 'Array.prototype.pop()' faz?", answers: [{ text: "Remove o último elemento de um array.", correct: true }, { text: "Adiciona um elemento no final do array.", correct: false }, { text: "Remove o primeiro elemento de um array.", correct: false }] },
    { question: "Qual a função do 'async' e 'await'?", answers: [{ text: "Lidar com código assíncrono de forma mais legível.", correct: true }, { text: "Executar código de forma síncrona.", correct: false }, { text: "Otimizar o carregamento da página.", correct: false }] },
    { question: "O que o 'console.log()' faz?", answers: [{ text: "Imprime uma mensagem no console do navegador.", correct: true }, { text: "Cria um pop-up de alerta.", correct: false }, { text: "Salva dados em um arquivo de log.", correct: false }] },
    { question: "Qual método une todos os elementos de um array em uma string?", answers: [{ text: "join()", correct: true }, { text: "split()", correct: false }, { text: "concat()", correct: false }] },
    { question: "O que é 'escopo' em JavaScript?", answers: [{ text: "O contexto onde as variáveis e funções são acessíveis.", correct: true }, { text: "Um tipo de dado especial.", correct: false }, { text: "Uma estrutura de controle de fluxo.", correct: false }] },
    { question: "Qual o tipo de dado de 'null'?", answers: [{ text: "object", correct: true }, { text: "null", correct: false }, { text: "undefined", correct: false }] },
    { question: "Qual o método para remover espaços em branco do início e fim de uma string?", answers: [{ text: "trim()", correct: true }, { text: "slice()", correct: false }, { text: "replace()", correct: false }] },
    { question: "Qual a palavra-chave para uma função anônima?", answers: [{ text: "Não há palavra-chave específica.", correct: true }, { text: "function", correct: false }, { text: "anon", correct: false }] },
    // 21-30
    { question: "O que o 'filter()' faz em um array?", answers: [{ text: "Cria um novo array com elementos que passam em um teste.", correct: true }, { text: "Remove elementos do array original.", correct: false }, { text: "Itera sobre o array sem retornar nada.", correct: false }] },
    { question: "Qual o operador lógico 'E'?", answers: [{ text: "&&", correct: true }, { text: "||", correct: false }, { text: "!", correct: false }] },
    { question: "O que o 'return' faz em uma função?", answers: [{ text: "Retorna um valor e encerra a execução da função.", correct: true }, { text: "Exibe um valor no console.", correct: false }, { text: "Pausa a execução da função.", correct: false }] },
    { question: "Qual a principal diferença entre 'let' e 'var'?", answers: [{ text: "'let' tem escopo de bloco, 'var' tem escopo de função.", correct: true }, { text: "'let' é usado para constantes, 'var' para variáveis.", correct: false }, { text: "Não há diferença significativa.", correct: false }] },
    { question: "O que é um 'template literal'?", answers: [{ text: "Uma forma de string que permite expressões e múltiplas linhas.", correct: true }, { text: "Uma função para criar modelos HTML.", correct: false }, { text: "Um tipo de comentário.", correct: false }] },
    { question: "Qual o método para arredondar um número para o inteiro mais próximo?", answers: [{ text: "Math.round()", correct: true }, { text: "Math.floor()", correct: false }, { text: "Math.ceil()", correct: false }] },
    { question: "O que o 'localStorage' faz?", answers: [{ text: "Armazena dados no navegador sem data de expiração.", correct: true }, { text: "Armazena dados temporariamente, para a sessão atual.", correct: false }, { text: "Armazena dados no servidor.", correct: false }] },
    { question: "Como você cria um array vazio?", answers: [{ text: "const arr = [];", correct: true }, { text: "const arr = {};", correct: false }, { text: "const arr = new Array;", correct: false }] },
    { question: "Qual a função do 'try...catch'?", answers: [{ text: "Tratar erros de forma elegante.", correct: true }, { text: "Executar um bloco de código repetidamente.", correct: false }, { text: "Criar uma condição condicional.", correct: false }] },
    { question: "Qual o valor de 'typeof undefined'?", answers: [{ text: "'undefined'", correct: true }, { text: "'null'", correct: false }, { text: "'object'", correct: false }] }
];


let currentQuestionIndex = 0;
let score = 0;

// Adicionando um evento para o botão de início
startButton.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    startQuiz();
});

// Função para iniciar o quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    nextButton.style.display = 'none';
    showQuestion();
}

// Função para exibir a pergunta atual
function showQuestion() {
    resetState();
    
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

// Função para resetar os botões e o estado
function resetState() {
    nextButton.style.display = 'none';
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Função para selecionar a resposta
function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }

    // Desativar todos os botões e dar feedback
    Array.from(answerButtonsElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

// Função para a próxima pergunta
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Função para exibir a tela de resultados
function showResults() {
    quizSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    scoreText.innerText = `Você acertou ${score} de ${questions.length} perguntas.`;
}

nextButton.addEventListener('click', () => {
    handleNextButton();
});

restartButton.addEventListener('click', () => {
    quizScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    // A função startQuiz será chamada novamente ao clicar em Iniciar
});
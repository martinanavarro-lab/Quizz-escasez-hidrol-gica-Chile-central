const quizData = [
    {
        question: "¿Cuál es la principal causa de la sobreexplotación de aguas subterráneas en Chile Central, según el estudio?",
        options: [
            "La Megasequía prolongada.",
            "El aumento sostenido de las extracciones (bombeo).",
            "La falta de lluvias en la zona andina.",
            "El cambio climático global."
        ],
        answer: "El aumento sostenido de las extracciones (bombeo)."
    },
    {
        question: "¿Qué impacto tiene el Código de Aguas de 1981 en la distribución del recurso hídrico en Chile?",
        options: [
            "Prioriza el acceso al agua para el consumo humano.",
            "Asigna derechos de agua renovables cada 5 años.",
            "Privatiza el agua y la desvincula de la tierra, permitiendo su sobreasignación.",
            "Regula el uso del agua exclusivamente para la agricultura."
        ],
        answer: "Privatiza el agua y la desvincula de la tierra, permitiendo su sobreasignación."
    },
    {
        question: "¿Por qué el costo de la perforación de pozos profundos agrava la desigualdad social en el acceso al agua?",
        options: [
            "Porque solo las empresas privadas pueden perforar pozos.",
            "Porque el agua extraída es de mala calidad para el consumo humano.",
            "Porque el alto costo (aprox. $106,000 USD) limita el acceso a quienes tienen recursos económicos.",
            "Porque esta práctica es ilegal según la ley chilena."
        ],
        answer: "Porque el alto costo (aprox. $106,000 USD) limita el acceso a quienes tienen recursos económicos."
    },
    {
        question: "¿Qué cultivo es señalado como un factor central en la escasez de agua en la provincia de Petorca?",
        options: [
            "El cultivo de uvas de mesa.",
            "La producción de limones.",
            "El cultivo de cerezas para exportación.",
            "El cultivo de paltos (aguacates)."
        ],
        answer: "El cultivo de paltos (aguacates)."
    },
    {
        question: "¿Qué iniciativa sostenible utiliza lombrices para aumentar la humedad del suelo y reducir el consumo de agua en la agricultura?",
        options: [
            "Riego Justo.",
            "Lombricultura.",
            "Reciclaje de Aguas Grises.",
            "Atrapanieblas."
        ],
        answer: "Lombricultura."
    },
    {
        question: "¿Qué efecto tiene la falta de un registro nacional centralizado de los derechos de agua?",
        options: [
            "Facilita la gestión eficiente de los recursos.",
            "Permite una asignación más equitativa del agua.",
            "Dificulta el seguimiento del recurso y la fiscalización del uso.",
            "No tiene ningún impacto en la gestión del agua."
        ],
        answer: "Dificulta el seguimiento del recurso y la fiscalización del uso."
    },
    {
        question: "¿Cuál es uno de los principales impactos ambientales de la sobreexplotación de agua en Chile Central?",
        options: [
            "El aumento de la capa freática.",
            "El secado de cuerpos de agua como ríos y humedales.",
            "El crecimiento de la flora nativa.",
            "La disminución de la desertificación."
        ],
        answer: "El secado de cuerpos de agua como ríos y humedales."
    },
    {
        question: "¿Qué se busca corregir en la gobernanza del agua, según un enfoque científico?",
        options: [
            "Priorizar solo la oferta de agua.",
            "Reglamentar la demanda de agua para evitar la sobreexplotación.",
            "Mantener los derechos de aprovechamiento a perpetuidad.",
            "Eliminar todas las extracciones de agua subterránea."
        ],
        answer: "Reglamentar la demanda de agua para evitar la sobreexplotación."
    },
    {
        question: "¿Cómo ha contribuido la reforma del Código de Aguas de 2022 a la problemática del agua?",
        options: [
            "Establece que los nuevos derechos de agua no serán a perpetuidad.",
            "Anula todos los derechos de agua antiguos.",
            "Aumenta las restricciones a la minería.",
            "No introduce ningún cambio relevante."
        ],
        answer: "Establece que los nuevos derechos de agua no serán a perpetuidad."
    },
    {
        question: "¿Qué papel juega la educación ambiental en las zonas afectadas por la escasez hídrica?",
        options: [
            "No tiene un impacto significativo.",
            "Fomenta el desperdicio de agua.",
            "Ayuda a generar conciencia y promueve prácticas de uso eficiente.",
            "Se enfoca solo en el uso industrial del agua."
        ],
        answer: "Ayuda a generar conciencia y promueve prácticas de uso eficiente."
    }
];

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const feedbackEl = document.getElementById('feedback');
const resultsContainer = document.getElementById('results');
const quizContainer = document.getElementById('quiz');
const scoreTextEl = document.getElementById('score-text');
const restartBtn = document.getElementById('restart-btn');
const questionNumberEl = document.getElementById('questionNumber');

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    // Resetear el estado
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.disabled = true;
    nextBtn.style.backgroundColor = 'var(--secondary-color)';
    
    if (currentQuestionIndex < quizData.length) {
        const currentQuiz = quizData[currentQuestionIndex];
        questionNumberEl.textContent = `Pregunta ${currentQuestionIndex + 1} de ${quizData.length}`;
        questionEl.textContent = currentQuiz.question;

        currentQuiz.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => selectOption(button, currentQuiz.answer));
            optionsEl.appendChild(button);
        });
    } else {
        showResults();
    }
}

function selectOption(selectedButton, correctAnswer) {
    const allButtons = document.querySelectorAll('.option-btn');
    const selectedAnswer = selectedButton.textContent;
    let isCorrect = false;

    // Deshabilitar todos los botones después de la selección
    allButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correctAnswer) {
            btn.classList.add('correct');
        } else {
            btn.classList.add('incorrect');
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;
        feedbackEl.textContent = '¡Correcto!';
        isCorrect = true;
    } else {
        feedbackEl.textContent = `Incorrecto. La respuesta correcta es: ${correctAnswer}`;
    }

    nextBtn.disabled = false;
    nextBtn.style.backgroundColor = isCorrect ? 'var(--success-color)' : 'var(--danger-color)';
}

function showResults() {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    scoreTextEl.textContent = `Tu puntaje es: ${score} de ${quizData.length}`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultsContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    loadQuestion();
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    loadQuestion();
});

restartBtn.addEventListener('click', restartQuiz);

// Cargar la primera pregunta al iniciar
loadQuestion();
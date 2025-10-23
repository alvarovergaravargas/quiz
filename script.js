// script.js
const quizData = [
    {
        question: "1. ¿Qué fase ocurre cuando el Sol calienta el agua transformándola en vapor?",
        options: ["Condensación", "Precipitación", "Evaporación", "Infiltración"],
        answer: "Evaporación"
    },
    {
        question: "2. ¿Cuál es la principal fuente de energía que impulsa el ciclo del agua?",
        options: ["La Gravedad", "El Calor del Sol", "El Viento", "La Luna"],
        answer: "El Calor del Sol"
    },
    {
        question: "3. ¿Cuál es el resultado de que el vapor de agua enfríe y agrupe sus diminutas gotas en la atmósfera?",
        options: ["Acuíferos", "Nubes", "Ríos", "Escarcha"],
        answer: "Nubes"
    },
    {
        question: "4. ¿En qué estado se encuentra el agua cuando forma el vapor en la atmósfera?",
        options: ["Líquido", "Sólido", "Gaseoso", "Plasma"],
        answer: "Gaseoso"
    },
    {
        question: "5. ¿Cómo se llama el proceso en el que el agua regresa a la superficie en forma de lluvia, nieve o granizo?",
        options: ["Evaporación", "Condensación", "Precipitación", "Infiltración"],
        answer: "Precipitación"
    },
    {
        question: "6. En la precipitación, ¿en qué estados puede caer el agua?",
        options: ["Solo Líquido", "Solo Gaseoso", "Líquido o Sólido", "Líquido o Plasma"],
        answer: "Líquido o Sólido"
    },
    {
        question: "7. ¿Qué sucede con el agua cuando 'se filtra' en el suelo?",
        options: ["Se congela", "Se evapora de inmediato", "Alimenta los acuíferos subterráneos", "Se convierte en vapor"],
        answer: "Alimenta los acuíferos subterráneos"
    },
    {
        question: "8. ¿Qué término describe el flujo de agua que corre sobre la superficie hacia ríos y océanos?",
        options: ["Transpiración", "Sedimentación", "Escorrentía superficial", "Sublimación"],
        answer: "Escorrentía superficial"
    },
    {
        question: "9. ¿Cuál es el principal recurso que el ciclo del agua renueva y distribuye?",
        options: ["El aire", "El suelo fértil", "Agua Dulce", "El calor solar"],
        answer: "Agua Dulce"
    },
    {
        question: "10. ¿Por qué el ciclo del agua es fundamental para la vida en la Tierra?",
        options: ["Causa las mareas", "Solo influye en el clima", "Renueva y distribuye el agua dulce", "Mantiene los volcanes activos"],
        answer: "Renueva y distribuye el agua dulce"
    }
];

let currentQuiz = 0;
let score = 0;
// Referencias a los elementos del DOM
const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const quizContainer = document.querySelector('.quiz-container');

// Manejador del botón 'Siguiente Pregunta'
const nextQuestionHandler = () => {
    currentQuiz++;
    loadQuiz();
};

nextBtn.addEventListener('click', nextQuestionHandler);

function loadQuiz() {
    // Si terminamos el quiz, mostramos los resultados
    if (currentQuiz >= quizData.length) {
        showResults();
        return;
    }

    const currentQuizData = quizData[currentQuiz];

    // Actualiza la barra de progreso (porcentaje de "llenado")
    const progress = (currentQuiz / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Resetea el área y carga la nueva pregunta
    questionEl.innerText = currentQuizData.question;
    optionsContainer.innerHTML = '';
    feedbackEl.innerHTML = '';
    nextBtn.classList.add('hidden');
    
    // Asegura que el botón se use para avanzar, no para reiniciar
    nextBtn.innerText = "Siguiente Pregunta"; 

    // Carga las opciones como botones
    currentQuizData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => checkAnswer(button, option, currentQuizData.answer));
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Deshabilita todos los botones para registrar la respuesta
    document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);

    if (selectedAnswer === correctAnswer) {
        selectedButton.classList.add('correct');
        feedbackEl.innerHTML = "¡Correcto! Sigue el viaje de la gota. 💧";
        score++;
    } else {
        selectedButton.classList.add('incorrect');
        // Muestra la respuesta correcta
        document.querySelectorAll('.option-btn').forEach(btn => {
            if (btn.innerText === correctAnswer) {
                btn.classList.add('correct'); 
            }
        });
        feedbackEl.innerHTML = `¡Incorrecto! La respuesta correcta era: ${correctAnswer}.`;
    }

    nextBtn.classList.remove('hidden');
}

// Función para generar retroalimentación y recomendación
function getFeedbackMessage(finalScore) {
    const total = quizData.length;
    
    if (finalScore === total) {
        return {
            title: "¡Genial! Eres un experto en el ciclo del agua. 🥇",
            recommendation: "¡Felicidades! Tienes un dominio completo del tema. Puedes explorar la aplicación de la programación Scratch para diseñar nuevos retos sobre la conservación del agua."
        };
    } else if (finalScore >= total * 0.7) { // 7 o más correctas
        return {
            title: "¡Muy Bien! Casi lo tienes. ✨",
            recommendation: "Buen trabajo. Repasa las fases de Evaporación y Condensación para asegurar tu comprensión. Te recomendamos volver a revisar la Infografía de Canva antes de intentarlo de nuevo."
        };
    } else { // Menos de 7 correctas
        return {
            title: "Necesitas un poco más de práctica. 💡",
            recommendation: "Te recomendamos volver al inicio del proyecto: 1) Revisa el recurso interactivo en Genially/Canva, 2) Juega con la simulación en Scratch para entender el movimiento de las fases. ¡Inténtalo de nuevo!"
        };
    }
}

function showResults() {
    progressBar.style.width = `100%`;
    const resultMessage = getFeedbackMessage(score);
    
    // Muestra el puntaje y el mensaje de feedback
    questionEl.innerHTML = `<h2>¡Fin del Viaje! Tu Puntuación Final:</h2>`;
    optionsContainer.innerHTML = `<p class="final-score-text">Acertaste **${score}** de **${quizData.length}** preguntas.</p>`;
    
    // Muestra la recomendación de refuerzo
    feedbackEl.innerHTML = `
        <h3 class="feedback-title">${resultMessage.title}</h3>
        <p class="feedback-recommendation">${resultMessage.recommendation}</p>
    `;
    
    // Configura el botón para Reiniciar
    nextBtn.innerText = "Reiniciar Quiz";
    nextBtn.classList.remove('hidden');
    // Elimina el manejador 'nextQuestionHandler' y añade 'restartQuiz'
    nextBtn.removeEventListener('click', nextQuestionHandler); 
    nextBtn.addEventListener('click', restartQuiz); 
}

// Función para reiniciar el quiz
function restartQuiz() {
    currentQuiz = 0;
    score = 0;
    
    // Elimina el manejador 'restartQuiz' y añade 'nextQuestionHandler'
    nextBtn.removeEventListener('click', restartQuiz);
    nextBtn.addEventListener('click', nextQuestionHandler);
    
    loadQuiz(); // Carga la primera pregunta
}

// Iniciar el quiz al cargar la página
loadQuiz();

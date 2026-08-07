document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
    const questions = [
        {
            question: "Яка країна перша запустила супутник?",
            answers: ["сша","ссср","канада","франция"],
            correct: 1
        },
        {
            question: "Що в перекладі з грецької означає комета?",
            answers: ["невелика планета", "зірка", "Хвостата зірка", "комета"],
            correct: 2
        },
        {
            question: "Які планети сонячної системи обертаються у напрямку, протилежному до Землі?",
            answers: ["Уран", "Марс", "Венера", "Венера та Уран"],
            correct: 3
        }
        //   Додай свої запитання
    ];
    
    const startScreen = document.querySelector("#start-screen")
    const quizScreen = document.querySelector("#quiz-screen")
    const resultScreen = document.querySelector("#result-screen")
    const startBtn = document.querySelector("#start-btn")
    const restartBtn = document.querySelector("#restart-btn")
    const questionText = document.querySelector("#question-text")
    const resultText = document.querySelector("#result-text")
    const answersContainer = document.querySelector("#answers-container")
    const scoreBar = document.querySelector("#score-display")
    const timerDisplay = document.querySelector("#timer")

    
    let questionIndex = 0 
    let score = 0 
    let interval
    let timer = 30
    
    function showQuestion(question){
        clearInterval(interval)
        startTime()
        answersContainer.innerHTML = "",
        questionText.innerHTML = question.question
        for(let i = 0; i < question.answers.length; i++){
            const button = document.createElement("button")
            button.innerHTML = question.answers[i]
            button.classList.add("answer-btn")
            button.addEventListener("click", () => checkAnswer(button, i))
            answersContainer.appendChild(button)
        }
    };
    
    function nextQuestion(){
        questionIndex++
        if (questionIndex < questions.length){
            showQuestion(questions[questionIndex])
        }else{
            showResult()
        }
    }
    
    function checkAnswer(button, i){
        if(i == questions[questionIndex].correct){
            score++
            button.classList.add("correct")
            scoreBar.innerHTML = `Бали: ${score}`
        }else{
            button.classList.add("wrong")
        }
        
        document.querySelectorAll(".answer-btn").forEach(btn => {
            btn.disabled = true
        })
        setTimeout(nextQuestion, 1000)
    }
    function startGame(){
        startScreen.classList.add("hide")
        quizScreen.classList.remove("hide")
        resultScreen.classList.add("hide")
        questionIndex = 0
        score = 0
        scoreBar.innerHTML = `Бали: ${score}`
        showQuestion(questions[questionIndex])
    }
    startBtn.addEventListener("click", startGame)
    
    function showResult(){
        const accuracy = Math.round((score / questions.length * 100))
        quizScreen.classList.add("hide")
        resultScreen.classList.remove("hide")
        resultText.innerHTML = `Твій результат: ${score} з ${questions.length} ${accuracy}%`
    }
    function startTime(){
        timer = 30
        timerDisplay.innerText = `Час: ${timer}`
        interval = setInterval(() =>{
            timer--
            timerDisplay.innerText = `Час: ${timer}`
            if(timer<= 0){
                clearInterval(interval)
                nextQuestion()
            }
        }, 1000)
    }
    restartBtn.addEventListener("click", () => {
        startGame()
        resultScreen.classList.add("hide")
    })
    
    
    
    
    
    
});
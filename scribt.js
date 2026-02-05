const questions = [
    {
        question: "Sheeg ninkii Nebigana ahaa Boqorokana ahaa?",
        answers: [
            {Text: "Nebi suleymaan", correct: true},
            {Text: "Nebi haarun", correct: false},
            {Text: "Nebi muuse", correct: false},
            {Text: "Nebi yuusf", correct: false}
        ]
    },
    {
        question: "Sheeg nebigii ugu horeeyey ee sameeyey  Canbuur bireedka dagaalka?",
        answers: [
            {Text: "nebi yoonis", correct: false},
            {Text: "nebi daa'uud", correct: true},
            {Text: "nebi yuusuf", correct: false},
            {Text: "nebi nuux", correct: false}
        ]
    },
    {
        question: " sheeg suurada halmar soo wada degatay iyadoo dhameystiran?",
        answers: [
            {Text: "Suuratu Huud", correct: false},
            {Text: "Suuratu Baqara", correct: false},
            {Text: "Suuratu Maryama", correct: false},
            {Text: "Suuratu Ancaam", correct: true}
        ]
    },
    {
        question: " sheeg ninki ugu horeeyey ee sameeyey teleefanka?",
        answers: [
            {Text: "Aleskandar garaham", correct: true},
            {Text: "Elon mask", correct: false},
            {Text: "Newton", correct: false},
            {Text: "bil gate", correct: false}
        ]
    },
    {
        question: "sheeg sanadkii ugu horeeyey ee bac la-soo saaro?",
        answers: [
            {Text: "1907", correct: false},
            {Text: "1909", correct: true},
            {Text: "1904", correct: false},
            {Text: "1909", correct: false}
        ]
    },
    {
        question: " sheeg somaliya sanadkey xornimada qadaty",
        answers: [
            {Text: "1961", correct: false},
            {Text: "1956", correct: false},
            {Text: "1967", correct: false},
            {Text: "1960", correct: true}
        ]
    },
    {
        question: " sheeg buurta ugu dheer somaliya ",
        answers: [
            {Text: "Buurta baxaaya", correct: false},
            {Text: "Buurta kalimanjaaro", correct: false},
            {Text: "Buurta suurad", correct: true},
            {Text: "Buurta libaaxley", correct: false}
        ]
    },
    {
        question: "who win the premier leage in 2020?",
        answers: [
            {Text: "Arsenal", correct: false},
            {Text: "Man city", correct: false},
            {Text: "Liverpool", correct: true},
            {Text: "Chelsea", correct: false}
        ]
    },
    {
        question: "who made exam?",
        answers: [
            {Text: "r.carlos", correct: false},
            {Text: "elanmask ", correct: false},
            {Text: "henry fischel", correct: true},
            {Text: "chirstopher", correct: false}
        ]
    },
    {
        question: "who win the premier leage in 2020?",
        answers: [
            {Text: "Arsenal", correct: false},
            {Text: "Man city", correct: false},
            {Text: "Liverpool", correct: true},
            {Text: "Chelsea", correct: false}
        ]
    },
];

const questionElement = document.getElementById("question")
const answeButton = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(element => {
        const button = document.createElement("button");
        button.innerHTML = element.Text;
        button.classList.add("btn");
        answeButton.appendChild(button);
        if(element.correct){
            button.dataset.correct = element.correct;
        }
        button.addEventListener("click",selectAnswer); 
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answeButton.firstChild){
        answeButton.removeChild(answeButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedButton = e.target;
    const iscorrect = selectedButton.dataset.correct === "true";
    if(iscorrect){
        selectedButton.classList.add("correct");
        score++;

    }
    else{
        selectedButton.classList.add("incorrect");
    }
    Array.from(answeButton.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = "true";
    });
    nextButton.style.display = "block";
}
function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})



startQuiz();
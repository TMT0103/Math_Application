const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const audio = document.getElementById("myAudio");
const audio2 = document.getElementById("myAudio2");
const scoreDisplay= document.getElementById("score");
const highScoreDisplay= document.getElementById("high-score")
const gameLost= document.getElementById("gameover");
var highScore=0;
var answer = 0;
var scoreValue=0;

// Start Screen Functions
function startGame() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");
    generate_equation();
}

function backToStart() {
    document.getElementById("gameScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.remove("hidden");
    scoreValue = 0;
    scoreDisplay.textContent = "Score: 0";
}

function checkAnswer(optionIndex) {
    const correctAnswer = answer;
    let selectedAnswer = null;
    
    if(optionIndex === 0) selectedAnswer = parseInt(option1.innerHTML);
    if(optionIndex === 1) selectedAnswer = parseInt(option2.innerHTML);
    if(optionIndex === 2) selectedAnswer = parseInt(option3.innerHTML);
    
    if(selectedAnswer === correctAnswer) {
        audio2.play();
        audio2.addEventListener("ended", function onEnded() {
            scoreValue++;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio2.removeEventListener("ended", onEnded);
        });
    }
    else {
        audio.play();
        audio.addEventListener("ended", function onEnded() {
            if(scoreValue > highScore) {
                highScore = scoreValue;
                if(highScoreDisplay) highScoreDisplay.textContent = highScore;
            }
            scoreValue = 0;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio.removeEventListener("ended", onEnded);
        });
    }
}

function generate_equation(){
    var num1 = Math.floor(Math.random()*100);
    var num2 = Math.floor(Math.random()*100);
    var dummyAnswer1 = Math.floor(Math.random()*(200));
    var dummyAnswer2 = Math.floor(Math.random()*(200));
    var allAnswers=[];
    var switchAnswers= []

    answer = num1+num2;

    document.getElementById("num1").innerHTML = num1;
    document.getElementById("num2").innerHTML = num2;

    allAnswers=[answer,dummyAnswer1,dummyAnswer2];
    for(i=allAnswers.length;i--;){
        switchAnswers.push(allAnswers.splice(Math.floor(Math.random()* (i+1)),1)[0])
    }

    option1.innerHTML = switchAnswers[0];
    option2.innerHTML = switchAnswers[1];
    option3.innerHTML = switchAnswers[2];
}
option1.addEventListener("click", function(){ checkAnswer(0); });
option2.addEventListener("click", function(){ checkAnswer(1); });
option3.addEventListener("click", function(){ checkAnswer(2); });

// Initialize first equation
generate_equation();
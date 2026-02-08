const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const audio = document.getElementById("myAudio");
const audio2 = document.getElementById("myAudio2");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("high-score");
var answer = 0;
var highScore = 0;
var scoreValue = 0;

function generate_equation(){ 
    var num1 = Math.floor(Math.random() * 100) + 1,
        num2 = Math.floor(Math.random() * 100) + 1,
        dummyAnswer1 = Math.floor(Math.random() * 100) / 10,
        dummyAnswer2 = Math.floor(Math.random() * 100),
        allAnswers = [],
        switchAnswers = [];
  
    if(num1 > num2){
      answer = eval(num1 / num2);
      document.getElementById("num1").innerHTML = num1; 
      document.getElementById("num2").innerHTML = num2;
    }
    else{
      answer = eval(num2 / num1);
      document.getElementById("num1").innerHTML = num2; 
      document.getElementById("num2").innerHTML = num1;
    } 
  
    if(Number.isInteger(answer) == false){
      answer = answer.toFixed(1);
    }
  
    allAnswers = [answer, dummyAnswer1, dummyAnswer2];
  
    for (i = allAnswers.length; i--;){
      switchAnswers.push(allAnswers.splice(Math.floor(Math.random() * (i + 1)), 1)[0]);
    };
  
    option1.innerHTML = switchAnswers[0];
    option2.innerHTML = switchAnswers[1];
    option3.innerHTML = switchAnswers[2]; 
  
  };

option1.addEventListener("click",function(){
    if(option1.innerHTML == answer || parseFloat(option1.innerHTML) == parseFloat(answer)){
        audio2.play();
        audio2.addEventListener("ended", function onEnded(){
            scoreValue++;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio2.removeEventListener("ended", onEnded);
        });
    }
    else{
        audio.play();
        audio.addEventListener("ended", function onEnded(){
            if(scoreValue > highScore){ highScore = scoreValue; if(highScoreDisplay) highScoreDisplay.textContent = highScore; }
            scoreValue = 0;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio.removeEventListener("ended", onEnded);
        });
    }
});

option2.addEventListener("click",function(){
    if(option2.innerHTML == answer || parseFloat(option2.innerHTML) == parseFloat(answer)){
        audio2.play();
        audio2.addEventListener("ended", function onEnded(){
            scoreValue++;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio2.removeEventListener("ended", onEnded);
        });
    }
    else{
        audio.play();
        audio.addEventListener("ended", function onEnded(){
            if(scoreValue > highScore){ highScore = scoreValue; if(highScoreDisplay) highScoreDisplay.textContent = highScore; }
            scoreValue = 0;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio.removeEventListener("ended", onEnded);
        });
    }
});

option3.addEventListener("click",function(){
    if(option3.innerHTML == answer || parseFloat(option3.innerHTML) == parseFloat(answer)){
        audio2.play();
        audio2.addEventListener("ended", function onEnded(){
            scoreValue++;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio2.removeEventListener("ended", onEnded);
        });
    }
    else{
        audio.play();
        audio.addEventListener("ended", function onEnded(){
            if(scoreValue > highScore){ highScore = scoreValue; if(highScoreDisplay) highScoreDisplay.textContent = highScore; }
            scoreValue = 0;
            if(scoreDisplay) scoreDisplay.textContent = scoreValue;
            generate_equation();
            audio.removeEventListener("ended", onEnded);
        });
    }
});

generate_equation();
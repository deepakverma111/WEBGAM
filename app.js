let gameSeq = [];
let userSeq = [];
let btns = ["red","yellow","purple","green"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game Started..");
        started = true;
        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx= Math.floor(Math.random() * 4);
    let  randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);

}


function checkAns(idx){
  
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
          setTimeout(levelUp,1000);
        }
    }else{
        h2.innerText= `Game is over!! Your score is ${level} Press any key to start game`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },1000);
        reset();
    }
}


function btnPress(){
    let btn = this;
    btnFlash(btn); 
    userColor = btn.getAttribute("id");
    console.log(userColor);
    userSeq.push(userColor);
    console.log(userSeq);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    gameSeq=[];
    userSeq=[];
    level=0;
    started = false;
}
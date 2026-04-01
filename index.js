let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let newG = document.querySelector(".new");
let msg=document.createElement("div");
let drawMsg=document.createElement("div");
let add=document.querySelector("#heading");
let turn0=true;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
         if(
            pos1Val!="" &&
            pos1Val===pos2Val &&
            pos2Val===pos3Val
         ){
            showWinner(pos1Val);
         disableBoxes();
         return;
         }
    }
};
const resetGame =()=>{
    turn0=true;
    msg.remove();
     drawMsg.remove();
    count = 0;
    enableBoxes();
};
const newGame=()=>{
    turn0=true;
     msg.remove();
      drawMsg.remove();
    count = 0;
    enableBoxes();
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

 let count=0;
for(let box of boxes){
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="O";
            turn0=false;
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
       
        count++;
        if(count==9 && !msg.parentNode){
              add.before(drawMsg);
        drawMsg.innerHTML=`<b>🤔😲Oh Game Draw Try Again!😯🥴</b>`;
        Object.assign(drawMsg.style,{
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        textAlign:"center",
        fontSize:"3rem",
        alignItems:"center"
    });

     const sound = document.querySelector(".drawSound"); 

    sound.currentTime = 0;                                      // play from start 0 means
    sound.play(); 
        }
    });
};
const fireworksLayer = document.createElement("div");
document.body.appendChild(fireworksLayer);

Object.assign(fireworksLayer.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    zIndex: "10000"
});

const celebration=()=>{
    confetti({                                     /*animation from library */
        particleCount:800,
        spread:400,
        origin:{y:0.5}
    });

    const fireworks = new Fireworks(fireworksLayer,{
        rocketsPoint: {min:50,max:100},
        intensity:55
    });

    fireworks.start();

    setTimeout(() => {
        fireworks.stop();
    }, 5000);

    const sounds = document.querySelectorAll(".celebrationSound"); 
sounds.forEach(sound => {
        sound.currentTime = 0;  // start from beginning
        sound.play();
});
};

const showWinner=(winner)=>{
  add.before(msg);
    msg.innerHTML=`<b>🎉CONGRATULATION ${winner}! YOU ARE WINNER🎈🤩🥳</b>`;
    Object.assign(msg.style,{
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        textAlign:"center",
        fontSize:"3rem",
        alignItems:"center"
    });
    disableBoxes();
    celebration();
};
reset.addEventListener("click",resetGame);
newG.addEventListener("click",newGame);

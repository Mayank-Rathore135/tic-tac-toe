let boxes = document.querySelectorAll(".box");
let Restart = document.querySelector("#Restart");
let newgamebtn = document.querySelector(".new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true;//playerX playerO

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const Restartgame =()=>{
    turnO = true;
    enableboxes();
    msgcontainer.classList.add("hide");
}
// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log(" clicked");
//         if(turnO){
//             box.innertext = "O";
//             turnO = false;
            
//         }
//         else{
//             box.innertext = "X";
//             turnO = true;
//         }
//     });
// });

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // Check karein ki box pehle se bhara toh nahi hai
        if (box.innerText === "") { 
            if (turnO) {
                box.innerText = "O"; // Correct: innerText
                turnO = false;
            } else {
                box.innerText = "X"; // Correct: innerText
                turnO = true;
            }
            // Winner check karne ke liye function call karein
           
        }
         box.disable = true;
            checkwinner ();
    });
});

const disableboxes=()=>{
    for(let box of boxes){
        box.disable=true;
    }
};
const enableboxes=()=>{
    for(let box of boxes){
        box.disable=false;
        box.innerText = "";
    }
};

const showwinner=(winner)=>{
    msg.innerText = `congratulation, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
};

const checkwinner = () => {
    for(let pattern of winpatterns){
       let pos1val = boxes[pattern[0]].innerText;
       let pos2val = boxes[pattern[1]].innerText;
       let pos3val = boxes[pattern[2]].innerText;

       if(pos1val !=""&& pos2val!=""&&pos3val!=""){
        if(pos1val===pos2val&&pos2val===pos3val){
            console.log("winner", pos1val);
            showwinner(pos1val);
        }
       }

    }

};

newgamebtn.addEventListener("click",Restartgame);
Restartbtn.addEventListener("click",Restartgame);

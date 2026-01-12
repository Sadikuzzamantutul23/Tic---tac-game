let boxes = document.querySelectorAll(".box");
let resetBtn =document.getElementById("reset-btn");
let newgame=document.getElementById("new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");


let trun0 = true;

const winpattans =[
    [ 0, 1, 2],
    [0, 3, 6 ],
    [0, 4, 8 ],
    [1, 4, 7],
    [2, 4, 6],
    [3, 4, 5],
    [ 6, 7, 8],
];

boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
      if (trun0){
        box.innerText = "X";
        trun0 = false;
      } else {
        box.innerText = "O";
        trun0 = true;
      }
      box.disabled = true;
      chekwinner();

    });
});

 const chekwinner = () => {
    for(let pattern of winpattans){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val= boxes[pattern[2]].innerText;

        if (pos1val !=="" && pos2val !=="" && pos3val !==""){
        if( pos1val === pos2val && pos2val === pos3val);
        showiner(pos1val);
        
        return;
     }
    }
     
 };

  const showiner =(winer) =>{
    msg.innerText = `🎉 Congratulations! Winner is ${winer}`;
    msgcontainer.classList.remove("hide");
  };

   const resetGame = () =>{
    trun0 = true;
    boxes.forEach((box) =>{
        box.innerText ="";
        box.disabled = false;
    });
    msgcontainer.classList.add("hide");
   };

    resetBtn.addEventListener("click",resetGame);
    newgame.addEventListener("click",resetGame);
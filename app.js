let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let result=document.querySelector("#result");

let turno=true;

const disableboxes = () => {
    boxes.forEach((box)=>{
        box.disabled=true;
    })
}

const clearboxes = () => {
    boxes.forEach((box)=>{
        box.innerText="";
    })
}

const winpattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];

alert("player chosed 'O' will starto")

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box is clicked");
        if(turno){
            
        box.innerText="O"
        turno=false
}
        else{
           
            box.innerText="X"
            turno=true;
         }
        box.disabled=true; 
        
        checkWinner();
    });
});


reset.addEventListener("click",()=>{
       disableboxes();
       clearboxes();
       turno=true;
       alert("player chosed 'O' will starto");
       result.style.display="none";
});


const showwinner=(winner)=>{
    result.innerText=`Congratulations, Winner is ${winner}`
    result.style.display="block";
}


checkWinner =() =>{
     for(pattern of winpattern){
        // console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText);
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
         
        if(pos1val!="" && pos2val!="" && pos3val!="")
        {
            if(pos1val==pos2val && pos2val==pos3val){
             showwinner(pos1val);
           disableboxes();
        }

     }
}
};



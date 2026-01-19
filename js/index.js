// game constant & variables
let board = document.getElementById("board");
let inputDir ={x: 0, y: 0};
let foodSound=new Audio('food.mp3');
let gameOverSound=new Audio('gameover.mp3');
let moveSound=new Audio('move.mp3');
// let musicSound=new Audio('music.mp3');
let speed=5;
let lastPaintTime=0;
let snakeArrv=[
    {x: 6, y: 7}
]
 let food ={x: 13,y: 15};// food aray nhi h wo bas ek element h kyunki snake kha kha kr badtha rahega
let scoreBox = document.getElementById("scoreBox");
let score = 0;
// let hiscoreBox = document.getElementById("hiscoreBox");
// let hiscoreval = 0;

// game functions
function main(ctime){
     window.requestAnimationFrame(main);
    //  console.log(ctime);
     if((ctime-lastPaintTime)/1000< 1/speed){
         return;
     }
     lastPaintTime=ctime;

     gameEngine();
    
}
function isCollide(snake){
    // if u bump into yourself
    for(let i=1; i<snakeArrv.length;i++){
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            return true;
        }
        
    }
    // if u bump into the wall
    if(snake[0].x >= 18 || snake[0].x <=0 || snake[0].y >= 18 || snake[0].y <=0 ){
        return true;
    }
   
}
function gameEngine(){
    //part1: Updating the snake array & food
    if(isCollide(snakeArrv)){
        gameOverSound.play();
        // musicSound.pause();
        inputDir ={x: 0, y:0 };
        alert("Game Over.Press Any key to play again");
        snakeArrv=[{x:13 , y:15}];
        // musicSound.play();
        score=0;

    }
    // if u have eaten the food ,increament the score and regenerate the food
    if(snakeArrv[0].y === food.y && snakeArrv[0].x === food.x){
        foodSound.play();
        score += 1;
        // if(score>hiscoreval){
        //     hiscoreval=score;
        //     localStorage.setItem("hiscore",JSON.stringify(hiscoreval));
        //     hiscoreBox.innerHTML = "Hiscore: " + hiscoreval;
        // }
        scoreBox.innerHTML= "score: " + score;
        snakeArrv.unshift({x: snakeArrv[0].x + inputDir.x , y:snakeArrv[0].y +inputDir.y});
        let a= 2;
        let b=16;
        food ={x: Math.round(a + (b-a)*Math.random()), y: Math.round(a + (b-a)*Math.random())}
    }
    // moving the snake
     for(let i=snakeArrv.length-2;i>=0;i--){
        
        snakeArrv[i+1]={...snakeArrv[i]} ;//naya object h jisme snakearr[i] h

     }
     snakeArrv[0].x +=inputDir.x;
     snakeArrv[0].y +=inputDir.y;

    // part2: display  snake 
    //display the snake
    board.innerHTML = "";
    snakeArrv.forEach((e,index)=>{
        snakeElement= document.createElement('div');
        snakeElement.style.gridRowStart=e.y;
        snakeElement.style.gridColumnStart =e.x;
        
        if(index === 0){
            snakeElement.classList.add('head');

        }
        else{
            snakeElement.classList.add('snake');
        }
        
        board.appendChild(snakeElement);
    });
    //display the food
        foodElement= document.createElement('div');
        foodElement.style.gridRowStart=food.y;
        foodElement.style.gridColumnStart=food.x;
        foodElement.classList.add('food');
        board.appendChild(foodElement);

}










// main logic starts here
// let hiscore=localStorage.getItem("hiscore");
// if(hiscore=== null){
//     localStorage.setItem("hiscore", JSON.stringify(hiscoreval))
// }
// else{
//     hiscoreval= JSON.parse(hiscore);
//     hiscoreBox.innerHTML ="Hiscore: " + hiscore;
// }
window.requestAnimationFrame(main);
window.addEventListener('keydown', e=>{
  inputDir={x: 0,y: 1} // start the game
  moveSound.play();
  switch(e.key){
    case "ArrowUp":
        console.log("ArrowUp");
        inputDir.x= 0;
        inputDir.y= -1;
        break;
    case "ArrowDown":
         console.log("ArrowDown");
         inputDir.x=0;
         inputDir.y=1;
         break;
    case "ArrowRight":
        console.log("ArrowRight");
        inputDir.x= 1;
        inputDir.y= 0;
        break;
    case "ArrowLeft":
        console.log("ArrowLeft");
        inputDir.x= -1;
        inputDir.y= 0;
        break;
    default:
        break;
  }
});
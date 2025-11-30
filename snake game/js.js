const parent = document.querySelector(".parent");
const foodElement=document.createElement("div");
const body=document.querySelector("body");
const score=document.querySelector(".score");
const snakeElement=[];
snakeElement[0]=document.createElement("div");

foodElement.classList.add("food");
body.appendChild(foodElement);

snakeElement[0].classList.add("head");
body.appendChild(snakeElement[0]);

for(i=0;i<100;i++){
    
    const temp=document.createElement("div");
    temp.classList.add("block");
    parent.appendChild(temp);
    
}i=0;

const blocks=document.querySelectorAll(".block");


class animal{
    
    constructor(a,b){
        
        this.position=a;
        this.direction=parseInt(b/25);
    }
    set_postion(a){
        
        this.position=a;
    }
    set_direction(a){
        this.direction=a;
    }
    set(a,b){
        
        this.position=a;
        this.direction=b;
    }
    
};
class edible{
    
    constructor(a){
        
        this.position=a;
    }
    set(a){
        
        this.position=a;
    }
    
};
class track{

    constructor(a,b){

        this.position=a;
        this.direction=b;
    }
    set(a,b){
        
        this.position=a;
        this.direction=b;
    }

}
var food=new edible(generate());
set_foodElement();

var snake=[];
snake[0]= new animal(generate(),generate());
set_snakeElement();
if(check_collision()){alert("Collision occured");}

var tracker=[];
tracker[0]=new track(snake[0].position,snake[0].direction);

const mainInterval=setInterval(start_game,500);
var count=1;
var input_count=0;

function start_game(){
 
    var length=snake.length;
    var q=0;
    input_count=0;
    
    for(q=0;q<count;q++){
        
        tracker[q].set(snake[q].position,snake[q].direction);
    }
    
    movement_control();
    score.innerHTML="Score:<br>"+(count-1);
    
    if(snake[0].position==food.position){
        
        set_food_position();
        
        // clearInterval(mainInterval);
        
        snakeElement[count]=document.createElement("div");
        snakeElement[count].classList.add("snake");
        body.appendChild(snakeElement[count]);
        snake[count]= new animal;
        tracker[count]=new track;

count++;
}
var c;
for(c=1;c<count;c++){

    snake[c].set(tracker[c-1].position,snake[c-1].direction);
    set_snakeElementBody(c);
}
if(count>=5){
    check_game_loss();
   
}
   
body.onkeydown=check_key;


function check_key(e){ 
    // console.log(e);
    if(input_count==0){
    
    if(snake[0].direction==0){
        

    switch (e.key) {
        case "ArrowUp":
            
            // console.log("up");
            direction_control(e.key);
        break;

        case "ArrowRight":
            
            // console.log("right");
            direction_control(e.key);
        break;

        case "ArrowLeft":
            
            // console.log("left");
            direction_control(e.key);
        break;
    }
}
    
else if(snake[0].direction==1){

    switch (e.key) {
        case "ArrowUp":
            
            // console.log("up");
            direction_control(e.key);
        break;

        case "ArrowRight":
            
            // console.log("right");
            direction_control(e.key);
        break;

        case "ArrowDown":
            
            // console.log("left");
            direction_control(e.key);
        break;
    }
}

else if(snake[0].direction==2){

    switch (e.key) {
        case "ArrowDown":
            
            // console.log("up");
            direction_control(e.key);
        break;

        case "ArrowRight":
            
            // console.log("right");
            direction_control(e.key);
        break;

        case "ArrowLeft":
            
            // console.log("left");
            direction_control(e.key);
        break;
    }
}

else {
    switch (e.key) {
        case "ArrowUp":
            
            // console.log("up");
            direction_control(e.key);
        break;

        case "ArrowDown":
            
            // console.log("right");
            direction_control(e.key);
        break;

        case "ArrowLeft":
            
            // console.log("left");
            direction_control(e.key);
        break;
    }

}  

}
input_count++;
}
}
var temp=-1;
function generate(){

    let x=parseInt(Math.random()*100);
    if(temp==x){generate();}
    else{
    temp=x;
    return x;

    }   
}

function set_foodElement(){

    let x=(food.position%10)*50;
    foodElement.style.left=x+"px";

    x=parseInt(food.position/10)*50;
    foodElement.style.top=x+"px";
    
}
function set_snakeElement(){

    let x=(snake[0].position%10)*50;
    snakeElement[0].style.left=x+"px";

    x=parseInt(snake[0].position/10)*50;
    snakeElement[0].style.top=x-500+"px";
}
function set_snakeElementBody(z){

    let x=(snake[z].position%10)*50;
    snakeElement[z].style.left=x+"px";

    x=parseInt(snake[z].position/10)*50;
    snakeElement[z].style.top=x-500-(z)*50+"px";
}
function check_collision(){

    let check=0;
    let j;
  for(j=0;j<count;j++){

    if(snake[j].position==food.position){check++;break;}
  }
    
    if(check==0){return false;}
    else{return true;}
    
}
function direction_control(a){

    switch (a) {
        case "ArrowUp":
            
            // snake[0].position=snake[0].position-10;
            set_snakeElement();
            snake[0].direction=0;
            console.log(snake[0].position);

            break;

        case "ArrowDown":
            
            // snake[0].position=snake[0].position+10;
            set_snakeElement();
            snake[0].set_direction(2);
            console.log(snake[0].position);

            break;

        case "ArrowRight":
            
            // snake[0].position=snake[0].position+1;
            set_snakeElement();
            snake[0].set_direction(1);
            console.log(snake[0].position);

            break;

        case "ArrowLeft":
            
            // snake[0].position=snake[0].position-1;
            set_snakeElement();
            snake[0].set_direction(3);
            console.log(snake[0].position);

            break;
    
    }

}

function movement_control(){

    if(snake[0].position%10==9 && snake[0].direction==1){

        snake[0].position=snake[0].position-9;
        set_snakeElement();  
    }
    else if(snake[0].position%10==0 && snake[0].direction==3){

        snake[0].position=snake[0].position+9;
        set_snakeElement();  
    }
    else if(parseInt(snake[0].position/10)==0 && snake[0].direction==0){

        snake[0].position=snake[0].position+90;
        set_snakeElement();  
    }
    else if(parseInt(snake[0].position/10)==9 && snake[0].direction==2){

        snake[0].position=snake[0].position-90;
        set_snakeElement();  
    }



    else if(snake[0].direction==0){
    
        snake[0].position=snake[0].position-10;
        set_snakeElement();        
    }
    else if(snake[0].direction==1){

        snake[0].position=snake[0].position+1;
        set_snakeElement(); 
    }
    else if(snake[0].direction==2){

        snake[0].position=snake[0].position+10;
        set_snakeElement(); 
    }
    else{

        snake[0].position=snake[0].position-1;
        set_snakeElement(); 
    }

}
function set_food_position(){

    food.set(generate());
    set_foodElement();

    if(check_collision()){set_food_position();}
    
}

function set_snake_body(number){

    snake[number].set_postion(snake[number-1].position);
    set_snakeElementBody(number);
}

function check_game_loss(){
let p=0
    snake.forEach(element => {
        
        if(element.position==snake[0].position){

            p++
        }
        if(p==2){

            clearInterval(mainInterval);
            score.innerHTML="Lost";
        }

    });

}

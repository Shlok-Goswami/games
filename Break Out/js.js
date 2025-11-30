const parent = document.querySelector(".parent");
const catcher=document.getElementById("catcher");                                      
const ball=document.getElementById("ball");             
const tilesbox = document.querySelector(".tiles");        
const start=document.querySelector(".start-button");
const loose_screen=document.querySelector(".loose-screen");
const score=document.querySelector(".score");
const tileselement=[];
let is_started=false;
for(i=0;i<30;i++){

    let temp = document.createElement("div");
    tilesbox.appendChild(temp);
    temp.classList.add("tile");
    tileselement[i]=temp;
    temp=null;
    
}

const catcher_width=catcher.getBoundingClientRect().width;
const ball_height=ball.getBoundingClientRect().height;
const ball_width=ball.getBoundingClientRect().width;
const tile_width=tileselement[0].getBoundingClientRect().width;
const tile_height=tileselement[0].getBoundingClientRect().height;

                                                                                                                                                                    //
                                                                                                                                                                    //
                                                                                                                                                                    //
                                                                                                                                                                    //
                                                                                                                                                                    
                                                                                                                                                                    
                                                                                                                                                                    class catcher_class{
                                                                                                                                                                        
                                                                                                                                                                        constructor(a,b){
                                                                                                                                                                            
        this.up=a;
        this.left=b;
        this.right=this.left+catcher_width;
    }
    set(a,b) {
        this.up=a;
        this.left=b;
        this.right=this.left+catcher_width;
        
    }
    
}
class ball_class{
    
    constructor(a,b){
        
        this.up=a;
        this.left=b;
        this.down=this.up + ball_height;
        this.right=this.left + ball_width;
        
    }
    set(a,b){
        this.up=a;
        this.left=b
        this.down= a + ball_height;
        this.right= b + ball_width;
    }
    set_up(a){
        
        this.down=a;
        this.up=this.down - ball_height;
    }
    show_data(){

        console.log(this.up,this.down,this.left,this.right);
    }
}
class tiles_class{
    
    constructor(a,b){
        
        this.down=a;
        this.left=b;
        this.right=this.left + tile_width;
        this.up=this.down-tile_height;
        
    }
    set(a,b){
        
        this.down=a;
        this.left=b;
        this.right=this.left + tile_width;
        this.up=this.down-tile_height;
    }
}

const catcherobj =new catcher_class(catcher.getBoundingClientRect().top,catcher.getBoundingClientRect().left);
const ballobj = new ball_class(ball.getBoundingClientRect().top,ball.getBoundingClientRect().left);
const tileobjs=[];
var parentleft=parent.getBoundingClientRect().left;
var parenttop=parent.getBoundingClientRect().top;
var tilestyleleft=parentleft,tilestyletop=parenttop;
for(i=0;i<30;i++){
    

    if(i%10==0 && i!=0){tilestyleleft=parentleft;tilestyletop=tilestyletop+tile_height;}
    if(i<10){
        
        tileselement[i].style.left=tilestyleleft+"px";
        tilestyleleft=tilestyleleft+tile_width;
        tileselement[i].style.top=tilestyletop+"px";

    }
    else if(i<20){

        tileselement[i].style.left=tilestyleleft+"px";
        tilestyleleft=tilestyleleft+tile_width;
        tileselement[i].style.top=tilestyletop+"px";
    }
    else if(i<30){

        tileselement[i].style.left=tilestyleleft+"px";
        tilestyleleft=tilestyleleft+tile_width;
        tileselement[i].style.top=tilestyletop+"px";
    }


    tileobjs[i]=new tiles_class(tileselement[i].getBoundingClientRect().bottom,tileselement[i].getBoundingClientRect().left);
   
}



//
//
//
//

function join_ball_and_catcher(){

    
ballobj.set_up(catcherobj.up);
ballobj.left=(catcherobj.left + catcherobj.right)/2-(ball_width)/2;

ball.style.top=ballobj.up+"px";
ball.style.left=ballobj.left + "px";

}
join_ball_and_catcher();

catcher.style.top=catcherobj.up + "px";
catcher.style.left=catcherobj.left + "px";

//-------------------------------------------------------------------------------------------------------------------------------------------------------------------

//-------------------------------------------------------------------------------------------------------------------------------------------------------------------

var left_motion_interval;
var right_motion_interval;

document.onkeydown=function(e){


    if(e.code=="ArrowLeft"){ 

         left_motion_interval = setTimeout(catcher_left_motion,0);

    }
    else if(e.code=="ArrowRight"){

        right_motion_interval = setTimeout(catcher_right_motion,0)
    }
    else{}
}

document.onkeyup=function(e){

    if(e.code=="ArrowLeft"){

        clearTimeout(left_motion_interval);
    }        
     
    else if(e.code=="ArrowRight"){

        clearTimeout(right_motion_interval);
    }
    else{ } 
}

function catcher_left_motion(){

if(catcherobj.left>110){
    catcherobj.left=catcherobj.left-10;
    catcher.style.left=catcherobj.left + "px";
    catcherobj.set(catcherobj.up,catcherobj.left);

    if(is_started==false){

        join_ball_and_catcher();
    }
}
    
}
function catcher_right_motion(){

if(catcherobj.left<670){
    catcherobj.left=catcherobj.left+10;
  
    catcher.style.left=catcherobj.left + "px";
    catcherobj.set(catcherobj.up,catcherobj.left);

    if(is_started==false){

        join_ball_and_catcher();
    }
}
}

//----------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------
var gameinterval,v1,v2,a1,a2;
var temp=0;


function ball_movement(){
    
    if(temp==0){
        ballobj.set_up(catcherobj.up);
        ballobj.left=(catcherobj.left + catcherobj.right)/2-(ball_width)/2;
        
        ball.style.top=ballobj.up+"px";
        ball.style.left=ballobj.left + "px";
        temp=1;
    }
    
    ballobj.left=ballobj.left+(v1*a1*3);
    ballobj.up=ballobj.up-(v2*a2*3);

    

    ball.style.left=ballobj.left+"px";
    ball.style.top=ballobj.up+"px";
    
    ballobj.set(ballobj.up, ballobj.left); 
    
}
function assign_direction(){

    v1=Math.random();
    v2=Math.random();

    if(v1<0.3 || v1>0.7){
       assign_direction();
    }
    if(v2<0.3 || v2>0.7){
        assign_direction();
    }
    
    a1=Math.random();
    if(a1<0.5){a1=1;}
    else{a1=-1;}
    a2=1;
    
}

function ball_control(){
    
    if(ballobj.right>805){
        
        a1=a1*(-1);
    }
    else if(ballobj.left<100){

        a1=a1*(-1);
    }
    else if(ballobj.up<0){

        a2=a2*(-1);
    }
    else if((ballobj.left+ ballobj.right)/2<catcherobj.right && (ballobj.left+ ballobj.right)/2>catcherobj.left && ballobj.down>=catcherobj.up){


        a2=a2*(-1);
    }
    else if(((ballobj.left+ ballobj.right)/2>catcherobj.right || (ballobj.left+ ballobj.right)/2<catcherobj.left) && ballobj.down>catcherobj.up +7){

        game_lost();
        
    }
    
}
let length =tileselement.length;
function remove_element(){

    tileselement[i].remove();
    tileobjs[i].set(-100,-100);
    length--;
    score_count();
}
function score_count(){

    score.innerHTML="Score= "+(30-length);
}
function check_collision(){
    
    
    for(i=0;i<30;i++){
        
         if((ballobj.up+ ballobj.down)/2<tileobjs[i].down && (ballobj.up+ ballobj.down)/2>tileobjs[i].up && ballobj.left<tileobjs[i].left && ballobj.right>tileobjs[i].left ){
            
             a1=a1*(-1);
             console.log("hi lol");
             remove_element();
                      
         }
        else if((ballobj.up+ ballobj.down)/2<tileobjs[i].down && (ballobj.up+ ballobj.down)/2>tileobjs[i].up && ballobj.left<tileobjs[i].right && ballobj.right>tileobjs[i].right  ){
            
             a1=a1*(-1);
             remove_element();
             console.log("hi lol");
                       
         }
         else if(ballobj.up<tileobjs[i].down && (ballobj.left+ ballobj.right)/2>tileobjs[i].left &&  (ballobj.left+ ballobj.right)/2<tileobjs[i].right && (ballobj.up+ ballobj.down)/2>tileobjs[i].down ){

            a2=a2*(-1);
            remove_element();
            console.log("hi" ,length);          
            
        }
        else if((ballobj.left+ ballobj.right)/2>tileobjs[i].left &&  (ballobj.left+ ballobj.right)/2<tileobjs[i].right && ballobj.up<tileobjs[i].up){
            remove_element();
            console.log("hi from up");

        }
       
        
    }
    
}
function game_lost(){
    
    clearInterval(gameinterval);
    loose_screen.style.backgroundColor="black";
    loose_screen.style.zIndex=10;
    loose_screen.innerHTML="You loose suckerrr!!!  hahahahaha";
    
}
function game_won(){
    
    clearInterval(gameinterval);
    loose_screen.style.backgroundColor="black";
    loose_screen.style.zIndex=10;
    loose_screen.innerHTML="Congratulations!!! You have won the game \n press enter to go to the next level ";
    
}


score_count();
assign_direction();
start.addEventListener("click",myfunction);
function myfunction(){
    start.removeEventListener("click",myfunction);
    
    
    gameinterval = setInterval(start_game,10);
    function start_game(){
        is_started=true;
        
        ball_movement();   
        ball_control();  
        
        if(ballobj.up<190){
            
            
            check_collision();
        }
        
        if(length==0){
            
            game_won();
        }
    }
    
}



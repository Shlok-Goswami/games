var sh=document.querySelectorAll(".shand");
var mh=document.querySelectorAll(".mhand");
var hh=document.querySelectorAll(".hhand");


setInterval(set,10);

function set(){
    
    var d=new Date();
    var sec=d.getSeconds();
    var min=d.getMinutes();
    var hour=d.getHours();

for(i=0;i<sh.length;i++){

    sh[i].setAttribute("style","top:"+(i+1)*(Math.cos(((2*Math.PI)/60)*sec))*(-30)+"px;right:"+(i+1)*(Math.sin(((2*Math.PI)/60)*sec))*(-30)+"px;");
    sh[i].innerHTML=""+sec;

    mh[i].setAttribute("style","top:"+(i+1)*(Math.cos(((2*Math.PI)/60)*min))*(-30)+"px;right:"+(i+1)*(Math.sin(((2*Math.PI)/60)*min))*(-30)+"px;");
    mh[i].innerHTML=""+min;

    hh[i].setAttribute("style","top:"+(i+1)*(Math.cos(((2*Math.PI)/60)*hour))*(-30)+"px;right:"+(i+1)*(Math.sin(((2*Math.PI)/60)*hour))*(-30)+"px;");
    hh[i].innerHTML=""+hour;
}
}
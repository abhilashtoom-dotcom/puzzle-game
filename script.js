var rows=5;
var columns=5;
var turns=0;
var currTile;
var otherTile;

window.onload=function(){
for(let r=0;r<rows;r++){
    for(let c=0;c<columns;c++){
        let tile=document.createElement("img");
        tile.src="blank.jpg";
        tile.addEventListener("dragstart",start);
tile.addEventListener("dragover",dragOver);
tile.addEventListener("dragenter",dragEnter);
tile.addEventListener("dragleave",dragLeave);
tile.addEventListener("drop",drop);
tile.addEventListener("dragend",end);

      
        
        document.getElementById("board").append(tile);

    }
}
}

let pieces=[];
for(let i=1;i<rows*columns;i++){
    pieces.push(i.toString());
}

for(let i=0;i<pieces.length;i++){
    let tile=document.createElement("img");
    tile.src= pieces[i] + ".jpg";

tile.addEventListener("dragstart",start);
tile.addEventListener("dragover",dragOver);
tile.addEventListener("dragenter",dragEnter);
tile.addEventListener("dragleave",dragLeave);
tile.addEventListener("drop",drop);
tile.addEventListener("dragend",end);
      document.getElementById("pieces").append(tile);

}


function start(){
currTile=this;
}
function dragOver(e){
e.preventDefault();
}
function dragEnter(e){
e.preventDefault();
}
function dragLeave(){

}
function drop(){
otherTile=this;
}
function end(){
if(otherTile.src.includes("blank")){
let currImg=currTile.src;
currTile.src=otherTile.src;
otherTile.src=currImg;

turns++;
document.getElementById("turns").innerText=turns;
}
}
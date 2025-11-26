const canvas=document.getElementById('mazeCanvas';)
const pen=canvas.getContext('2D');
const.width=canvas.width;
const.height=canvas.height;
let cellsize=40;
const playerradius=cellsize/2-5;
const endradius=cellsize/2-5;
let trail=[];
// let generatedmaze;
let solutionpath;
let points=0;
const cols=Math.floor(width/cellsize);
const rows=Math.floor(height/cellsize);
const player1={
    x:0,
    y:0,
    color:'red',
};
const end={
    x:cols-1,
    y:rows-1,
    color:'blue',
};
document.querySelector('.startbtn').
       adddEventListener('click',function(){
        resetplayerpos();
        clearScreen();
        Setup();
        draw();
        addListener();
        displayHidden();
       });

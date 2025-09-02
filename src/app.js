
function myMove (){
let id =null;
const x =  document.getElementById("animate");
let position = 0 ;
 id = setInterval(frame , 10);
function frame(){
    if (position === 650){
        clearInterval(id)
    } else{
        position++
        x.style.bottom = position + "px"
       x.style.left = position + "px"

        }
}

}


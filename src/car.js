function myMoveCar(){
    id = 0;
    const y = document.getElementById("animate")
     id = setInterval(fram, 8);
    let pos = 0;
    function fram(){
        if (pos ===600 ){
            clearInterval(id)
        } else{
           pos++
           y.style.top = pos + "px"
           y.style.left = pos + "px"

        }
       
    }
}

let button = document.querySelector("button");
let mode = "light";

button.addEventListener("click", () => {
    if(mode === "light"){
        mode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
        button.style.backgroundColor = "rgb(59, 55, 55)";
        button.style.color = "rgba(135, 146, 73, 1)";
    }
    else{
        mode = "light";
        document.querySelector("body").style.backgroundColor = "pink";
        button.style.backgroundColor = "aquamarine";
        button.style.color = "black";
    }
    
    console.log(mode);
    
})
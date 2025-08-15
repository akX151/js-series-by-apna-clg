let btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", () => {
    console.log("button1 was clicked - handler1");
    // console.log(evt);
    // console.log(evt.type);
    
});
btn1.addEventListener("click", () => {
    console.log("button1 was clicked - handler2");
    
});

let handler3 = () => {
    console.log("button1 was clicked - handler3");
    
};

btn1.addEventListener("click", handler3);

btn1.addEventListener("click", () => {
    console.log("button1 was clicked - handler4");
    
});

btn1.removeEventListener("click", handler3);











// let btn1 = document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("Btn1 was clicked");
//     let a = 25;
//     a++;
//     console.log(a);
    
// }

// let div = document.querySelector("#box");
// div.onmouseover = () => {
//     console.log("OOO Hello!");
//     let a = 45;
//     a -= 40;
//     console.log("I think it increases: ", a);
// }
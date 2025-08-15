
let btn = document.createElement('button');
btn.innerHTML = "<i>Click Me</i>";

document.querySelector("body").append(btn);

btn.style.backgroundColor = "red";
btn.style.color = "white";


//Q2.
let para = document.querySelector("p");
para.classList.add("newClass");

let heading = document.querySelector("h2");
console.dir(heading);

heading.innerText = heading.innerText + " From Apna College Student.";


let divs = document.querySelectorAll(".box");
// using loop
let idx = 0;
for(let div of divs){
    div.innerText = `new unique value ${idx}`;
    idx++;
}


// divs[0].innerText = "1.New Test added";
// divs[1].innerText = "2.New Test added";
// divs[2].innerText = "3.New Test added";  // both doing the same work

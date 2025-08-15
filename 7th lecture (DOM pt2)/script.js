let heading = document.createElement("h1");
heading.innerText = "Heading created with javaScript!";

let div = document.querySelector("div");
div.before(heading);

// heading.remove();

// document.querySelector("p").remove();







let btn = document.createElement("button");
btn.innerText = "After para!";

let p = document.querySelector("p");
p.after(btn);
btn.style.backgroundColor = "blue";
btn.style.color = "red";
btn.style.height = "30px";
btn.style.width = "100px";









// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me!";
// let div = document.querySelector("div");
// div.append(newBtn)
// div.prepend(newBtn);
// div.before(newBtn)
// div.after(newBtn);








// let div = document.querySelector("div");
// console.log(box);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// let p = document.querySelector("p");
// console.log(p.getAttribute("class"));

// let pa = document.querySelector("p");
// console.log(p.setAttribute("class", "newClass"));





// let div = document.querySelector("div");
// console.log(div);

// div.style.backgroundColor = "green";
// div.style.backgroundColor = "purple";
// // div.style.visibility = "hidden";

// div.style.fontSize = "12px";
// div.style.fontWeight = "bold";

// div.innerText = "Hello"
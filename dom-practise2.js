let newBtn = document.createElement("button");

newBtn.innerText = "Click Me!";

newBtn.style.color = "white";
newBtn.style.backgroundColor = "red";

document.querySelector("body").prepend(newBtn);

//q2
let para = document.querySelector("p");

console.log(para);              // Should show the <p> element
console.log(para.className);    // Should print: para

para.classList.add("newClass");

console.log(para.className);    // Should print: para newClass
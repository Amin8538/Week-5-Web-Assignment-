
// Part 1: Variable declarations and conditionals
let x = 4;
let y = 8;

if (x > y) {
  console.log("x is greater than y");
} else {
  console.log("x is less than or equal to y");
}

// Part 2: Custom functions
function greet(name) {
  console.log(`Hello, ${name}!`);
}

function add(a, b) {
  return a + b;
}

greet("Amin");
console.log(add(2, 3));

// Part 3: Loop examples
for (let i = 0; i < 5; i++) {
  console.log(`Iteration ${i}`);
}

let fruits = ["Apple", "Banana", "Cherry"];
for (let fruit of fruits) {
  console.log(fruit);
}

// Part 4: DOM interactions
let header = document.getElementById("header");
header.style.color = "blue";

let btn = document.getElementById("btn");
btn.addEventListener("click", () => {
  let output = document.getElementById("output");
  output.innerHTML = "Button clicked!";
});

let currentTime = new Date().toLocaleTimeString();
document.getElementById("header").innerHTML += ` ${currentTime}`;

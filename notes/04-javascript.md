# 04 · JavaScript

**JavaScript** adds **behavior** to the page: reacting to clicks, changing content, validating forms.

```html
<!-- at the end of <body>, or in <head> with defer -->
<script src="script.js" defer></script>
```

## Variables and types

```js
const name = "Ada";      // cannot be reassigned
let age = 28;            // can change
// var  → old way, avoid

typeof "text";   // "string"
typeof 42;       // "number"
typeof true;     // "boolean"
typeof [];       // "object"  (arrays are objects)
typeof undefined // "undefined"
```

Template strings: `` `Hello, ${name}!` ``

## Operators

```js
5 + 2; 5 - 2; 5 * 2; 5 / 2; 5 % 2;  // arithmetic
5 === "5";   // false → strict comparison (always prefer ===)
5 == "5";    // true  → converts types
true && false; true || false; !true; // logic
```

## Conditionals

```js
if (age >= 18) {
  console.log("Adult");
} else if (age >= 12) {
  console.log("Teen");
} else {
  console.log("Child");
}

const status = age >= 18 ? "adult" : "minor"; // ternary
```

## Loops

```js
for (let i = 1; i <= 5; i++) console.log(i);

let n = 3;
while (n > 0) { console.log(n); n--; }

for (const lang of ["HTML", "CSS", "JS"]) console.log(lang);
```

## Functions

```js
function greet(name) {
  return `Hi, ${name}!`;
}

const double = (x) => x * 2; // arrow function
```

## Arrays and objects

```js
const langs = ["HTML", "CSS"];
langs.push("JavaScript");            // add
langs.length;                        // 3
langs.map((l) => l.toUpperCase());   // transform
langs.filter((l) => l.length > 3);   // filter
langs.includes("CSS");               // true

const pioneer = { name: "Grace Hopper", year: 1952 };
pioneer.name;            // "Grace Hopper"
pioneer.language = "COBOL";
```

## DOM: changing the page

```js
const title = document.querySelector("h1");
title.textContent = "New title";
title.classList.add("highlight");

const item = document.createElement("li");
item.textContent = "New item";
document.querySelector("ul").appendChild(item);
```

## Events

```js
const button = document.querySelector("#btn");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
```

## Debugging tips

- `console.log()` everything you are unsure about
- Open DevTools with **F12** → *Console* tab to see errors
- Read the error message: it says the file and the line

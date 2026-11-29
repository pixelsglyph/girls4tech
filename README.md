# EBANX Girls4Tech 💻

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)

> Coding program for women in tech. Study notes, exercises and a final project built while taking the course.

## About the course

**Girls4Tech** was born in 2018 from a partnership between **EBANX** and **Junior Achievement**, with two main goals: sharing knowledge and sparking women's interest in programming.

I took the online course in 2019. It is based on video lessons taught by EBANX developers, with evaluations, support materials and a discussion forum for students. It is on demand and divided into 3 modules (Introduction, HTML and CSS). After the course I kept studying on my own and added **JavaScript** and **Git** to this repository.

## Repository structure

```
girls4tech/
├── notes/                 # Study notes, one file per topic
│   ├── 01-introduction.md
│   ├── 02-html.md
│   ├── 03-css.md
│   ├── 04-javascript.md
│   └── 05-git.md
├── exercises/             # Small practice exercises
│   ├── 01-html/           # Semantic page, lists, links, images, tables
│   ├── 02-css/            # Selectors, box model, flexbox, pseudo-classes, filters
│   └── 03-javascript/     # Variables, functions, arrays, DOM and events
└── project/               # Final project: "Women in Computing" page
```

## What I learned

| Topic | Highlights | Notes |
|---|---|---|
| Introduction | Women in computing history, how a web page works | [01-introduction](notes/01-introduction.md) |
| HTML | Document structure, semantic tags, text formatting, links, images, lists, tables | [02-html](notes/02-html.md) |
| CSS | Selectors and cascade, box model, typography, flexbox, pseudo-classes, filters, transforms | [03-css](notes/03-css.md) |
| JavaScript | Variables, types, conditionals, loops, functions, arrays, objects, DOM, events | [04-javascript](notes/04-javascript.md) |
| Git | init, add, commit, branch, merge, push, pull, good commit messages | [05-git](notes/05-git.md) |

## Course syllabus

<details>
<summary><strong>Module 1 – Introduction</strong></summary>

- Brief history of women in computing
- Why learn programming?
- How a web page works
- A short history of HTML and CSS
</details>

<details>
<summary><strong>Module 2 – HTML</strong></summary>

- What is HTML? What is a tag? Initial structure of an HTML file
- `<!DOCTYPE>`, `<head>`, `<title>`, `<meta>`, `<body>`
- Headings (`h1`–`h6`) and paragraphs (`p`)
- Formatting: `b`/`strong`, `i`/`em`, `small`, `mark`
- Opening and closing tags (correct and wrong examples)
- Images (`img`: `src`, `alt`, `title`) and links (`a`: `href`, `target`)
- Lists: ordered (`ol`), unordered (`ul`) and definition (`dl`)
- Tables: `table`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`, `colspan`, `rowspan`
</details>

<details>
<summary><strong>Module 3 – CSS</strong></summary>

- What is CSS? Initial structure of a CSS file
- Selectors: element, class, ID, descendant (cascading)
- Inline, internal and external CSS
- Text: font family, size, weight, line height, color, alignment
- `div` and the box model: width/height, margin, padding, background, border
- Images: filters and rotation
- Links: `:link`, `:visited`, `:hover`, `:active` and `cursor`
- Positioning with Flexbox
</details>

## How to run

No installation needed. Clone the repository and open any `index.html` in your browser:

```bash
git clone https://github.com/pixelsglyph/girls4tech.git
cd girls4tech
```

Then open `project/index.html` (or any file inside `exercises/`). The VS Code **Live Server** extension is a handy way to see changes live.

## Useful resources

- [MDN Web Docs](https://developer.mozilla.org/) – reference for HTML, CSS and JavaScript
- [W3C Markup Validator](https://validator.w3.org/) – check your HTML
- [Flexbox Froggy](https://flexboxfroggy.com/) – learn flexbox by playing
- [Learn Git Branching](https://learngitbranching.js.org/) – interactive Git practice
- [javascript.info](https://javascript.info/) – modern JavaScript tutorial

# 03 · CSS

**CSS** (Cascading Style Sheets) controls the **appearance** of a page.

## Syntax

```css
selector {
  property: value;
}
```

## Three ways to add CSS

```html
<!-- 1. Inline: only for that element (avoid) -->
<p style="color: purple;">Text</p>

<!-- 2. Internal: inside <head> -->
<style>
  p { color: purple; }
</style>

<!-- 3. External: a separate file (recommended) -->
<link rel="stylesheet" href="style.css">
```

## Selectors

```css
p { }              /* element                 */
.card { }          /* class   (reusable)      */
#header { }        /* id      (unique)        */
nav a { }          /* descendant: a inside nav */
h1, h2 { }         /* group                   */
```

**Cascade and specificity:** when two rules conflict, the more specific one wins
(inline > id > class > element). If they have the same weight, the last one wins.

## Text

```css
body {
  font-family: "Poppins", Arial, sans-serif; /* font type   */
  font-size: 16px;                           /* size        */
  font-weight: 700;                          /* weight      */
  line-height: 1.6;                          /* line spacing*/
  color: #333;                               /* color       */
  text-align: center;                        /* alignment   */
}
```

## Box model

Every element is a box: **content → padding → border → margin**.

```css
.box {
  width: 300px;
  height: 150px;
  padding: 16px;              /* space inside  */
  border: 2px solid #6c2bd9;
  margin: 24px auto;          /* space outside (auto centers horizontally) */
  background-color: #f3ecff;
  box-sizing: border-box;     /* width already includes padding and border */
}
```

`<div>` is a generic container with no meaning – great for grouping and styling.

## Flexbox

```css
.container {
  display: flex;
  justify-content: space-between; /* main axis  */
  align-items: center;            /* cross axis */
  gap: 16px;
  flex-wrap: wrap;
}
```

## Images: filters and rotation

```css
img.gray    { filter: grayscale(100%); }
img.blur    { filter: blur(2px); }
img.rotate  { transform: rotate(15deg); }
img:hover   { filter: none; transform: scale(1.05); transition: 0.3s; }
```

## Link states (pseudo-classes)

Order matters – remember **LoVe HAte**:

```css
a:link    { color: #6c2bd9; }   /* not visited   */
a:visited { color: #9b59b6; }   /* visited       */
a:hover   { color: #e91e63; cursor: pointer; }  /* mouse over */
a:active  { color: #c2185b; }   /* being clicked */
```

## Responsive design (beyond the course)

```css
@media (max-width: 600px) {
  .container { flex-direction: column; }
}
```

## CSS variables

```css
:root { --primary: #6c2bd9; }
button { background: var(--primary); }
```

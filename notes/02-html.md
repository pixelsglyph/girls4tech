# 02 · HTML

**HTML** (HyperText Markup Language) describes the **structure** of a page using **tags**.
A tag usually has an opening and a closing part: `<p>content</p>`. Some are self-closing, like `<img>` and `<br>`.

## Initial structure

```html
<!DOCTYPE html>          <!-- tells the browser this is HTML5 -->
<html lang="en">
  <head>                 <!-- information about the page (not visible) -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Short summary for search engines">
    <title>Page title (shows in the browser tab)</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>                 <!-- everything visible goes here -->
    <h1>Hello, world!</h1>
  </body>
</html>
```

## Text

```html
<h1>Main title</h1>  <!-- only one h1 per page -->
<h2>Section</h2>
<h3>Subsection</h3>

<p>A paragraph.</p>

<strong>important</strong>  <!-- bold with meaning -->   <b>just bold</b>
<em>emphasis</em>           <!-- italic with meaning --> <i>just italic</i>
<small>small print</small>
<mark>highlighted</mark>
```

> `<big>` was shown in the course but is **obsolete** in HTML5 – use CSS (`font-size`) instead.

### Nesting: right vs. wrong

```html
<!-- ✅ correct: the last tag opened is the first closed -->
<p><strong>Hello</strong></p>

<!-- ❌ wrong: tags overlap -->
<p><strong>Hello</p></strong>
```

## Links and images

```html
<a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>
<a href="#contact">Go to the contact section</a>

<img src="images/ada.jpg" alt="Portrait of Ada Lovelace" title="Ada Lovelace" width="300">
```

- `alt` is essential for **accessibility** (screen readers) and shows if the image fails to load.
- `target="_blank"` opens a new tab; pair it with `rel="noopener"` for security.

## Lists

```html
<ol>  <li>First</li>  <li>Second</li>  </ol>   <!-- ordered -->
<ul>  <li>Item</li>   <li>Item</li>    </ul>   <!-- unordered -->

<dl>                                           <!-- definition -->
  <dt>HTML</dt> <dd>Structure of the page</dd>
  <dt>CSS</dt>  <dd>Style of the page</dd>
</dl>
```

## Tables

```html
<table>
  <thead>
    <tr><th>Name</th><th>Year</th></tr>
  </thead>
  <tbody>
    <tr><td>Ada Lovelace</td><td>1843</td></tr>
    <tr><td colspan="2">colspan joins two columns</td></tr>
  </tbody>
  <tfoot>
    <tr><td colspan="2">Source: Wikipedia</td></tr>
  </tfoot>
</table>
```

- `colspan` merges columns, `rowspan` merges rows.
- Alignment and borders today are done with CSS (`text-align`, `border`), not HTML attributes.

## Semantic HTML (beyond the course)

Semantic tags describe **what** the content is, helping accessibility and SEO:

```html
<header>  <nav>  <main>  <section>  <article>  <aside>  <footer>  <figure>  <figcaption>
```

## Checklist

- [ ] Every page has `<!DOCTYPE html>`, `lang`, `charset` and `viewport`
- [ ] Only one `<h1>`, headings in order
- [ ] All images have `alt`
- [ ] Validate with the [W3C Validator](https://validator.w3.org/)

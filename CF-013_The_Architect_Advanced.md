# Module 13: The Architect (Structural Mastery)

## 1. Semantic HTML: Meaning Over Appearance
Beginners use `div` for everything. Architects use **Semantic HTML**.
Semantic tags describe *what* the content is, not just how it looks.

### Why Semantic?
1.  **Accessibility**: Screen readers for the blind rely on tags like `<nav>` and `<main>` to navigate.
2.  **SEO**: Google ranks semantic pages higher because it understands the structure.
3.  **Maintenance**: `article > h2` is easier to read than `div > div`.

### The Hierarchy
-   `<header>`: Introductions, logos, navigation.
-   `<nav>`: Block of major navigation links.
-   `<main>`: The primary unique content of the page (Only one per page!).
-   `<article>`: Independent, self-contained content (like a blog post).
-   `<section>`: A thematic grouping of content.
-   `<aside>`: Content loosely related (sidebars).
-   `<footer>`: Colophon, copyright, contact info.

## 2. CSS Architecture: The Box Model & Layout
You know the Box Model. Now let's master **Layout Systems**.

### Flexbox (The 1D System)
Use Flexbox for **Rows OR Columns**.
-   `display: flex;`
-   `justify-content`: Aliagnment along the main axis (Left/Right).
-   `align-items`: Alignment along the cross axis (Up/Down).

**Common Pattern: The Centered Card**
```css
.card-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

### CSS Grid (The 2D System)
Use Grid for **Rows AND Columns** (The entire page layout).
-   `display: grid;`
-   `grid-template-columns: 200px 1fr;` (Sidebar 200px, Content takes the rest).

```css
.layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 60px 1fr;
  grid-template-areas: 
    "header header"
    "nav    main";
}
```

### Positioning: The Z-Axis
-   `static`: Standard flow (Default).
-   `relative`: Standard flow, but unlocked for offset.
-   `absolute`: Removed from flow, positioned relative to nearest *positioned* ancestor.
-   `fixed`: Stuck to the viewport (like a Navbar).
-   `sticky`: Scrolls until it hits a threshold, then sticks.

---

## 3. Responsive Design: One Codebase, Any Device
**Media Queries** allow CSS to change based on screen size.

```css
/* Mobile First Style (Default) */
.col { width: 100%; }

/* Desktop Style */
@media (min-width: 768px) {
  .col { width: 50%; }
}
```

**Principals for Future-Proofing**:
-   Use `%` or `fr` units for widths, not `px`.
-   Use `rem` for fonts (scales with user preferences).
-   Images should have `max-width: 100%`.

---

## 4. Engineer's Challenge
Open the "Inspector" (Right Click -> Inspect) on this very page.
1.  Find the `<main>` tag.
2.  Look at the CSS Grid being used to position the Sidebar and Terminal.
3.  Notice how the spacing uses `rem` units.

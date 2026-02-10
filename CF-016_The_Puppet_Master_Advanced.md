# Module 16: The Puppet Master (Advanced DOM)

## 1. The Tree of Nodes
The **DOM (Document Object Model)** is the bridge between JavaScript and HTML.
Everything is a **Node**.
-   **Element Node**: `<div>`, `<body>`
-   **Text Node**: The actual text inside tags.
-   **Attribute Node**: `class="btn"`

### Efficient Selection
Stop using `getElementById` for everything.
-   `querySelector('.card')`: Selects the *first* match.
-   `querySelectorAll('.card')`: Returns a NodeList of *all* matches.

**Performance Tip**: Searching the DOM is "expensive" (slow). Save the reference!
```javascript
// BAD: Searching every time inside a loop
for(let i=0; i<100; i++) {
   document.querySelector('#box').innerHTML += "Item"; 
}

// GOOD: Search once, cache it
const box = document.querySelector('#box');
for(let i=0; i<100; i++) {
   box.innerHTML += "Item";
}
```

---

## 2. Event Delegation
Problem: You have a list with 1,000 items. You want to click any item to delete it.
**Naive Approach**: Add an Event Listener to *every single item*.
-   Memory usage explodes.
-   Slow setup time.

**Pro Approach**: Add **ONE** Event Listener to the *Parent* (UL).
Because of **Bubbling**, clicks on the `<li>` bubble up to the `<ul>`.

```javascript
document.querySelector('ul').addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.remove(); // Delete the child that was clicked
    }
});
```
This is **Event Delegation**. It is a hallmark of a senior developer.

---

## 3. DOM Manipulation Pitfalls
### Reflow and Repaint
-   **Repaint**: Changing color/visibility. Fast.
-   **Reflow**: Changing layout (width, height, position). Slow! Using `left` or `top` triggers Reflow.
-   **Hardware Acceleration**: Using `transform: translate()` uses the GPU and avoids Reflow. Smooth animations!

### Security: InnerHTML vs TextContent
Never trust user input.
-   `div.innerHTML = "<script>stealData()</script>"` -> **XSS Attack!**
-   `div.textContent = "<script>..."` -> Prints the text safely.

---

## 4. Engineer's Challenge
In the Omega Code terminal:
1.  Type `code` to open the "Software" view.
2.  Notice how the syntax highlighting works?
3.  We wrap each word in a `<span>` with a color class.
4.  We are manipulating the DOM thousands of times per second. We use **Virtualization** to only render the lines you can see, or the browser would crash.

# Module 15: The Scripter (JavaScript Engineering)

## 1. JavaScript: The Language of the Web
You've used `let` and `const`. Now let's understand how the engine actually works.

### The Weird Parts: Types
JavaScript is "Dynamically Typed". This means a variable can be a Number, then a String, then an Object.
-   `typeof null` returns `'object'` (This is a famous bug in JS that will never be fixed!).
-   `NaN` stands for "Not a Number", but `typeof NaN` is `'number'`. 

## 2. ES6+ Modern Syntax
In 2015, JavaScript got a massive upgrade (ES6). You must write modern code.

### Arrow Functions
```javascript
// Old Way
function add(a, b) { return a + b; }

// Modern Way
const add = (a, b) => a + b;
```
**Why?** Arrow functions are cleaner and handle the keyword `this` more predictably.

### Destructuring
Extracting values from objects made easy.
```javascript
const user = { name: "Blair", role: "Admin", id: 101 };

// Old Way
const name = user.name;
const role = user.role;

// Modern Way
const { name, role } = user;
```

### Template Literals
No more string concatenation!
```javascript
// Old Way
var msg = "Hello " + name + ", welcome!";

// Modern Way
const msg = `Hello ${name}, welcome!`;
```

---

## 3. Scope and Closures
This is the most asked interview question.

-   **Global Scope**: Accessible everywhere.
-   **Block Scope**: Variables declared with `let` or `const` inside `{ }` only exist inside those brackets.

**Closure**:
A function *remembers* the variables around it, even after that function has finished running.

```javascript
function createCounter() {
    let count = 0;
    return () => {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```
The inner function "closed over" the `count` variable. This is how React Hooks work!

---

## 4. The Event Loop
JavaScript is **Single Threaded**. It can only do one thing at a time.
So how does it handle a slow API request without freezing the page?

1.  **Call Stack**: The Code running right now.
2.  **Web APIs**: Slow things (Timeout, Fetch) are sent here by the browser.
3.  **Callback Queue**: When the API is done, the callback waits here.
4.  **The Event Loop**: It checks: "Is the Stack empty? Yes? Move the first item from Queue to Stack."

**This is why `setTimeout(fn, 0)` doesn't run immediately!** It has to wait for the stack to clear.

---

## 5. Engineer's Challenge
1.  Open Chrome Console (F12).
2.  Type: `console.log('Start'); setTimeout(() => console.log('Timeout'), 0); console.log('End');`
3.  Predict the order. 
    -   It will be: `Start` -> `End` -> `Timeout`.
    -   Even with 0ms delay, the `Timeout` goes to the Queue and must wait for `End` to finish!

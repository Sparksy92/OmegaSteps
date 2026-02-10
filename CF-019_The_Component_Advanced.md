# Module 19: The Component (React Architecture)

## 1. How React *Really* Works
React is NOT just a UI library. It is a **State Management System** that pushes pixels as a side effect.

### The Virtual DOM (Reconciliation)
When you call `setState`, React doesn't touch the browser immediately.
1.  It creates a new "Virtual Tree".
2.  It compares it to the "Old Virtual Tree" (Diffing).
3.  It calculates the minimum number of changes needed.
4.  It applies those changes to the real DOM (Commit).

**Key**: This is why React is fast. It never reads from the DOM (which is slow), it only writes to it.

## 2. Advanced Props Patterns
Passing data down 10 layers is called **Prop Drilling**. It is bad.

### Composition > Inheritance
Don't build huge "MegaComponents". Build "Shells" that accept children.

```javascript
// BAD
<Modal title="Error" message="Something broke" isError={true} />

// GOOD (Composition)
<Modal>
    <Header>Error</Header>
    <ErrorMessage />
</Modal>
```
In the second example, `Modal` doesn't need to know what's inside it. It just renders `{children}`.

### Context API
For global data (like User Auth or Theme), use Context.
```javascript
const UserContext = createContext();

// Provider (Top Level)
<UserContext.Provider value={user}> <App /> </UserContext.Provider>

// Consumer (Any Level)
const user = useContext(UserContext);
```

---

## 3. Engineer's Challenge
The entire Omega Code application is wrapped in a Context Provider called `GameContext`.
This holds your XP, your current level, and your unlock status.
If we didn't use Context, we would have to pass `xp={xp}` into every single component manually!

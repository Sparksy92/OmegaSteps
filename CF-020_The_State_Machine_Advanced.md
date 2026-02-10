# Module 20: The State Machine (Advanced Hooks)

## 1. Beyond useState
`useState` is fine for simple things (like a counter).
For complex logic, use **`useReducer`**.

It works like Redux:
1.  **State**: The data.
2.  **Action**: An event (e.g., `{ type: 'LOGIN_SUCCESS', payload: user }`).
3.  **Reducer**: A function that takes State + Action and returns New State.

```javascript
function reducer(state, action) {
    switch (action.type) {
        case 'increment': return { count: state.count + 1 };
        case 'reset': return { count: 0 };
        default: throw new Error();
    }
}
```

## 2. Memoization (Performance)
React re-renders components often. Sometimes too often.

### useMemo
Calculates a value and "caches" it. It only recalculates if dependencies change.
```javascript
// Only run the expensive 'calculatePrimes' function if 'limit' changes
const primes = useMemo(() => calculatePrimes(limit), [limit]);
```

### useCallback
Caches a *function definition*.
If you pass a function to a child component, the child will re-render every time the parent does *unless* you wrap the function in `useCallback`.

## 3. Custom Hooks
The ultimate power of React. You can extract logic into your own hooks.
Naming convention: Must start with `use`.

```javascript
function useWindowWidth() {
    const [width, setWidth] = useState(window.innerWidth);
    
    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    return width;
}

// Usage in any component
const width = useWindowWidth();
```

---

## 4. Engineer's Challenge
In Omega Code, the typing animation in the Terminal uses a custom hook called `useTypewriter`.
It accepts a string and returns the characters one by one.
Because it is a hook, we can reuse it in the Intro, the Tutorials, and the End Screen!

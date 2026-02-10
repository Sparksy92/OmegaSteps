# Module 14: The Logic (Algorithmic Thinking)

## 1. From "Coder" to "Computer Scientist"
Writing code that works is easy. Writing code that scales is hard. This module introduces **Algorithms** and **Data Structures**.

## 2. Big O Notation: Measuring Efficiency
How do we know if code is "fast"? We don't measure seconds (because computers vary). We measure **Steps**.

-   **O(1) - Constant Time**: Takes the same time regardless of input size. (e.g., Accessing an array index `arr[5]`).
-   **O(n) - Linear Time**: Time grows directly with input. (e.g., Finding a name in an unsorted list).
-   **O(n^2) - Quadratic Time**: Time grows exponentially. (e.g., Nested loops). **Avoid this if possible!**

## 3. The Algorithm: Sorting
Computers spend 50% of their life sorting lists. Let's look at the classic **Bubble Sort**.

**Concept**:
1.  Look at two items.
2.  If the left one is bigger, swap them.
3.  Move one step right.
4.  Repeat until the end.
5.  Repeat the whole thing until no swaps are needed.

**Python Implementation**:
```python
def bubble_sort(arr):
    n = len(arr)
    # Loop 1: Traverse all elements
    for i in range(n):
        # Loop 2: Compare neighbors
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                # SWAP
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr
```
**Efficiency**: O(n^2). This is slow for big lists! Modern Python uses Timsort (O(n log n)).

## 4. Problem Decomposition
Start thinking in **Functions**. Never write a 100-line script.
Break it down:
1.  `get_user_input()`
2.  `validate_data()`
3.  `process_logic()`
4.  `display_results()`

This makes code **Testable** and **Readable**.

---

## 5. Engineer's Challenge
In the terminal, you can write Python scripts.
1.  Create a file `sort.py`.
2.  Write the Bubble Sort algorithm.
3.  Create a list of 10 random numbers.
4.  Print the sorted result.

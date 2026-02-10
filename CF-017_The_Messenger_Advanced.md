# Module 17: The Messenger (Network Engineering)

## 1. How the Internet Actually Works
It's not magic. It's **HTTP (HyperText Transfer Protocol)**.
It is a conversation between a Client (Browser) and a Server.

### The Request (You Asking)
A request has:
1.  **URL**: The Address (`https://api.omega.code/users`)
2.  **Method**: The Verb (What to do?)
    -   **GET**: Retrieve data (Read).
    -   **POST**: Create data (Write).
    -   **PUT/PATCH**: Update data (Edit).
    -   **DELETE**: Remove data.
3.  **Headers**: Meta-data (Auth tokens, content type).
4.  **Body**: The data you are sending (JSON).

### The Response (The Answer)
The server replies with a **Status Code**:
-   **200 OK**: Success.
-   **201 Created**: I made the thing you asked for.
-   **400 Bad Request**: You sent bad data.
-   **401 Unauthorized**: Who are you? (Log in).
-   **403 Forbidden**: You are logged in, but not allowed here.
-   **404 Not Found**: Does not exist.
-   **500 Internal Server Error**: The server crashed.

## 2. Fetch and Async/Await
In the old days, we used "Callbacks" which led to "Callback Hell".
Then "Promises" (.then).
Now, we use **Async/Await**. It looks like synchronous code, but it's non-blocking!

```javascript
async function getUser(id) {
    try {
        // 1. Wait for network
        const response = await fetch(\`/api/users/\${id}\`);
        
        // 2. Check for 404/500 errors
        if (!response.ok) throw new Error("Server Error");

        // 3. Parse the JSON body
        const data = await response.json();
        
        return data;
    } catch (error) {
        console.error("Failed:", error);
    }
}
```

## 3. REST API Design
If you build the backend, you must follow **REST** (Representational State Transfer).
-   **Resource Based URLs**: 
    -   Good: `/users/123`
    -   Bad: `/get-user-by-id?id=123`
-   **Stateless**: The server doesn't remember the last request. Every request must have the Token.

---

## 4. Engineer's Challenge
In the Omega Code terminal:
1.  Type `curl https://jsonplaceholder.typicode.com/todos/1`.
    -   `curl` is a command-line tool for making HTTP requests.
2.  You will see a raw JSON response.
3.  This is what your browser sees before it paints the pixels!

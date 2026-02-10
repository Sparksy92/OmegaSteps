# Module 11: The Architect's Handbook

## 1. Introduction: The "Full Stack" Reality
Welcome to the meta-layer. Until now, you've been a user of the system. Now, you are going to learn how **THIS** system—the Omega Code platform itself—is built.

Detailed knowledge of your tools is what separates a "Coder" from an "Engineer". A coder can write a loop; an Engineer understands how that loop affects the CPU, memory, and the user experience.

This platform is a living example of a modern, production-grade **Full Stack Application**. It uses the same technologies used by Uber, Airbnb, and Netflix.

## 2. The Tech Stack: The "Lairs"
We organize our code into "Lairs" (Layers). Each layer has a specific job.

### Layer A: The Interface (Frontend)
This is what you see and touch.
- **Role**: Presentation & Interaction.
- **Tech**: **React.js** (Library), **Vite** (Build Tool), **Vanilla CSS** (Styling).
- **Why?**: React allows us to build "Single Page Applications" (SPAs). Unlike old websites that reload every time you click a link, an SPA loads once and then just swaps out data. This feels like a native app.
- **Key Concept**: **Component-Based Architecture**. The "Terminal", the "Sidebar", and the "Quiz" are all separate LEGO bricks (Components) that we snap together.

### Layer B: The Neural Shell (Terminal Logic)
This is the "Brain" specific to this game.
- **Role**: Simulation.
- **Tech**: Custom JavaScript RegExp Engine.
- **Why?**: We couldn't give you real root access to the server (that would be dangerous!). Instead, we built a **Virtual File System (VFS)** in memory. When you type `rm file.txt`, you aren't deleting a real file on the hard drive; you are modifying a JavaScript Object that *represents* a file structure.
- **Key Concept**: **State Management**. The "State" of the VFS (what files exist, what directory you are in) must be preserved perfectly as you navigate.

### Layer C: The Controller (Backend API)
This is the traffic cop that runs on the server.
- **Role**: Logic & Security.
- **Tech**: **Node.js** (Runtime), **Express** (Framework).
- **Why?**: The Frontend (Layer A) is "Client Side"—it runs on *your* computer. If we put the secret answers there, you could just look at the code and cheat! The Backend runs on *our* server, so it is trusted.
- **Key Concept**: **API (Application Programming Interface)**. The Frontend asks: "Did the user solve the puzzle?" The Backend checks the answer and replies "True" or "False".

### Layer D: The Memory (Database)
This is where data lives forever.
- **Role**: Persistence.
- **Tech**: **SQLite** (Database), **Prisma** (ORM).
- **Why?**: Variables in JavaScript are forgotten when the server restarts. A Database writes them to the disk.
- **Prisma**: We don't write raw SQL (database code). We use **Prisma**, which is an **ORM** (Object-Relational Mapper). It lets us write JavaScript like `db.user.create()`, and it translates that into database commands for us.
- **SQLite**: A super-fast database that is stored as a single file. Perfect for embedded apps like this.

### Layer E: The Portal (Deployment)
This is how the code gets to you.
- **Role**: Distribution.
- **Tech**: **Docker** (Container), **Cloudflare Tunnel** (Network).
- **Why?**: "It works on my machine" is the most common excuse in programming. **Docker** solves this by packaging the code, the database, and even the Operating System into a "Container". This container runs exactly the same on Windows, Mac, or Linux.
- **Cloudflare**: Instead of opening dangerous ports on our router, we use a "Tunnel" to securely fly the data out to the internet.

---

## 3. The Flow of Data
Let's trace what happens when you solve a coding challenge:

1.  **INTERACTION (Layer A)**: You type `node solve.js` in the Terminal component.
2.  **PROCESSING (Layer B)**: The Virtual Shell parses your command. It sees `node` and looks for the virtual file `solve.js`.
3.  **EXECUTION (Layer B/C)**: The code in `solve.js` is evaluated. The result is compared to the expected output.
4.  **REQUEST (Layer C)**: If correct, the Frontend sends a `POST /api/verify` request to the Backend.
5.  **VALIDATION (Layer C)**: The Express server receives the request. It checks your Session Token (are you who you say you are?).
6.  **PERSISTENCE (Layer D)**: The server tells Prisma: "Mark Module 1 as Complete for User Blair." Prisma writes this to the SQLite database.
7.  **RESPONSE (Layer A)**: The server sends back `{ success: true, xp: 100 }`.
8.  **FEEDBACK (Layer A)**: React sees the success message and plays the "Level Up" animation.

This entire journey happens in milliseconds!

---

## 4. Why This Stack?
You are learning the **MERN** (Mongo/MySQL, Express, React, Node) stack, which is the industry standard for full-stack development.

-   **JavaScript Everywhere**: You write JS on the frontend, JS on the backend, and JS for the database queries. One language to rule them all.
-   **Component Reusability**: React components can be shared and reused.
-   **Scalability**: Node.js is "Event Driven", meaning it can handle thousands of concurrent connections without blocking.

## 5. Engineer's Challenge
To truly understand this, you must look at the source code.
1.  Open the file `package.json` in the root directory. This is the "ID Card" of the project.
2.  Look at `dependencies`. detailed list of every library that makes this ship fly.
3.  Look at `scripts`. These are the ignition keys (like `npm run dev`).

**You are no longer just a passenger. You are looking at the engine.**

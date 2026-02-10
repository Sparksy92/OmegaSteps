# Module 18: The Toolsmith (DevOps & Git)

## 1. Git: The Time Machine
You know `commit`. Now you need to know **Branching**.

### The Multiverse Theory
In production, you never code on the `main` branch. You create a parallel universe called a **Feature Branch**.
1.  `git checkout -b feature/login-page` (Create new dimension).
2.  Write messy code. Break things. It doesn't affect `main`!
3.  `git commit` (Save state).
4.  `git checkout main` (Switch back to reality).
5.  `git merge feature/login-page` (Bring the new feature into reality).

### The Conflict
What if two people change the same line? Git panics. It causes a **Merge Conflict**.
Git will pause and ask you to fix the file manually.
```
<<<<<<< HEAD
const color = "red";
=======
const color = "blue";
>>>>>>> feature-branch
```
You must delete the markers and choose the correct code.

---

## 2. NPM: The Supply Chain
Modern apps are 90% other people's code.
-   **package.json**: The menu.
-   **package-lock.json**: The receipt. It locks the *exact* version of every library to ensure every developer has the exact same setup. **Never delete this file.**

### Scripts
Automate your life.
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "test": "jest",
  "build": "vite build"
}
```
Now you just run `npm run dev`.

---

## 3. DevOps: The Robots
**CI/CD (Continuous Integration / Continuous Deployment)**.
You shouldn't deploy by dragging files to a server manually via FTP. That is distinctively amateur.

**The Pipeline**:
1.  You `git push`.
2.  Github Actions (The Robot) wakes up.
3.  It installs dependencies (`npm install`).
4.  It runs tests (`npm test`).
5.  If tests fail, it rejects the code.
6.  If tests pass, it builds and sends it to the server.

**This is how companies like Facebook release code 100 times a day without breaking everything.**

---

## 4. Engineer's Challenge
1.  Run `git status` in the terminal.
2.  See if there are modified files.
3.  The Omega Code terminal simulates a clean Git state, so it might say "Clean".
4.  Try `mkdir test` then `git status`. It should show "Untracked files".

# Module 21: The Integrator (Security Engineering)

## 1. The Mindset: Trust No One
Security is not a feature; it is a mindset.
**Rule #1**: Never trust data coming from the Client (the browser).
A user can edit the HTML to remove the `disabled` attribute on a button. Your backend must verify *everything*.

## 2. OWASP Top 10
The "Open Web Application Security Project" lists the most dangerous risks.

### Injection (SQL Injection)
If you do this:
`db.query("SELECT * FROM users WHERE name = " + userInput)`
A hacker enters: `"Blair OR 1=1"`.
The query becomes: `SELECT * FROM users WHERE name = Blair OR 1=1`.
Result: They hack the database.
**Fix**: Use Parameterized Queries (Prisma does this automatically).

### XSS (Cross-Site Scripting)
If you render user input directly (`innerHTML`), a hacker can inject `<script>sendCookiesToHacker()</script>`.
**Fix**: Always escape user input (React does this automatically).

## 3. Auth: JWT (JSON Web Tokens)
How do we know who you are?

1.  **Login**: You send `username/password`.
2.  **Verify**: Server checks the Hash (we never store plain text passwords! We store `Argon2` or `Bcrypt` hashes).
3.  **Sign**: Server creates a JSON object: `{ userId: 1, role: 'admin' }`. It "signs" it with a SECRET KEY.
4.  **Token**: The server sends this string (token) to you.
5.  **Access**: You send this token with every request. The server checks the signature. If you tampered with it, the signature fails.

---

## 4. Engineer's Challenge
In the Omega Code app, look at `src/components/Login.jsx`.
Notice that we don't actually send a password to a server (because this is a demo).
But we *simulate* the token stored in `localStorage`.
1.  Open Chrome DevTools -> Application -> Local Storage.
2.  You will see your "Session" there.
3.  If you delete it, you are logged out instantly.

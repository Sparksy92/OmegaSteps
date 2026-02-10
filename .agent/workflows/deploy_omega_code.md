---
description: Guide to deploying and distributing Omega Code
---

# Deploying & Distributing ΩMEGA CODE

There are three main ways to "send this out" to your students. Choose the one that fits your classroom setup.

## Option 1: The "Instructor Server" (Easiest for Pilot)
You run the app on your laptop, and students access it via your Local LAN IP.

1.  **Find your IP Address**:
    - Windows: Open PowerShell, type `ipconfig`. Look for "IPv4 Address" (e.g., `192.168.1.15`).
    - Mac/Linux: Type `ip addr` or `ifconfig`.

2.  **Start the Server**:
    Open your terminal in `OmegaSteps` and run:
    ```powershell
    npm run build
    node server.js
    ```

3.  **Student Access**:
    Tell students to open their browser to: `http://<YOUR_IP>:3001`
    *(Example: http://192.168.1.15:3001)*

    > **Note**: Your firewall might block this. If they can't connect, allow Node.js through the Windows Firewall.

---

## Option 2: Containerized (Podman/Docker)
Best for stability. Ensures the app runs exactly as tested, regardless of the host machine.

1.  **Build the Image**:
    ```bash
    podman build -t omega-code:v2 .
    ```

2.  **Run the Container**:
    ```bash
    podman run -d -p 3001:3001 --name omega-instance omega-code:v2
    ```
    *(`-d` runs in background, `-p` opens port 3001)*

3.  **Access**:
    Same as Option 1, access via `localhost:3001` or your IP address.

---

## Option 3: Source Distribution (For IT Labs)
If you want students to run it on their OWN machines (e.g., in a computer lab).

1.  **Prepare the Package**:
    - Delete the `node_modules` folder (it's huge and shouldn't be shared).
    - Delete the `user_data` and `.db` files (so they start fresh).
    - Zip the entire `OmegaSteps` folder.

2.  **Student Instructions**:
    - Unzip the folder.
    - Open Terminal/PowerShell in the folder.
    - Run: `npm install`
    - Run: `npm run dev` (or build/start).

---

## 🛑 Resetting the System
To wipe all data (e.g., for a new semester):
1.  **Stop the server**.
2.  **Delete** the `user_data` folder (if using JSON) or `dev.db` (if using SQLite).
3.  **Restart**. The system will regenerate fresh databases.

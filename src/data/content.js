export const ARCHITECTS_HANDBOOK_CONTENT = `
# Module -1: The Architect's Handbook

Welcome to the meta-layer. You aren't just a student; you are the one who understands how the machine was built. This platform, **ΩMEGA CODE**, is a living example of a modern full-stack application.

## 1. The Lairs of Everything
To understand the "Full Stack," you must see the layers:

### Layer A: The Interface (Frontend)
- **React**: The heart of the UI. It uses a "Declarative" approach—we describe the state, and React paints the pixels.
- **Vite**: The build engine. It compiles code in milliseconds, ensuring a "Hot Module Replacement" (HMR) experience.
- **Vanilla CSS**: No frameworks. Pure mathematical styling for maximum performance and the "Glassmorphism" effect you see now.

### Layer B: The Neural Shell (Terminal)
- **Virtual VFS**: The terminal doesn't touch your real hard drive. It uses a "Virtual File System" stored in the browser's memory, synchronized with the database.
- **Command Parser**: A custom regex-based engine that interprets your intent and simulates a Linux environment.

### Layer C: The Controller (Backend)
- **Express.js**: The traffic cop. It handles API requests from the frontend and communicates with the database.
- **Node.js Runtime**: The environment that allows JavaScript to run on the server.

### Layer D: The Memory (Database)
- **Prisma**: The "Object-Relational Mapper" (ORM). It lets us talk to the database using JavaScript instead of raw SQL strings.
- **SQLite**: A lightweight, file-based database. It is portable, fast, and requires zero configuration.

### Layer E: The Portal (Deployment)
- **Podman/Docker**: Containerization. It wraps everything above into a single "Image" that runs the same on every machine.
- **Cloudflare Tunnel**: The secure bridge. It exposes the local server to the public internet (\`omega.bsparks.site\`) without opening risky ports on your router.

---

## 2. Why This Stack?
We chose this "Lair" structure because it represents the **Industry Standard**. If you can command this stack, you can build anything in the modern web.
`;

export const MODULE_0_CONTENT = `
# Module 0: The Core (Computer Foundations)

Welcome, Operator! You're about to learn how computers really work. By the end of this module, you'll understand the secret language that makes every computer on Earth run.

## 1. How Computers Think: The Language of Switches

**Here's the secret**: Everything you see on a computer—this text, your favorite games, even videos—is made from millions of tiny switches that can either be **ON** or **OFF**.

### What is a Bit?
A **BIT** is one switch. It can be:
- **1** = Switch is ON (electricity flowing)
- **0** = Switch is OFF (no electricity)

Think of it like a light switch in your room! When you flip it ON, the light turns on. When you flip it OFF, the light goes off. Computers use millions of these tiny switches every second.

### Binary: Counting with Just 0 and 1

Humans count using 10 numbers (0-9) because we have 10 fingers. Computers only have two states (ON and OFF), so they count using only **0** and **1**. This is called **binary**.

Here's how computers count:
- **0** in binary = 0 (all switches OFF)
- **1** in binary = 1 (one switch ON)
- **2** in binary = 10 (sounds like "one-zero", not "ten")
- **3** in binary = 11 (sounds like "one-one", not "eleven")
- **4** in binary = 100 (sounds like "one-zero-zero")

**Why do computers use binary?** It's super reliable! It's easy for a computer to tell if electricity is ON or OFF. Trying to detect 10 different levels of electricity would cause lots of mistakes.

### Bytes: Grouping Bits Together

Computers group switches (bits) together to make bigger numbers and store letters:
- **Byte**: 8 bits grouped together. This can store one letter like "A" or a number up to 255.
- **Kilobyte (KB)**: 1,024 bytes. A short story might be 10 KB.
- **Megabyte (MB)**: 1,024 kilobytes. A song is about 3-5 MB.
- **Gigabyte (GB)**: 1,024 megabytes. A movie is about 1-4 GB.

**Why 1,024 instead of 1,000?** Because computers use powers of 2! (2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 1,024)

---

## 2. Computer Parts: The Team Inside Your Computer

Every computer has the same basic parts working together. Think of it like a team where everyone has a job!

### The CPU: The Brain

The **CPU** (Central Processing Unit) is like the brain of the computer. It follows a pattern over and over:

1. **Fetch**: Get an instruction (like "add 2 + 2")
2. **Decode**: Figure out what the instruction means
3. **Execute**: Do it! (answer: 4)

This happens billions of times per second! That's why computers are so fast.

### RAM: The Workbench

**RAM** (Random Access Memory) is like your desk when you're doing homework. It's where the computer keeps things it's working on RIGHT NOW.

**Important**: RAM forgets everything when you turn off the computer! It's like cleaning off your desk at the end of the day. That's why we need storage...

### Storage: The Filing Cabinet

**Storage** (like a hard drive or SSD) is where the computer saves files permanently—even when it's turned off. Think of it like a filing cabinet where you keep papers safe.

- **RAM**: Super fast but forgets everything when power is off (like your desk)
- **Storage**: Slower but remembers forever (like a filing cabinet)

### The Bus: The Delivery Truck

The **Bus** is like a delivery truck that carries information between the CPU, RAM, and storage. It travels on tiny copper roads on the motherboard.

---

## 3. The Operating System: The Manager

The **Operating System (OS)** is special software that manages everything. Common operating systems are Windows, macOS, and Linux.

Think of the OS like a referee at a game. It makes sure all your programs take turns using the CPU, RAM, and storage without fighting.

### Parts of the OS:

**Kernel** (the core manager):
- The only part allowed to talk directly to the CPU
- Controls who gets to use RAM and when
- Keeps programs from crashing into each other

**Shell** (your interface):
- The **Terminal** you'll use in this course is a shell!
- It takes your commands and tells the kernel what to do
- In Omega Code, we call it the "Neural Shell" (that's the fancy cyberpunk name)

---

## 🏁 YOUR MISSION: "System Check"

Time to use what you learned! You'll run commands in the Terminal to check your virtual computer.

### Your Tasks:

1. **Check Your Identity**: Type \`whoami\` to see your operator name
2. **Check the Computer**: Type \`sysinfo\` to see information about the virtual computer
3. **List Files**: Type \`ls\` to see what files are in your current folder

**Operator Tips**:
- Type carefully! Computers read exactly what you type.
- Press Enter after each command.
- If you make a mistake, just try again!

**Want to earn more XP?** Complete all three tasks without making any typos to get the "First Try Bonus"!
`;


export const MODULE_1_CONTENT = `
# Module 1: The Architect (Building Web Pages)

Welcome, Architect! You're going to learn how to build web pages. Think of building a website like building a house—you need a strong skeleton (HTML) and nice paint and decorations (CSS).

## 1. HTML: The Skeleton of a Web Page

**HTML** stands for HyperText Markup Language. Don't worry about the big words—it just means "the code that builds web pages."

### What are Tags?

HTML uses **tags** to create different parts of a page. Tags are like instructions that tell the browser what to show.

Tags look like this: \`<tagname>content</tagname>\`

### Important Tags:

- **\`<header>\`** - The top part of your page (like the roof of a house)
- **\`<main>\`** - The main content area (like the rooms in a house) - use ONE per page
- **\`<nav>\`** - Navigation menu (like hallways connecting rooms)
- **\`<section>\`** - A section of content (like a room)
- **\`<article>\`** - A complete piece of content (like a poster)

## 2. CSS: Making It Look Cool

**CSS** stands for Cascading Style Sheets. It's the code that makes your web page look good with colors, fonts, and spacing.

Think of HTML as building a snowman (⛄), and CSS as decorating it with a scarf, hat, and coal eyes!

### The Box Model: How Spacing Works

Every element on a web page is a box. Understanding how boxes work helps you control spacing.

Imagine a present:
1. **Content**: The toy inside (your text or image)
2. **Padding**: The bubble wrap around the toy (space inside the box)
3. **Border**: The box itself (the line around the element)
4. **Margin**: The space between presents under the tree (space outside the box)

### Layout: Arranging Things

**Flexbox** - Makes things line up in a row or column (like arranging books on a shelf)
**CSS Grid** - Creates rows AND columns (like arranging desks in a classroom)

---

## 🏁 YOUR MISSION: "Build the Structure"

Time to practice! You'll use terminal commands to create folders for a project.

### Your Tasks:

1. **Create Main Folder**: Type \`mkdir shadow_drop\` to create a project folder
2. **Go Inside**: Type \`cd shadow_drop\` to enter the folder
3. **Create Subfolders**: Type \`mkdir src assets logs\` to create three folders inside
4. **Create Files**: Type \`touch index.html\` to create your first web page file
5. **Check Your Work**: Type \`ls\` to list everything you created

**Tips**: \`mkdir\` = make directory, \`cd\` = change directory, \`touch\` = create file, \`ls\` = list files

**Earn Bonus XP!** Complete all steps in order without mistakes!
`;

export const MODULE_2_CONTENT = `
# Module 2: The Logic (Writing Code)

Welcome, Coder! Now we're going to learn how to write real code. Coding is just giving the computer a set of instructions to solve a problem.

## 1. Variables: The Magic Boxes

In coding, a **Variable** is like a box with a label on it. You can put things inside the box to save them for later.

### Types of Boxes:
- **String**: Text (like words or sentences). We put quotes around them: \`"Hello"\`
- **Integer**: Whole numbers (like \`5\` or \`100\`)
- **Float**: Decimal numbers (like \`3.14\` or \`2.5\`)
- **Boolean**: Yes or No answers (True or False)

**Example**:
\`\`\`python
player_name = "Blair"   # A box labeled 'player_name' with "Blair" inside
score = 100             # A box labeled 'score' with 100 inside
is_game_over = False    # A box labeled 'is_game_over'
\`\`\`

## 2. Making Decisions (If/Else)

Computers can make decisions! We use **If** and **Else** to tell them what to do.

Think of it like this:
**IF** it is raining, **THEN** take an umbrella.
**ELSE** (otherwise), leave the umbrella at home.

**Example**:
\`\`\`python
if score > 50:
    print("You win!")
else:
    print("Try again!")
\`\`\`

## 3. Loops: Doing Things Over and Over

Sometimes you want the computer to do the same thing many times. Instead of writing the code 100 times, we use a **Loop**.

- **For Loop**: Do something a specific number of times (like "Jump 10 times").
- **While Loop**: Keep doing something **WHILE** a condition is true (like "Keep running while the race isn't finished").

## 4. Functions: The Recipe

A **Function** is like a recipe or a mini-machine. You give it ingredients (Input), and it gives you a cake (Output).

**Why use them?** So you don't have to write the same code again and again! (We call this **DRY**: Don't Repeat Yourself).

**Example**:
\`\`\`python
def say_hello(name):
    print("Hello " + name)

say_hello("Blair")  # The computer says: Hello Blair
\`\`\`

---

## 5. Lists: Organizing Your Stuff

A **List** is just a collection of things, like a shopping list or a list of your favorite games.

**The Golden Rule**: Computers start counting at **0**, not 1!

\`\`\`python
#       0        1        2
games = ["Minecraft", "Roblox", "Fortnite"]
\`\`\`

- \`games[0]\` is "Minecraft"
- \`games[1]\` is "Roblox"
- \`games[2]\` is "Fortnite"

---

## 🏁 YOUR MISSION: "Bit Decoder"

### The Scenario
You found a secret message from a rogue AI! It's a list of server names, but you need to print them out to read them.

### Your Tasks:

1. **Start Python**: Type \`python\` to enter the coding mode.
2. **Create a List**: Type \`nodes = ["Srv1", "Srv2", "Srv3"]\` to make a list of servers.
3. **Use a Loop**: Type this code to print each one:
   \`for n in nodes: print(n)\`
4. **Exit**: Type \`exit()\` to leave Python.

**Tips**:
- Be careful with spelling!
- Spaces matter in Python!
- Remember to use quotes \`""\` for text.

**Earn Bonus XP!** Get it right on the first try!
`;

export const MODULE_3_CONTENT = `
# Module 3: The Scripter (JavaScript)

Welcome to the world of Action! HTML builds the house, CSS paints it, but **JavaScript (JS)** makes the lights turn on and the garage door open.

## 1. Variables: New Types of Boxes

In modern JavaScript, we use two special keywords to make variables (our magic boxes):

### const (The Forever Box)
Use **const** for things that will NEVER change.
- Your name
- The value of Pi (3.14)
- The secret password

\`\`\`javascript
const pi = 3.14;
// You can't change this later! The computer will stop you.
\`\`\`

### let (The Changeable Box)
Use **let** for things that might change later.
- Your score in a game
- Your age
- The current level

\`\`\`javascript
let score = 0;
score = 10; // This is okay!
\`\`\`

## 2. Super Checking (===)

In JavaScript, we have a "Super Check" to see if things are equal. We use **three equal signs** (\`===\`).

Why three? Because it checks **Two Things**:
1. Is the **Value** the same? (Is it 5?)
2. Is the **Type** the same? (Is it a number?)

**Example**:
- \`5 === 5\` is **True** (Both are numbers, both are 5)
- \`5 === "5"\` is **False** (One is number, one is text string!)

**Pro Tip**: Always use \`===\` so you don't get tricked!

## 3. The Waiter (The Event Loop)

JavaScript is like a very busy waiter in a restaurant. It can only do **one thing at a time**.

1. **The Order**: It takes an order (runs a line of code).
2. **The Kitchen**: If something takes a long time (like loading an image), it sends it to the "Kitchen" (The Web API).
3. **The Next Table**: It instantly goes to the next table to take another order. It doesn't wait!
4. **Order Up**: When the Kitchen finishes, the waiter serves the food.

This keeps your website fast and responsive, even when it's doing hard work in the background!

---

## 4. Node.js: JavaScript Outside the Browser

Usually, JavaScript lives inside a web browser (like Chrome or Firefox).

**Node.js** lets JavaScript come out of the browser and run on the computer itself! This lets us:
- Build servers
- Control robots
- Write files to the hard drive

---

## 🏁 YOUR MISSION: "Async Handshake"

### The Scenario
You need to start the secure engine and verify you can speak the secret language (JavaScript).

### Your Tasks:

1. **Start Node**: Type \`node\` to enter the JavaScript engine.
2. **Set the Key**: Type \`const key = "OMEGA_V2"\` to save the secret key.
3. **Make a Function**: Type \`key_check = () => key\` to create a mini-machine that remembers the key.
4. **Test It**: Type \`key_check()\` and make sure it shows 'OMEGA_V2'.
5. **Exit**: Type \`.exit\` to return to the main terminal.

**Tips**:
- \`=>\` makes an "Arrow Function" (a shortcut for making functions!)
- Remember checking exact spelling for "OMEGA_V2"

**Earn Bonus XP!** Complete the mission without any syntax errors!
`;

export const MODULE_4_CONTENT = `
# Module 4: The Puppet Master (Controlling the Page)

You built the house (HTML), painted it (CSS), and gave it power (JS). Now let's learn how to **change the house magicallly** while people are looking at it!

This is called the **DOM** (Document Object Model). It sounds scary, but it just means "The Page Structure".

## 1. The Family Tree

The computer sees your web page as a giant **Tree**. Every tag (like \`<div>\` or \`<h1>\`) is a branch or leaf on that tree.

- **Parent**: A box that holds other boxes inside it.
- **Child**: The box sitting inside a parent.
- **Siblings**: Boxes that sit next to each other (brothers and sisters).

**Pro Tip**: Programmers use JavaScript to climb this tree and change things!

## 2. Listening for Events (The Security System)

You can set up "traps" or "listeners" to wait for things to happen.

- **Click**: When someone clicks a mouse.
- **Keypress**: When someone types on the keyboard.

### Bubbling: The Ripple Effect
Imagine throwing a rock into a pond. The ripples go outward.
In a web page, if you click a tiny button inside a big box, the "click" ripples up to the big box too! This is called **Bubbling**.

## 3. Changing Things Safely

When you want to change text on the page:

- **textContent**: SAFE. Changes just the words. Use this one!
- **innerHTML**: DANGEROUS. Rebuilds the whole wall. Only use this if you really, really need to add new HTML tags.

---

## 🏁 YOUR MISSION: "UI Infiltration"

### The Scenario
A secret passcode is hidden inside a hidden folder. You need to use your terminal skills to find it.

### Your Tasks:

1. **Check Location**: Type \`pwd\` to see where you are (Print Working Directory).
2. **Find Hidden Files**: Type \`ls -a\` to see EVERYTHING (even hidden files designed with a dot \`.\`).
3. **Go Deeper**: Type \`cd Documents\` to go into the Documents folder.
4. **Found It!**: Type \`cat secret.txt\` to read the secret file.

**Tips**:
- \`-a\` stands for "all". It shows files that start with \`.\` (like \`.secret\`).
- \`cat\` stands for "concatenate", but we use it to **read** files.

**Earn Bonus XP!** Find the secret on your first try!
`;

export const MODULE_5_CONTENT = `
# Module 5: The Messenger (Waiting for Data)

The internet can be slow. Sometimes your app has to wait for data (like a video loading). We use **Async** code to wait without freezing the whole screen.

## 1. Promises: The Pizza Delivery

Imagine you order a pizza. You don't stand at the door staring at it for 30 minutes. You go watch TV, and wait for the doorbell.

A **Promise** is like that pizza order. It has 3 states:

1. **Pending**: The pizza is cooking (Waiting...).
2. **Fulfilled**: Ding dong! Pizza is here (Success!).
3. **Rejected**: "Sorry, we dropped your pizza." (Error!).

## 2. Await: Pausing the Movie

We use a special word called **await**. It tells the computer:

*"Pause this specific Line of code until the data arrives, but let the rest of the app keep running!"*

It makes reading code easier, like reading a story from top to bottom.

## 3. JSON: Packing the Box

Computers speak different languages. To talk to each other, they use a format called **JSON** (JavaScript Object Notation).

Think of it like packing a moving box:
- **JSON.stringify()**: Wraps your data in bubble wrap and puts it in a box (Turn Code into Text).
- **JSON.parse()**: Opens the box and takes the data out (Turn Text back into Code).

---

## 🏁 YOUR MISSION: "Packet Intercept"

### The Scenario
A mysterious signal is coming from a hidden server. You need to catch the data packet!

### Your Tasks:

1. **Open Interceptor**: Type \`code\` to open the text editor (simulated).
2. **Ping the Server**: Type \`curl http://omega.internal\` to send a "Hello" signal to the secret server.
3. **Read the Response**: Look at what the server sent back!

**Tips**:
- \`curl\` is a tool that talks to websites without a browser. It stands for "Client URL".

**Earn Bonus XP!** Get the server address right on the first try!
`;

export const MODULE_6_CONTENT = `
# Module 6: The Toolsmith (Saving Your Work)

A master builder needs good tools. In coding, our two best friends are **Git** (The Save Button) and **NPM** (The App Store).

## 1. Git: The Save Game Button

Imagine playing a video game. Before you fight a boss, you **Save Your Game**. If you lose, you can load your save and try again.

**Git** does the same thing for code!
- It takes a snapshot of your code.
- If you break something, you can go back in time.
- It helps teams work together without deleting each other's work.

## 2. NPM: The App Store for Code

**NPM** (Node Package Manager) is like an App Store for programmers.
Instead of writing code to "tell time" or "do math" from scratch, others have already done it! You can just download their code and use it.

- **package.json**: A list of all the extra tools you downloaded.
- **node_modules**: The heavy folder where all the downloaded code lives.

---

## 🏁 YOUR MISSION: "Clean Up"

### The Scenario
The project folder is messy! You need to create a new build folder and delete the old one.

### Your Tasks:

1. **Make New Folder**: Type \`mkdir build_v2\` to create the new folder.
2. **Check Files**: Type \`ls\` to see both build folders.
3. **Delete Old Folder**: Type \`rm build\` to remove the old broken one.

**Tips**:
- \`rm\` stands for "Remove". Be careful! It deletes things forever!

**Earn Bonus XP!** specific commands only!
`;

export const MODULE_7_CONTENT = `
# Module 7: The Component (Building with LEGOs)

**React** is a popular way to build websites. It's just like building with LEGOs!

## 1. Components: The LEGO Bricks

In React, we break a website into small pieces called **Components**.
- A Button is a component.
- A Navigation Bar is a component.
- A Profile Card is a component.

You build these small pieces first, then snap them together to make a whole website!

## 2. Props: Instructions for Bricks

Imagine a red LEGO brick and a blue LEGO brick. They are the same shape, just different colors.
**Props** are the instructions you give a component:
- "Be Red!"
- "Say 'Hello'!"

## 3. The Tree House

React keeps a copy of your website in its memory (The **Virtual DOM**).
When you change something, it figures out the *fastest* way to update the real page. It's super smart and super fast!

---

## 🏁 YOUR MISSION: "Component Check"

### The Scenario
You need to check if the React environment is ready for building.

### Your Tasks:

1. **Check Hidden Files**: Type \`ls -a\` to see if the configuration files are there.
2. **System Check**: Type \`sysinfo\` to make sure the computer is powerful enough.

**Tips**:
- React needs a good computer to run fast!
`;

export const MODULE_8_CONTENT = `
# Module 8: The Scoreboard (React State)

If Components are the body of your app, **State** is the brain.

## 1. State: The Memory

**State** is just a fancy word for "Data that changes".
Think of a Scoreboard in a basketball game:
- The score starts at 0.
- When someone shoots, the score changes to 2.
- The scoreboard *remembers* the new number.

In React, when State changes, the screen automatically updates to show the new number!

## 2. Hooks: Superpowers

**Hooks** are special tools that give your components superpowers.
- **useState**: Gives your component a memory (like the scoreboard).
- **useEffect**: Lets your component do things when it "wakes up" (like fetching data).

---

## 🏁 YOUR MISSION: "State Check"

### The Scenario
The memory bank is glitching. You need to verify where you are in the system.

### Your Tasks:

1. **Where am I?**: Type \`pwd\` to print your current location.
2. **Verify Project**: Type \`ls\` to make sure you see the \`shadow_drop\` project.

**Earn Bonus XP!** Don't get lost!
`;

export const MODULE_9_CONTENT = `
# Module 9: The Guard (Security)

Security is super important. We don't want bad guys stealing our data!

## 1. The Bouncer (Auth)

Imagine a club with a security guard (The Bouncer).
- **Authentication**: The Bouncer checks your ID. "Are you who you say you are?"
- **Authorization**: The Bouncer checks the VIP list. "Are you allowed in the VIP room?"

## 2. The Secret Pass (Tokens)

When you log in, the server gives you a digital wristband called a **Token**.
You show this wristband every time you want to do something, so you don't have to type your password every single time.

## 3. Bad Guy Tricks

- **XSS**: Bad guys trying to put their own code on your website.
- **Phishing**: Bad guys pretending to be your bank to steal your password.

---

## 🏁 YOUR MISSION: "Security Sweep"

### The Scenario
A suspicious file was found! You need to check it and verify your identity.

### Your Tasks:

1. **Go to Root**: Type \`cd /\` to go to the very bottom of the system.
2. **Read Secret**: Type \`cat secret.txt\` to see what the bad guys hid.
3. **Check ID**: Type \`whoami\` to prove you are an Operator.

**Tips**:
- \`/\` is the "Root" directory (the start of everything).
`;

export const MODULE_10_CONTENT = `
# Module 10: The Launch (The Cloud)

This is it! The final step. Launching your code to the world!

## 1. What is the Cloud?

There is no actual cloud in the sky. **The Cloud** is just a giant warehouse full of powerful computers owned by companies (like Amazon or Google).
When we "upload to the cloud", we are just renting space on their giant computers.

## 2. Deployment: Launch Day

**Deployment** means putting your website on the internet so everyone can see it.
It's like the Grand Opening of a new restaurant!

- **CI/CD**: Robots that automatically test your code and upload it for you. If the robots find a bug, they stop the launch!

---

## 🏁 YOUR MISSION: "Final Launch"

### The Scenario
You are ready to launch! Perform one final check.

### Your Tasks:

1. **System Check**: Type \`sysinfo\` to make sure the cloud server is running.
2. **Final Audit**: Type \`ls\` to make sure your build files are there.

**Congratulations Operator!** You have completed the training!
`;


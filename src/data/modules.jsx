import React from 'react';
import {
    LayoutDashboard,
    Code2,
    ShieldAlert,
    Briefcase,
    Zap,
    Globe,
    Layers,
    Activity,
    Cpu as CpuIcon,
    BookOpen,
    Monitor,
    Folder,
    FolderTree,
    Terminal,
    ShieldCheck,
    Lightbulb,
    Box
} from 'lucide-react';

import {
    CF_001_CONTENT,
    CF_002_CONTENT,
    CF_003_CONTENT,
    CF_004_CONTENT,
    CF_005_CONTENT,
    CF_006_CONTENT,
    CF_007_CONTENT,
    CF_008_CONTENT,
    CF_009_CONTENT,
    CF_010_CONTENT
} from './foundations_content';

import {
    MODULE_0_CONTENT,
    MODULE_1_CONTENT,
    MODULE_2_CONTENT,
    MODULE_3_CONTENT,
    MODULE_4_CONTENT,
    MODULE_5_CONTENT,
    MODULE_6_CONTENT,
    MODULE_7_CONTENT,
    MODULE_8_CONTENT,
    MODULE_9_CONTENT,
    MODULE_10_CONTENT,
    ARCHITECTS_HANDBOOK_CONTENT
} from './content';

import { FULL_CONTENT } from './foundations_full';

export const modules = [
    {
        id: 1,
        title: "What Is a Computer?",
        icon: <Monitor size={20} />,
        desc: "Understand what makes a computer a computer.",
        labs: ['ls', 'sysinfo', 'whoami'],
        minigame: 'io-defender',
        outcomes: ['Identify computer parts', 'Understand Input/Output'],
        content: CF_001_CONTENT,
        fullContent: FULL_CONTENT[1],
        tasks: [
            { id: 1, title: "Identity Verify", content: "Type `whoami` to authenticate." },
            { id: 2, title: "Hardware Scan", content: "Run `sysinfo` to audit system specs." },
            { id: 3, title: "Create Report", content: "Create a log: `touch hardware.log`." }
        ],
        quiz: [
            { question: "Which of these is NOT a computer?", options: ["Smartphone", "A Toaster (Old Style)", "Laptop"], correctAnswer: 1, explanation: "A regular toaster cannot remember secrets or follow complex instructions." },
            { question: "What are the 4 things a computer must do?", options: ["Eat, Sleep, Run, Jump", "Input, Storage, Processing, Output", "Input, Output, Power, Click"], correctAnswer: 1, explanation: "Take (Input), Remember (Storage), Think (Process), Show (Output)." },
            { question: "Is a Smartphone a computer?", options: ["No, it's a phone", "Yes, it fits in your pocket but still processes data", "Only if it has a keyboard"], correctAnswer: 1, explanation: "Size doesn't matter! It thinks, remembers, and follows orders." }
        ]
    },
    {
        id: 2,
        title: "Parts of a Computer",
        icon: <CpuIcon size={20} />,
        desc: "Learn about hardware, inputs, and outputs.",
        labs: ['sysinfo', 'ls', 'whoami'],
        minigame: 'io-defender',
        outcomes: ['Hardware vs Software', 'Input vs Output'],
        content: CF_002_CONTENT,
        fullContent: FULL_CONTENT[2],
        tasks: [
            { id: 1, title: "Check Storage", content: "Run `ls` to view files on disk." },
            { id: 2, title: "Memory Audit", content: "Run `sysinfo` to check RAM." },
            { id: 3, title: "Verify Output", content: "Use `echo 'test' > screen` (Simulated)." }
        ],
        quiz: [
            { question: "What is Hardware?", options: ["The programs", "The physical parts you can touch", "The internet"], correctAnswer: 1, explanation: "Hardware is the physical equipment." },
            { question: "Which is an Output device?", options: ["Microphone", "Monitor", "Mouse"], correctAnswer: 1, explanation: " The Monitor shows you information (Output)." },
            { question: "Where are files stored permanently?", options: ["RAM", "Storage (Hard Drive)", "The Monitor"], correctAnswer: 1, explanation: "Storage holds files when power is off." }
        ]
    },
    {
        id: 3,
        title: "Using Windows Safely",
        icon: <LayoutDashboard size={20} />,
        desc: "Master the Desktop and Start Menu.",
        labs: ['pwd', 'whoami', 'sysinfo'],
        minigame: 'desktop-defrag',
        outcomes: ['Start Menu', 'Safe Shutdown'],
        content: CF_003_CONTENT,
        fullContent: FULL_CONTENT[3],
        tasks: [
            { id: 1, title: "Location Check", content: "Type `pwd` (Print Working Directory) to see where you are." },
            { id: 2, title: "Agent Status", content: "Confirm your user with `whoami`." }
        ],
        quiz: [
            { question: "What is the safest way to turn off the computer?", options: ["Pull the plug", "Hold the power button", "Start -> Power -> Shut down"], correctAnswer: 2, explanation: "Proper shutdown allows Windows to save data and close safely." },
            { question: "What is the Desktop?", options: ["The table the computer sits on", "The main screen with wallpaper and icons", "The internet"], correctAnswer: 1, explanation: "In Windows, the Desktop is your main workspace." },
            { question: "What is an Operating System?", options: ["A game", "The 'Manager' program (like Windows)", "A type of keyboard"], correctAnswer: 1, explanation: "The OS controls the hardware and runs other programs." }
        ]
    },
    {
        id: 4,
        title: "Files and Folders",
        icon: <Folder size={20} />,
        desc: "Navigate the file system.",
        labs: ['ls', 'cd', 'pwd', 'mkdir'],
        minigame: 'desktop-defrag',
        outcomes: ['File Explorer', 'Extensions'],
        content: CF_004_CONTENT,
        fullContent: FULL_CONTENT[4],
        tasks: [
            { id: 1, title: "Navigation", content: "Go to Documents: `cd Documents`." },
            { id: 2, title: "Secure Data", content: "Create a secure file: `touch safe.txt`." },
            { id: 3, title: "Verify Path", content: "Confirm location with `pwd`." }
        ],
        quiz: [
            { question: "What is a Folder used for?", options: ["Writing text", "Organizing files", "Playing music"], correctAnswer: 1, explanation: "Folders are containers for keeping files organized." },
            { question: "What does a file extension (like .txt) tell you?", options: ["The size of the file", "The type of the file", "when it was made"], correctAnswer: 1, explanation: "Extensions help the computer know which program to use." },
            { question: "Which program do we use to manage files?", options: ["Paint", "File Explorer", "Calculator"], correctAnswer: 1, explanation: "File Explorer is the tool for navigating folders." }
        ]
    },
    {
        id: 5,
        title: "Organizing Your Work",
        icon: <FolderTree size={20} />,
        desc: "Keep your workspace clean.",
        labs: ['ls', 'touch', 'rm', 'mkdir'],
        minigame: 'desktop-defrag',
        outcomes: ['Naming Files', 'Move vs Copy'],
        content: CF_005_CONTENT,
        fullContent: FULL_CONTENT[5],
        tasks: [
            { id: 1, title: "Creation", content: "Create a file: `touch note.txt`." },
            { id: 2, title: "Clean Up", content: "Delete the file: `rm note.txt`." },
            { id: 3, title: "Verify", content: "Run `ls` to make sure it's gone." }
        ],
        quiz: [
            { question: "What is the difference between Move and Copy?", options: ["They are the same", "Move keeps the original; Copy deletes it", "Move changes location; Copy creates a duplicate"], correctAnswer: 2, explanation: "Moving transfers the file; Copying duplicates it." },
            { question: "Why is 'Homework.txt' a bad name?", options: ["It uses letters", "It is not descriptive enough", "It is too long"], correctAnswer: 1, explanation: "Names should include dates or specifics so you can find them later." },
            { question: "What happens when you delete a file?", options: ["It goes to the Recycle Bin", "It explodes", "It vanishes forever immediately"], correctAnswer: 0, explanation: "It waits in the Recycle Bin until you empty it." }
        ]
    },
    {
        id: 6,
        title: "Hardware vs Software",
        icon: <Box size={20} />,
        desc: "The body and the mind of the machine.",
        labs: ['sysinfo', 'code', 'ls'],
        minigame: 'io-defender',
        minigameMode: 'hw-sw',
        outcomes: ['Install vs Run', 'Hardware Types'],
        content: CF_006_CONTENT,
        fullContent: FULL_CONTENT[6],
        tasks: [
            { id: 1, title: "Software Check", content: "Run `code` to launch the virtual editor (Software)." },
            { id: 2, title: "Hardware Check", content: "Run `sysinfo` to check the CPU (Hardware)." }
        ],
        quiz: [
            { question: "What is the key difference between Hardware and Software?", options: ["Hardware is faster", "Hardware is physical; Software is instructions", "Software is physical; Hardware is instructions"], correctAnswer: 1, explanation: "Hardware is the machine; Software is the mind." },
            { question: "Can you touch Software?", options: ["Yes", "No", "Only on Tuesday"], correctAnswer: 1, explanation: "Software exists only as data and code." },
            { question: "When you close a program, is it uninstalled?", options: ["Yes", "No, it just stops running", "It is deleted"], correctAnswer: 1, explanation: "Uninstalling removes the files; closing just stops the process." }
        ]
    },
    {
        id: 7,
        title: "How Software Works",
        icon: <Zap size={20} />,
        desc: "Memory, Storage, and the Cycle.",
        labs: ['cat', 'touch', 'ls'],
        minigame: 'io-defender',
        minigameMode: 'storage',
        outcomes: ['RAM vs Storage', 'Load/Process/Store'],
        content: CF_007_CONTENT,
        fullContent: FULL_CONTENT[7],
        tasks: [
            { id: 1, title: "Write to RAM", content: "Create a temp file: `touch RAM_test`." },
            { id: 2, title: "Read Output", content: "Read the file content: `cat RAM_test`." },
            { id: 3, title: "Verify Storage", content: "Confirm file existence: `ls`." }
        ],
        quiz: [
            { question: "Which storage is temporary and fast?", options: ["Hard Drive", "RAM (Memory)", "DVD"], correctAnswer: 1, explanation: "RAM is the workspace for running programs." },
            { question: "What happens to RAM when power is lost?", options: ["It is saved", "It is erased", "It doubles in size"], correctAnswer: 1, explanation: "RAM requires power to hold information." },
            { question: "What does 'Saving' do?", options: ["Copies from Storage to Memory", "Copies from Memory to Storage", "Deletes the file"], correctAnswer: 1, explanation: "Saving makes the work permanent on the storage drive." }
        ]
    },
    {
        id: 8,
        title: "Intro to Commands",
        icon: <Terminal size={20} />,
        desc: "Speaking the computer's language.",
        labs: ['dir', 'cd', 'mkdir', 'cls'],
        minigame: 'terminal-velocity',
        outcomes: ['Command Prompt', 'Syntax'],
        content: CF_008_CONTENT,
        fullContent: FULL_CONTENT[8],
        tasks: [{ id: 1, title: "Commander", content: "Use `dir` and `mkdir` in the terminal." }],
        quiz: [
            { question: "What command lists files?", options: ["list", "show", "dir (or ls)"], correctAnswer: 2, explanation: "dir (Directory) or ls (List) shows contents." },
            { question: "What command creates a new folder?", options: ["newfolder", "mkdir", "create"], correctAnswer: 1, explanation: "mkdir stands for 'Make Directory'." },
            { question: "What is Syntax?", options: ["A tax on sins", "The grammar rules of commands", "A type of computer"], correctAnswer: 1, explanation: "Computers need exact syntax to understand commands." }
        ]
    },
    {
        id: 9,
        title: "Safety & Citizenship",
        icon: <ShieldCheck size={20} />,
        desc: "Stay safe online.",
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Password Strength', 'Personal Info'],
        content: CF_009_CONTENT,
        fullContent: FULL_CONTENT[9],
        tasks: [
            { id: 1, title: "Security Log", content: "Create a log: `touch security.log`." },
            { id: 2, title: "Report", content: "Use `edit` to list 3 safe password rules." },
            { id: 3, title: "Audit", content: "Verify your report: `audit security.log`." }
        ],
        quiz: [
            { question: "What makes a password strong?", options: ["Using your name", "Short and easy", "Long and random with symbols"], correctAnswer: 2, explanation: "Complexity and length make it hard to guess." },
            { question: "Should you share your address online?", options: ["Yes, to get free prizes", "No, never publicly", "Only with nice strangers"], correctAnswer: 1, explanation: "Personal info must be protected." },
            { question: "What is a 'Red Flag'?", options: ["A sign of danger", "A cool decoration", "A video game"], correctAnswer: 0, explanation: "Red flags warn you about potential scams or risks." }
        ]
    },
    {
        id: 10,
        title: "Problem Solving",
        icon: <Lightbulb size={20} />,
        desc: "Think like a computer.",
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Algorithms', 'Decomposition'],
        content: CF_010_CONTENT,
        fullContent: FULL_CONTENT[10],
        tasks: [
            { id: 1, title: "Algorithm Design", content: "Create a file: `touch brush_teeth.txt`." },
            { id: 2, title: "Write Steps", content: "Use `edit` to write the steps." },
            { id: 3, title: "Verify Logic", content: "Run `audit brush_teeth.txt`." }
        ],
        quiz: [
            { question: "What is an Algorithm?", options: ["A math test", "A step-by-step solution to a problem", "A robot"], correctAnswer: 1, explanation: "Algorithms are precise instructions." },
            { question: "What is Decomposition?", options: ["Rotting fruit", "Breaking a big problem into small parts", "Mixing colors"], correctAnswer: 1, explanation: "Decomposition makes complex problems manageable." },
            { question: "What is Debugging?", options: ["Killing bugs", "Finding and fixing errors", "Writing code"], correctAnswer: 1, explanation: "Debugging is the process of correcting mistakes." }
        ]
    },
    {
        id: 11,
        title: "Architect's Handbook",
        icon: <BookOpen size={20} />,
        desc: "A deep-dive into the ΩMEGA CODE architecture and stack.",
        labs: ['ls', 'sysinfo'],
        outcomes: ['Understand Full-Stack layers', 'Analyze VFS logic', 'Evaluate Portal security'],
        content: ARCHITECTS_HANDBOOK_CONTENT,
        fullContent: FULL_CONTENT[11],
        tasks: [
            {
                id: 1,
                title: "Layer A: The Interface (Frontend)",
                content: "Every operator interacts directly with Layer A. This is the CSS/JS layer rendered via Vite. It communicates with the Neural Shell (Terminal) to translate your intent into binary execution.",
                hint: "Look at the terminal output to understand how it communicates with the UI."
            },
            {
                id: 2,
                title: "Layer B: The Neural Shell (Terminal)",
                content: "The Terminal isn't just a text box; it is a full virtualized VFS. It maps your commands to logic controllers. Try running `sysinfo` to see the virtual hardware it reports.",
                hint: "Run `sysinfo` and look for the 'CPU' name.",
                questions: [
                    {
                        id: "q1",
                        question: "What is the reported CPU name in sysinfo?",
                        type: "flag",
                        answer: "Core-Z Quantum Processor"
                    }
                ]
            }
        ],
        quiz: [
            {
                question: "What is the ORM used in this stack?",
                options: ["Sequelize", "Prisma", "Mongoose", "Direct SQL"],
                correctAnswer: 1,
                explanation: "Prisma handles the database abstraction layer."
            },
            {
                question: "Which component represents the 'Neural Shell'?",
                options: ["React UI", "The Terminal VFS", "Express API", "SQLite DB"],
                correctAnswer: 1,
                explanation: "The terminal acts as the interactive interface to the virtual environment."
            }
        ]
    },
    {
        id: 12,
        title: 'The Core',
        icon: <CpuIcon size={20} />,
        desc: 'Binary foundations, hardware architecture, and OS fundamentals.',
        labs: ['ls', 'whoami', 'sysinfo'],
        outcomes: ['Analyze hardware architecture', 'Perform CLI diagnostics', 'Evaluate Hexadecimal data representation'],
        content: MODULE_0_CONTENT,
        fullContent: FULL_CONTENT[12],
        tasks: [
            {
                id: 1,
                title: "The Pulse of the Machine",
                content: "Computers don't see colors or shapes; they see pulses of electricity. We represent these states as 1 (On) and 0 (Off). This is Base 2 logic.",
                hint: "Pulse = 1, Void = 0."
            },
            {
                id: 2,
                title: "Digital Fingerprinting",
                content: "Every operator on the Omega network has a unique signature. Use the `whoami` command to find your active credential name.",
                hint: "Who are you?",
                questions: [
                    {
                        id: "q0_f1",
                        question: "Enter your operator ID found via 'whoami'.",
                        type: "flag",
                        answer: "operator"
                    }
                ]
            }
        ],
        quiz: [
            {
                question: "Why do computers use Base 2 instead of Base 10?",
                options: ["Easier for humans", "Circuit reliability", "Less power", "Invented first"],
                correctAnswer: 1,
                explanation: "Binary is physically robust; distinguishing 2 states is easier than 10."
            },
            {
                question: "What consists of exactly 8 bits?",
                options: ["Nibble", "Byte", "Word", "Packet"],
                correctAnswer: 1,
                explanation: "A Byte is the standard unit of 8 bits."
            },
            {
                question: "Which component fetch-decode-executes?",
                options: ["RAM", "SSD", "CPU", "Bus"],
                correctAnswer: 2,
                explanation: "The CPU is the central processing engine."
            },
            {
                question: "What happens to RAM when power is lost?",
                options: ["Data stays", "Data is lost", "Data gets faster", "Data is encrypted"],
                correctAnswer: 1,
                explanation: "RAM is volatile memory."
            },
            {
                question: "What is the primary role of the OS Kernel?",
                options: ["Play music", "Manage hardware resources", "Edit text", "Connect to WiFi"],
                correctAnswer: 1,
                explanation: "The kernel is the core of the OS that manages hardware/software interaction."
            },
            {
                question: "1024 bytes equals what?",
                options: ["1 MB", "1 KB", "1 GB", "1 TB"],
                correctAnswer: 1,
                explanation: "In binary systems, 2^10 = 1024 bytes = 1 KB."
            }
        ]
    },
    {
        id: 13,
        title: 'The Architect',
        icon: <LayoutDashboard size={20} />,
        desc: 'Structured HTML and Layout Logic.',
        labs: ['mkdir', 'touch', 'edit', 'audit'],
        outcomes: ['Organize file structures', 'Write semantic HTML', 'Apply responsive layout logic'],
        content: MODULE_1_CONTENT,
        fullContent: FULL_CONTENT[13],
        tasks: [
            { id: 1, title: "Initialize Project", content: "Create a folder: `mkdir project`." },
            { id: 2, title: "Create Homepage", content: "Create the file: `touch index.html`." },
            { id: 3, title: "Write HTML", content: "Use `edit index.html` to add <header> or <nav> tags." },
            { id: 4, title: "Verify Structure", content: "Run `audit index.html` to check your code." }
        ],
        quiz: [
            {
                question: "Which is a semantic HTML tag?",
                options: ["<div>", "<span>", "<header>", "<b>"],
                correctAnswer: 2,
                explanation: "<header> provides semantic meaning, unlike <div>."
            },
            {
                question: "What property adds space INSIDE an element's border?",
                options: ["Margin", "Padding", "Space", "Gap"],
                correctAnswer: 1,
                explanation: "Padding is the internal spacing."
            },
            {
                question: "Which CSS property creates a Flexbox layout?",
                options: ["display: flex", "layout: flex", "flex: true", "float: left"],
                correctAnswer: 0,
                explanation: "display: flex initializes the flex layout engine."
            },
            {
                question: "What does a relative path starting with './' mean?",
                options: ["Parent directory", "Current directory", "Root directory", "Home directory"],
                correctAnswer: 1,
                explanation: "./ refers to the current working directory."
            },
            {
                question: "Which tag is best for navigation links?",
                options: ["<links>", "<main>", "<nav>", "<menu>"],
                correctAnswer: 2,
                explanation: "<nav> is the standard semantic tag for navigation."
            },
            {
                question: "How do you specify a 2D layout in CSS?",
                options: ["Flexbox", "CSS Grid", "Tables", "Positioning"],
                correctAnswer: 1,
                explanation: "CSS Grid is designed specifically for 2-dimensional layouts."
            }
        ]
    },
    {
        id: 14,
        title: 'The Logic',
        icon: <Code2 size={20} />,
        desc: 'Programming fundamentals with Python.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Implement control flow', 'Analyze data types', 'Design reusable functions'],
        content: MODULE_2_CONTENT,
        fullContent: FULL_CONTENT[14],
        tasks: [
            { id: 1, title: "Create Script", content: "Create a python file: `touch sort.py`." },
            { id: 2, title: "Write Algorithm", content: "Use `edit sort.py` to write a sort function." },
            { id: 3, title: "Run Code", content: "Execute it: `python` (simulated)." },
            { id: 4, title: "Audit Code", content: "Verify logic: `audit sort.py`." }
        ],
        quiz: [
            {
                question: "What is a 'Boolean'?",
                options: ["A whole number", "A decimal", "A True/False value", "A text string"],
                correctAnswer: 2,
                explanation: "Booleans can only be True or False."
            },
            {
                question: "What is an index of the FIRST item in a list?",
                options: ["1", "0", "-1", "First"],
                correctAnswer: 1,
                explanation: "Zero-based indexing is the industry standard."
            },
            {
                question: "Which loop is best for iterating over a known list?",
                options: ["While", "For", "Do-While", "Repeat"],
                correctAnswer: 1,
                explanation: "For loops are designed for iteration over collections."
            },
            {
                question: "What does 'DRY' stand for?",
                options: ["Don't Run Yesterday", "Don't Repeat Yourself", "Do Read Yearly", "Delete Random Yields"],
                correctAnswer: 1,
                explanation: "Don't Repeat Yourself (reusing code)."
            },
            {
                question: "What is an 'Integer'?",
                options: ["A decimal", "A whole number", "A text line", "A list"],
                correctAnswer: 1,
                explanation: "Integers are whole numbers without decimals."
            },
            {
                question: "What is the purpose of a function?",
                options: ["Declare variables", "Package reusable logic", "Connect to internet", "Style the UI"],
                correctAnswer: 1,
                explanation: "Functions allow you to bundle code and reuse it."
            }
        ]
    },
    {
        id: 15,
        title: 'The Scripter',
        icon: <Zap size={20} />,
        desc: 'JavaScript Fundamentals and Runtime.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Execute server-side JS', 'Analyze Event Loop mechanisms', 'Manage constant scopes'],
        content: MODULE_3_CONTENT,
        fullContent: FULL_CONTENT[15],
        tasks: [
            { id: 1, title: "Init Script", content: "Create a script: `touch app.js`." },
            { id: 2, title: "Write Code", content: "Use `edit app.js` to write a function." },
            { id: 3, title: "Verify Syntax", content: "Audit the code: `audit app.js`." }
        ],
        quiz: [
            {
                question: "Which keyword declares a block-scoped variable that CANNOT be reassigned?",
                options: ["var", "let", "const", "def"],
                correctAnswer: 2,
                explanation: "const is used for constants that won't be reassigned."
            },
            {
                question: "What is the result of 'typeof []'?",
                options: ["array", "object", "list", "undefined"],
                correctAnswer: 1,
                explanation: "In JavaScript, arrays are technically special objects."
            },
            {
                question: "What does '===' check that '==' does not?",
                options: ["Value", "Type", "Memory", "Null"],
                correctAnswer: 1,
                explanation: "=== is strict equality; it checks both value and type."
            },
            {
                question: "Which of these is an Arrow Function?",
                options: ["function foo()", "var foo = () => {}", "foo: function()", "箭头函数"],
                correctAnswer: 1,
                explanation: "The () => syntax defines an arrow function."
            },
            {
                question: "What is Node.js?",
                options: ["A JS library", "A JS runtime for servers", "A browser", "A text editor"],
                correctAnswer: 1,
                explanation: "Node.js allows JS to run outside the browser."
            },
            {
                question: "Difference between Null and Undefined?",
                options: ["None", "Undefined means uninitialized; Null is deliberate emptiness", "Null is for numbers", "Undefined is for objects"],
                correctAnswer: 1,
                explanation: "Undefined is the default state; Null is assigned by the developer."
            }
        ]
    },
    {
        id: 16,
        title: 'The Puppet Master',
        icon: <Activity size={20} />,
        desc: 'DOM Manipulation and Events.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Navigate hierarchical structures', 'Analyze Event Delegation performance', 'Manipulate DOM nodes'],
        content: MODULE_4_CONTENT,
        fullContent: FULL_CONTENT[16],
        tasks: [
            { id: 1, title: "Setup DOM", content: "Create a file: `touch view.html`." },
            { id: 2, title: "Edit Elements", content: "Add a button using `edit view.html`." },
            { id: 3, title: "Audit Structure", content: "Run `audit view.html`." }
        ],
        quiz: [
            {
                question: "What does DOM stand for?",
                options: ["Data Object Model", "Document Object Model", "Digital Order Mode", "Desktop Object Map"],
                correctAnswer: 1,
                explanation: "Document Object Model (representation of HTML structure)."
            },
            {
                question: "How do you select an element with class 'btn'?",
                options: ["getElementById('btn')", "querySelector('.btn')", "querySelector('#btn')", "find('.btn')"],
                correctAnswer: 1,
                explanation: "querySelector uses CSS selectors; classes start with a dot."
            },
            {
                question: "Which method adds a listener for a user click?",
                options: ["onclick()", "attach()", "addEventListener()", "setClick()"],
                correctAnswer: 2,
                explanation: "addEventListener is the robust, modern way to handle events."
            },
            {
                question: "Changing .innerHTML vs .textContent?",
                options: ["No difference", "innerHTML parses HTML strings; textContent does not", "textContent is slower", "innerHTML is more secure"],
                correctAnswer: 1,
                explanation: "textContent is faster and safer as it treats content as raw text."
            },
            {
                question: "What is Event Bubbling?",
                options: ["An event rising from child to parent", "A visual effect", "A memory leak", "Deleting events"],
                correctAnswer: 0,
                explanation: "Bubbling is the process where an event travels up the DOM tree."
            },
            {
                question: "How do you prevent a form from refreshing the page on submit?",
                options: ["e.stop()", "e.preventDefault()", "return false", "stopSubmit()"],
                correctAnswer: 1,
                explanation: "preventDefault() cancels the default browser action."
            }
        ]
    },
    {
        id: 17,
        title: 'The Messenger',
        icon: <Globe size={20} />,
        desc: 'Asynchronous JS, Fetch, and JSON.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Manage Asynchronous state', 'Verify API status codes', 'Analyze Critical Rendering Path blocking'],
        content: MODULE_5_CONTENT,
        fullContent: FULL_CONTENT[17],
        tasks: [
            { id: 1, title: "API Config", content: "Create config: `touch api.config`." },
            { id: 2, title: "Define Endpoints", content: "Edit the file with `edit api.config`." },
            { id: 3, title: "Verify", content: "Run `audit api.config`." }
        ],
        quiz: [
            {
                question: "What is a Promise in JS?",
                options: ["A guarantee your code won't crash", "An object representing the eventual completion of an async operation", "A type of string", "A variable that can't be null"],
                correctAnswer: 1,
                explanation: "Promises handle long-running tasks like network requests."
            },
            {
                question: "What keyword is used inside an async function to wait for a Promise?",
                options: ["wait", "await", "hold", "pause"],
                correctAnswer: 1,
                explanation: "await pauses execution until the promise resolves."
            },
            {
                question: "Which HTTP method is typically used to GET data?",
                options: ["POST", "GET", "PUT", "DELETE"],
                correctAnswer: 1,
                explanation: "GET is for retrieving data."
            },
            {
                question: "What does a 404 Status Code mean?",
                options: ["Success", "Internal Error", "Not Found", "Unauthorized"],
                correctAnswer: 2,
                explanation: "404 means the requested resource could not be found."
            },
            {
                question: "How do you convert a JS object to a JSON string?",
                options: ["JSON.parse()", "JSON.stringify()", "toString()", "toJSON()"],
                correctAnswer: 1,
                explanation: "stringify converts logic to a JSON-formatted string."
            },
            {
                question: "What is the 'Catch' block used for with Promises?",
                options: ["Looping", "Error handling", "Starting the request", "Stopping the server"],
                correctAnswer: 1,
                explanation: "catch handles any errors that occur during the async process."
            }
        ]
    },
    {
        id: 18,
        title: 'The Toolsmith',
        icon: <Layers size={20} />,
        desc: 'Git, NPM, and the Modern Build Chain.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Manage Git Version Control', 'Implement Gitflow branching strategies', 'Configure project build chains'],
        content: MODULE_6_CONTENT,
        fullContent: FULL_CONTENT[18],
        tasks: [
            { id: 1, title: "Ignore Files", content: "Create ignore file: `touch .gitignore`." },
            { id: 2, title: "Configure", content: "Add 'node_modules' via `edit .gitignore`." },
            { id: 3, title: "Audit Config", content: "Verify: `audit .gitignore`." }
        ],
        quiz: [
            {
                question: "What is the primary purpose of Git?",
                options: ["Edit code", "Host websites", "Version control", "Run JavaScript"],
                correctAnswer: 2,
                explanation: "Git tracks changes to files over time."
            },
            {
                question: "Which file lists all project dependencies?",
                options: ["index.html", "package.json", "node_modules", "vite.config.js"],
                correctAnswer: 1,
                explanation: "package.json is the project manifest."
            },
            {
                question: "What does 'npm install' do?",
                options: ["Installs the OS", "Downloads project dependencies", "Builds the website", "Starts a server"],
                correctAnswer: 1,
                explanation: "It reads package.json and downloads the required libraries."
            },
            {
                question: "Why do we use .gitignore?",
                options: ["To hide secret code", "To prevent large or sensitive files from being tracked", "To speed up the internet", "To delete files"],
                correctAnswer: 1,
                explanation: "It prevents tracking of node_modules, logs, and secrets."
            },
            {
                question: "What is 'Vite'?",
                options: ["A programming language", "A build tool and dev server", "A database", "A browser window"],
                correctAnswer: 1,
                explanation: "Vite is a fast modern orchestrator for frontend projects."
            },
            {
                question: "What is a 'Merge Conflict'?",
                options: ["Two people coding on one laptop", "When two changes to the same line cannot be automatically joined by Git", "A hardware failure", "When the server crashes"],
                correctAnswer: 1,
                explanation: "Conflicts happen when Git doesn't know which version of a line to keep."
            }
        ]
    },
    {
        id: 19,
        title: 'The Component',
        icon: <Layers size={20} />,
        desc: 'React Fundamentals and Declarative UI.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Design Declarative UI components', 'Analyze Reconciliation (Diffing) logic', 'Implement JSX architectural patterns'],
        content: MODULE_7_CONTENT,
        fullContent: FULL_CONTENT[19],
        tasks: [
            { id: 1, title: "New Component", content: "Create component: `touch Hero.jsx`." },
            { id: 2, title: "Impl Logic", content: "Write function: `edit Hero.jsx`." },
            { id: 3, title: "Verify JSX", content: "Audit file: `audit Hero.jsx`." }
        ],
        quiz: [
            {
                question: "What is React?",
                options: ["A browser", "A JS library for building UIs", "A database", "A styling language"],
                correctAnswer: 1,
                explanation: "React is a UI library focused on components."
            },
            {
                question: "What is JSX?",
                options: ["A new language", "A syntax extension for JS that looks like HTML", "A CSS framework", "A type of server"],
                correctAnswer: 1,
                explanation: "JSX allows you to write HTML-like structures inside JavaScript code."
            },
            {
                question: "How are 'Props' passed to components?",
                options: ["Via CSS", "Like HTML attributes", "Through the database", "By hidden files"],
                correctAnswer: 1,
                explanation: "Props are passed like <Component name='Neo' />."
            },
            {
                question: "Are React Props read-only or can they be changed by the child?",
                options: ["Read-only", "Mutable", "Depends on the system", "Only if shared"],
                correctAnswer: 0,
                explanation: "Props are immutable from the child's perspective (One-way data flow)."
            },
            {
                question: "What is a 'Component'?",
                options: ["A physical part of a computer", "A reusable, self-contained piece of UI", "A line of CSS", "A network packet"],
                correctAnswer: 1,
                explanation: "Components are the building blocks of React applications."
            },
            {
                question: "Difference between Declarative and Imperative UI?",
                options: ["No difference", "Declarative describes the outcome; Imperative describes the steps", "Imperative is faster", "Declarative is for CSS only"],
                correctAnswer: 1,
                explanation: "React (Declarative) allows you to focus on the 'What' instead of the 'How'."
            }
        ]
    },
    {
        id: 20,
        title: 'The State Machine',
        icon: <Activity size={20} />,
        desc: 'React Hooks, State, and Life-cycles.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Master functional Hook patterns', 'Mitigate Stale Closures & Memory Leaks', 'Analyze React re-render cycles'],
        content: MODULE_8_CONTENT,
        fullContent: FULL_CONTENT[20],
        tasks: [
            { id: 1, title: "State Store", content: "Create store: `touch store.js`." },
            { id: 2, title: "Define Hooks", content: "Add useState: `edit store.js`." },
            { id: 3, title: "Audit Pattern", content: "Verify: `audit store.js`." }
        ],
        quiz: [
            {
                question: "What hook is used to manage local component state?",
                options: ["useEffect", "useState", "useContext", "useRef"],
                correctAnswer: 1,
                explanation: "useState is the primary hook for internal memory."
            },
            {
                question: "When does a useEffect with an empty dependency array [] run?",
                options: ["On every render", "Once, after the initial mount", "Every 5 seconds", "Whenever props change"],
                correctAnswer: 1,
                explanation: "An empty array means it only runs once."
            },
            {
                question: "What happens when a component's state is updated?",
                options: ["The browser crashes", "The component re-renders", "The CSS reloads", "Nothing"],
                correctAnswer: 1,
                explanation: "React automatically updates the UI to reflect new state data."
            },
            {
                question: "Why should you NOT call hooks inside a loop?",
                options: ["It uses too much RAM", "It breaks the order of hooks that React relies on", "It's illegal", "It makes the code pink"],
                correctAnswer: 1,
                explanation: "React relies on the call order of hooks to keep track of state between renders."
            },
            {
                question: "How do you update state in [active, setActive] = useState(false)?",
                options: ["active = true", "setActive(true)", "this.state = true", "update(active)"],
                correctAnswer: 1,
                explanation: "You must always use the setter function provided by useState."
            },
            {
                question: "What is a 'Side Effect' in React?",
                options: ["A UI animation", "Anything that affects something outside the component scope (like an API call)", "A bug", "A slow computer"],
                correctAnswer: 1,
                explanation: "Data fetching, subscriptions, or manual DOM changes are side effects."
            }
        ]
    },
    {
        id: 21,
        title: 'The Integrator',
        icon: <ShieldAlert size={20} />,
        desc: 'APIs, Authentication, and Secure Sessions.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Evaluate Auth protocols (JWT)', 'Analyze XSS/CSRF Attack Vectors', 'Implement encrypted communication'],
        content: MODULE_9_CONTENT,
        fullContent: FULL_CONTENT[21],
        tasks: [
            { id: 1, title: "Secure Env", content: "Create env file: `touch .env`." },
            { id: 2, title: "Add Secrets", content: "Add API_KEY: `edit .env`." },
            { id: 3, title: "Security Audit", content: "Verify: `audit .env`." }
        ],
        quiz: [
            {
                question: "What is a JWT?",
                options: ["A JavaScript Web Tool", "JSON Web Token for authentication", "A brand of router", "A programming language"],
                correctAnswer: 1,
                explanation: "JWTs are encoded tokens used to verify user identity securely."
            },
            {
                question: "Should you commit API keys to a public Git repository?",
                options: ["Yes, if they are encrypted", "No, never", "Only if it is a personal project", "Yes, to share with teammates"],
                correctAnswer: 1,
                explanation: "API keys must be strictly protected; use environment variables instead."
            },
            {
                question: "What does CORS stand for?",
                options: ["Core Order Runtime System", "Cross-Origin Resource Sharing", "Centralized Object Routing System", "Code Only Response Style"],
                correctAnswer: 1,
                explanation: "CORS is a security feature that controls how resources are shared between different domains."
            },
            {
                question: "What HTTP header is typically used to send an Auth Token?",
                options: ["Content-Type", "Authorization", "Session-ID", "Cookie"],
                correctAnswer: 1,
                explanation: "The 'Authorization' header (usually with 'Bearer <token>') is the standard."
            },
            {
                question: "Difference between Authentication and Authorization?",
                options: ["None", "Authn is WHO you are; Authz is WHAT you are allowed to do", "Authz is faster", "Authn is for passwords only"],
                correctAnswer: 1,
                explanation: "Authenticating proves identity; Authorizing checks permissions."
            },
            {
                question: "Why use HTTPS instead of HTTP?",
                options: ["It is faster", "It encrypts data in transit", "Google likes it better", "It makes images sharper"],
                correctAnswer: 1,
                explanation: "HTTPS protects data from being intercepted by malicious actors."
            }
        ]
    },
    {
        id: 22,
        title: 'The Deployer',
        icon: <Briefcase size={20} />,
        desc: 'System Architecture and Continuous Delivery.',
        labs: ['touch', 'edit', 'audit'],
        outcomes: ['Design CI/CD deployment logic', 'Evaluate Microservices vs Monolith trade-offs', 'Analyze System Architect outcomes'],
        content: MODULE_10_CONTENT,
        fullContent: FULL_CONTENT[22],
        tasks: [
            { id: 1, title: "Containerize", content: "Create config: `touch Dockerfile`." },
            { id: 2, title: "Define Image", content: "Add 'FROM node': `edit Dockerfile`." },
            { id: 3, title: "Build Audit", content: "Verify: `audit Dockerfile`." }
        ],
        quiz: [
            {
                question: "What is CI/CD?",
                options: ["Computer Interface / Code Design", "Continuous Integration / Continuous Deployment", "Code Inspection / Cloud Delivery", "Component Integration / Cross Deployment"],
                correctAnswer: 1,
                explanation: "CI/CD automates the building, testing, and deployment of applications."
            },
            {
                question: "What is 'Scalability'?",
                options: ["Making the font larger", "The ability of a system to handle increased load", "Comparing code sizes", "A type of database"],
                correctAnswer: 1,
                explanation: "Scalability ensures your app doesn't crash when user traffic grows."
            },
            {
                question: "What is the purpose of a Load Balancer?",
                options: ["To weigh the server", "To distribute incoming traffic across multiple servers", "To check code quality", "To speed up the internet"],
                correctAnswer: 1,
                explanation: "Load balancers prevent any single server from becoming a bottleneck."
            },
            {
                question: "What is 'The Cloud' in deployment terms?",
                options: ["Bad weather", "On-demand availability of computing resources over the internet", "A type of storage only", "A specific Google product"],
                correctAnswer: 1,
                explanation: "Cloud computing allows you to rent servers and services as needed."
            },
            {
                question: "What is a 'Rollback'?",
                options: ["A type of mouse movement", "Reverting to a previous stable version after a failed deployment", "Deleting the code", "A security feature"],
                correctAnswer: 1,
                explanation: "Rollbacks are critical for minimizing downtime when things go wrong."
            },
            {
                question: "Goal of a 'System Architect'?",
                options: ["Draw pretty diagrams", "Design high-level structure and ensure technical requirements are met", "Write all the code", "Manage the company budget"],
                correctAnswer: 1,
                explanation: "Architects focus on the big picture: security, scale, and long-term stability."
            }
        ]
    }
];

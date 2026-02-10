MODULE_ID: CF-008
MODULE_TITLE: Introduction to Commands
PHASE: Computer Foundations
PREREQUISITES: CF-006 (Software vs Hardware), CF-007 (How Software Works)
ESTIMATED_TIME: 60 minutes

---

LEARNING_OBJECTIVES:
- Understand what a command is
- Learn that computers need precise, exact instructions
- Understand the difference between graphical interfaces and text commands
- Learn about Command Prompt (the text-based command tool in Windows)
- Practice giving simple commands to the computer
- Understand why order matters in instructions
- Prepare mental models for programming

---

NEW_TERMS:
- COMMAND: A precise instruction you give to the computer to do a specific task. Commands must be exact—computers cannot guess what you mean.
- GRAPHICAL USER INTERFACE (GUI): A way to control the computer using pictures, icons, and windows that you click with a mouse. This is what you see on the Windows Desktop. Pronounced "gooey."
- COMMAND LINE INTERFACE (CLI): A way to control the computer by typing text commands. No pictures or icons—just text. Pronounced "C-L-I" (each letter separately).
- COMMAND PROMPT: The Windows program that lets you type text commands. It shows a black window where you type instructions.
- SYNTAX: The exact way a command must be written. If the syntax is wrong, the computer won't understand. Like grammar rules for computer commands.
- DIRECTORY: Another word for folder. In Command Prompt, folders are usually called directories. (Same concept as folders from CF-004)
- EXECUTE: To run or carry out a command. When you press Enter after typing a command, the computer executes it.
- OUTPUT: The result the computer shows you after executing a command. (Review from CF-001—same concept)
- ERROR MESSAGE: Text the computer shows when it doesn't understand a command or can't complete it. Error messages help you figure out what went wrong.
- PATH: The location of a file or folder, written as text. Example: C:\Users\YourName\Documents (Review from CF-004)

---

CORE_CONCEPTS:

**What Is a Command?**

A command is a specific instruction you give to a computer. So far, you've been giving commands by clicking:
- Click the Start button → Command to open the Start menu
- Double-click a file → Command to open that file
- Click the X → Command to close a window

But you can also give commands by TYPING them. This is how computers were controlled before graphical interfaces existed, and it's still very powerful.

**GUI vs. CLI: Two Ways to Control a Computer**

GRAPHICAL (GUI):
- You click pictures and icons
- Visual and intuitive
- Easier for beginners
- Example: Clicking folders in File Explorer

COMMAND LINE (CLI):
- You type text commands
- Requires learning specific commands
- Faster for experts
- More powerful for complex tasks
- Example: Typing "dir" to list files in Command Prompt

Both methods accomplish the same tasks—they're just different interfaces. The computer does the same work either way.

**Why Learn Commands?**

Reasons commands are important:
1. **Programming uses command-like thinking** - Code is written commands
2. **Some tasks are faster with commands** - Experts can work quickly
3. **Commands are more precise** - You say exactly what you want
4. **Understanding builds computer literacy** - You see how computers really work
5. **Many advanced tools use commands** - Learning now prepares you for later

**Computers Are Literal**

This is critical to understand:

Computers do EXACTLY what you tell them, nothing more, nothing less. They cannot:
- Guess what you mean
- Figure out typos
- Understand context
- Read your mind

If you type a command with even one letter wrong, the computer won't understand.

Example:
- Correct command: `dir` (shows list of files)
- Wrong command: `dri` (computer doesn't know what "dri" means → error message)

The computer isn't being difficult—it simply doesn't have the ability to guess. It needs exact, precise instructions.

**Syntax: The Rules of Commands**

Every command has syntax rules (how it must be written):
- Spelling must be exact
- Capitalization might matter (depending on the system)
- Spaces must be in the right places
- Special characters like / or - have specific meanings

Think of syntax like grammar. If you said "store the went I yesterday to," people might understand, but that's because humans are smart about language. Computers aren't that smart—they need perfect grammar (syntax).

**Order Matters**

When you give multiple commands, order is important:

Wrong order:
1. Put on shoes
2. Put on socks
Result: This doesn't work well!

Right order:
1. Put on socks
2. Put on shoes
Result: Success!

Computers are the same. The order of commands matters. This is especially important in programming.

---

GUIDED_EXAMPLES:

**Example 1: Comparing GUI and CLI for the Same Task**

Task: See what files are in the Documents folder

GUI METHOD (graphical):
1. Click File Explorer icon
2. Click "Documents" in the left sidebar
3. Look at the list of files shown visually

CLI METHOD (command line):
1. Open Command Prompt
2. Type: `cd Documents`
3. Press Enter
4. Type: `dir`
5. Press Enter
6. See a text list of files

Both methods accomplish the same goal—they just use different interfaces.

**Example 2: Understanding Literal Interpretation**

What you mean to say: "Show me the files"

What a human understands:
- "Show me the files" ✓
- "show me the files" ✓
- "can you show me what files I have?" ✓
- "list my files" ✓

What Command Prompt understands:
- `dir` ✓ (correct command)
- `Dir` ✓ (usually works—Windows is often case-insensitive)
- `show me the files` ✗ (error: not a recognized command)
- `dor` ✗ (error: typo not recognized)
- `dir s` ✗ (error: extra character confuses it)

Only the EXACT command works. The computer cannot interpret natural language (regular human speech).

**Example 3: Command Syntax**

Command: `dir`
- Syntax: Just three letters, no spaces
- What it does: Lists files in the current directory
- Correct: `dir`
- Incorrect: `dir.` (extra period)
- Incorrect: `d ir` (unwanted space)
- Incorrect: `diir` (wrong spelling)

Command: `cd Documents`
- Syntax: Command name, space, folder name
- What it does: Changes to the Documents directory
- Correct: `cd Documents`
- Incorrect: `cdDocuments` (missing space)
- Incorrect: `cd Dcuments` (typo in folder name)
- Incorrect: `Documents cd` (wrong order)

Exact syntax is required!

---

HANDS_ON_TASKS:

**IMPORTANT**: Do these tasks ONLY with adult permission and supervision. Commands can be powerful—only do exactly what's listed here. Don't experiment with other commands without adult approval.

1. **Opening Command Prompt**:
   - Click the Start button
   - Type "cmd" (you'll see "Command Prompt" appear)
   - Click on "Command Prompt"
   - A black window appears—this is Command Prompt
   - You'll see text like: `C:\Users\YourName>`
   - This is the "prompt"—it shows you're ready to type a command
   - The cursor (blinking line) shows where you type

2. **Your First Command: `dir` (Directory Listing)**:
   - In Command Prompt, type exactly: `dir`
   - Press Enter
   - The computer executes the command and shows a list of files and folders
   - This is the same as looking at a folder in File Explorer, but shown as text
   - Notice: The command showed you OUTPUT (the list of files)

3. **Understanding the Current Directory**:
   - Look at the prompt: `C:\Users\YourName>`
   - This shows your current location (directory path)
   - You're in your user folder
   - Commands affect the current directory
   - Type `dir` again and press Enter
   - You see the same files because you're still in the same place

4. **Changing Directories: `cd` Command**:
   - Type exactly: `cd Documents`
   - Press Enter
   - The prompt changes to: `C:\Users\YourName\Documents>`
   - You've moved to the Documents folder
   - Type `dir` and press Enter
   - Now you see the files in your Documents folder
   - You gave TWO commands in order: change location, then list files

5. **Going Back Up: `cd ..` Command**:
   - Type exactly: `cd ..`
   - Press Enter
   - The prompt changes back to: `C:\Users\YourName>`
   - The `..` means "parent folder" (go up one level)
   - You've returned to where you started

6. **Creating a Test Folder: `mkdir` Command**:
   - Make sure you're in your user folder (the prompt should show `C:\Users\YourName>`)
   - Type exactly: `mkdir TestCommandFolder`
   - Press Enter
   - The computer creates a new folder named "TestCommandFolder"
   - Type `dir` to see the list of folders—you'll see your new folder!
   - You can verify by opening File Explorer and looking—the folder is there!
   - This shows that commands do real work—they create actual files and folders

7. **Experiencing an Error on Purpose**:
   - Type: `diiir` (wrong spelling)
   - Press Enter
   - You'll see an error message: "'diiir' is not recognized as an internal or external command..."
   - This is what happens when syntax is wrong
   - The computer cannot guess that you meant `dir`
   - Error messages aren't bad—they tell you something went wrong
   - Now type the correct command: `dir`
   - It works! Exact spelling matters.

8. **Clearing the Screen: `cls` Command**:
   - Your Command Prompt window probably has a lot of text now
   - Type: `cls`
   - Press Enter
   - The screen clears!
   - This command cleans up the window so it's easier to see new output
   - The `cls` command doesn't change any files—it just clears the display

9. **Exiting Command Prompt: `exit` Command**:
   - Type: `exit`
   - Press Enter
   - Command Prompt closes
   - This is the proper way to close Command Prompt using a command
   - (You can also click the X button—both methods work)

---

COMMON_MISTAKES:

- **Mistake**: "I can type commands in any program."
  **Explanation**: Commands work in specific programs designed for them, like Command Prompt. If you type `dir` in Notepad, it just types the letters—it doesn't execute a command. You need to use Command Prompt or similar command-line tools.

- **Mistake**: "If I make a small typo, the computer should understand."
  **Explanation**: Computers are completely literal. They cannot interpret typos or guess what you meant. A single wrong letter makes the entire command unrecognizable. This is why programming requires careful attention to detail.

- **Mistake**: "Commands and clicking do different things."
  **Explanation**: They're just different ways to give instructions. Creating a folder with `mkdir FolderName` does exactly the same thing as right-click → New → Folder. The result is identical—only the interface is different.

- **Mistake**: "I don't need to learn commands because I have a mouse."
  **Explanation**: True, you can accomplish most tasks with a mouse. BUT understanding commands teaches you how computers think, prepares you for programming, and gives you more control. Many advanced tasks are easier with commands once you learn them.

- **Mistake**: "Command Prompt is scary and I might break something."
  **Explanation**: Command Prompt is a tool. The commands you practiced here are safe—they just show information or create folders. Some commands CAN do dangerous things (like deleting files), which is why you should only use commands you understand or that a trusted adult shows you. But Command Prompt itself isn't dangerous—it's just another way to control your computer.

- **Mistake**: "I can type commands in any order and it doesn't matter."
  **Explanation**: Order matters! If you type `dir` and then `cd Documents`, you'll see files from your current location, then move to Documents. If you type `cd Documents` and then `dir`, you'll move to Documents first, then see files there. Different order = different results.

---

SAFETY_AND_RESPONSIBILITY:

- Only use commands you understand or that a trusted adult has approved
- Some commands can delete files or change settings—be very careful
- The commands in this module are safe (dir, cd, mkdir, cls, exit)
- Never use commands like `del`, `rmdir`, or `format` without adult supervision—these can delete things
- If you see a command you don't recognize, DON'T execute it—ask an adult first
- Command Prompt shows your real files—changes you make are permanent
- When learning new commands, practice in a test folder first
- If you get an error message, read it carefully—it often explains what went wrong
- Don't panic if you see an error—errors are how you learn
- Close Command Prompt when you're done to avoid accidentally typing commands

---

WHY_THIS_MATTERS:

Learning commands is a bridge to programming:

**Programming is writing commands**. When you write code, you're typing precise instructions for the computer to follow. Everything you learned here applies:
- Syntax must be exact
- Spelling matters
- Order matters
- Computers are literal
- Error messages help you fix problems

Understanding commands now makes learning to code MUCH easier later. You've already practiced:
- Following syntax rules
- Giving precise instructions
- Debugging errors (when your command didn't work)
- Thinking in steps (do this, then do that)

These are core programming skills!

Commands also teach you:
- How computers really work (underneath the graphical interface)
- How to think logically and precisely
- How to break tasks into steps
- How to troubleshoot when things go wrong

You've moved beyond just USING a computer—you're beginning to CONTROL it at a deeper level. This is the foundation of computer science and programming.

In future modules, you'll learn actual programming languages. But the thinking process is the same: write exact instructions, follow syntax rules, and tell the computer precisely what to do.

---

MASTERY_CHECKLIST:
- [ ] I can explain what a command is (a precise instruction for the computer)
- [ ] I understand the difference between GUI (graphical) and CLI (command-line)
- [ ] I can open Command Prompt in Windows
- [ ] I know how to use the `dir` command to list files
- [ ] I know how to use `cd` to change directories
- [ ] I know how to use `cd ..` to go up one folder level
- [ ] I know how to use `mkdir` to create a new folder
- [ ] I know how to use `cls` to clear the screen
- [ ] I know how to use `exit` to close Command Prompt
- [ ] I understand that syntax must be exact (spelling, spacing, order)
- [ ] I know that computers cannot guess what I mean—they need precise instructions
- [ ] I understand that error messages tell me when syntax is wrong
- [ ] I know that order matters when giving multiple commands
- [ ] I understand that commands and clicking can accomplish the same tasks
- [ ] I know to only use commands I understand or that an adult has approved

MODULE_ID: CF-007
MODULE_TITLE: How Software Works
PHASE: Computer Foundations
PREREQUISITES: CF-006 (Software vs Hardware)
ESTIMATED_TIME: 55 minutes

---

LEARNING_OBJECTIVES:
- Understand what happens when you run a program
- Learn what memory (RAM) is and how it's used
- Understand the role of the processor in running software
- Learn the basic cycle: load, process, store
- Understand why programs sometimes run slowly or freeze
- Learn what "saving" really means
- Understand the difference between storage and memory

---

NEW_TERMS:
- MEMORY (RAM): Temporary fast storage that the processor uses while programs are running. When you turn off the computer, everything in memory is erased. RAM stands for Random Access Memory.
- STORAGE: Permanent storage that keeps your files even when the computer is off. Examples: hard drive, solid-state drive (SSD). (Review from CF-001)
- LOAD: Copying a program or file from storage into memory so the processor can work with it. This happens when you open a program or file.
- PROCESS: The processor following instructions and doing calculations. This is the "thinking" work of the computer.
- SAVE: Copying your work from memory back to storage so it won't be lost when you close the program or turn off the computer.
- FREEZE: When a program stops responding to your input. This usually means the program is stuck in a loop or waiting for something and can't process your commands.
- CRASH: When a program stops working completely and closes unexpectedly. This often means the program encountered an error it couldn't handle.
- MULTITASKING: Running multiple programs at the same time. The processor switches between them very quickly so it seems like they're all running simultaneously.
- BACKGROUND: Programs that are running but not currently visible or being used actively. They're still in memory and the processor still gives them attention.
- FOREGROUND: The program window you're currently using. It gets priority from the processor.

---

CORE_CONCEPTS:

**The Load-Process-Store Cycle**

When you use a computer, this cycle happens constantly:

1. **LOAD**: Copy from storage (permanent) to memory (temporary)
2. **PROCESS**: Processor works with the information in memory
3. **STORE**: Copy from memory back to storage (to save changes)

Example: Opening and editing a document
- LOAD: The program (like Notepad) loads from storage into memory. Your document file also loads into memory.
- PROCESS: As you type, the processor processes each keystroke and updates the text in memory.
- STORE: When you click "Save," the updated document is copied from memory back to storage.

**Storage vs. Memory: The Critical Difference**

STORAGE (like a hard drive):
- Permanent (keeps data when computer is off)
- Slower to access
- Much larger (hundreds of gigabytes or terabytes)
- Stores programs and files

MEMORY (RAM):
- Temporary (erased when computer turns off)
- Very fast to access
- Smaller (typically 4-16 gigabytes on home computers)
- Holds running programs and open files

Think of storage like a filing cabinet (lots of space, but takes time to find things) and memory like your desk surface (limited space, but everything is immediately accessible).

**What Happens When You Open a Program**

Step-by-step process:
1. You double-click a program icon
2. Windows finds the program's .exe file in storage
3. Windows copies the program from storage into memory (LOAD)
4. The processor starts reading and following the program's instructions from memory
5. The program appears on screen (output to monitor)
6. The program is now running and ready to use

**Why Programs Need Memory**

The processor is extremely fast, but storage is relatively slow. If the processor had to read instructions directly from storage, everything would be very slow. Memory is much faster, so:
- Programs load into memory for fast access
- Files you're working on load into memory
- The processor can quickly read from and write to memory
- This makes everything feel responsive

**What "Saving" Really Means**

When you work on a document:
- The document exists in memory (temporary)
- As you type, changes are made in memory
- Memory is ERASED when you close the program or turn off the computer
- If you don't save, your changes are LOST

When you click "Save":
- The computer copies the document from memory to storage
- Now the changes are permanent (stored on the hard drive)
- Even if you close the program or turn off the computer, the saved version remains

**This is why you must save your work!**

**Multitasking: Running Multiple Programs**

Modern computers can run many programs at once:
- Each program loads into memory
- The processor switches between programs thousands of times per second
- To you, it looks like they're all running simultaneously
- More programs running = more memory used
- If you run too many programs, the computer runs out of memory and becomes slow

**Why Programs Freeze or Crash**

FREEZE: The program is stuck and can't respond
- Might be waiting for something (like reading a large file)
- Might be stuck in a loop (doing the same thing repeatedly)
- The program is still running, but not responding to your input

CRASH: The program encounters an error and stops working
- An instruction in the code had a problem
- The program ran out of memory
- A file the program needed was missing or damaged
- Windows closes the program and removes it from memory

---

GUIDED_EXAMPLES:

**Example 1: The Life Cycle of Editing a Text File**

Initial state:
- Storage: Contains "story.txt" file (saved yesterday)
- Memory: Empty (computer just started)
- Monitor: Shows Windows Desktop

You double-click "story.txt":
1. LOAD: Windows loads Notepad program from storage into memory
2. LOAD: Windows loads "story.txt" file from storage into memory
3. PROCESS: Processor runs Notepad, which displays the file content
4. OUTPUT: Monitor shows Notepad window with your story

You type a new paragraph:
1. INPUT: Keyboard sends signals as you type
2. PROCESS: Notepad software tells processor to add the new text to the story in memory
3. OUTPUT: Monitor shows the new text appearing
4. **Important**: The changes are ONLY in memory right now, not saved to storage!

You click File → Save:
1. PROCESS: Notepad software tells Windows to save
2. STORE: Windows copies the updated story from memory back to storage
3. STORE: The "story.txt" file on the hard drive is now updated with your new paragraph
4. Now the changes are permanent!

You close Notepad:
1. PROCESS: Windows closes the Notepad program
2. Memory is cleared (Notepad and the story are removed from memory)
3. Storage: Still contains the saved "story.txt" file
4. The file is safe because you saved it!

**Example 2: Understanding Memory Limits**

Your computer has 8 GB of memory (this is typical).

Scenario 1 - Light use:
- Windows operating system: Uses 2 GB of memory
- Web browser with 3 tabs: Uses 1 GB
- Notepad: Uses 0.01 GB (very small)
- Total: About 3 GB used, 5 GB available
- Result: Everything runs smoothly and quickly

Scenario 2 - Heavy use:
- Windows operating system: Uses 2 GB
- Web browser with 20 tabs: Uses 3 GB
- Video editing software: Uses 2 GB
- Music player: Uses 0.5 GB
- Game: Uses 1.5 GB
- Total: 9 GB needed, but only 8 GB available!
- Result: Computer becomes slow or programs crash because there's not enough memory

**Example 3: What Happens If You Don't Save**

Dangerous scenario:
1. You open Notepad and write a story (all work is in memory)
2. You work for 30 minutes (still only in memory)
3. Power outage happens!
4. Computer turns off
5. Memory is erased (it needs power to keep information)
6. When computer restarts, your story is GONE
7. It was never saved to storage

Safe scenario:
1. You open Notepad and write a story
2. After 5 minutes, you click Save (copied to storage)
3. You write more, then click Save again
4. Power outage happens!
5. Memory is erased, but storage keeps the last saved version
6. When computer restarts, you can open the file
7. You only lost work done after the last save

**Lesson: Save frequently!**

---

HANDS_ON_TASKS:

**IMPORTANT**: Do these tasks ONLY with adult permission and supervision.

1. **Observing the Load Process**:
   - Make sure all programs are closed
   - Double-click the Calculator icon
   - Notice there's a brief delay before it appears (this is the LOAD time)
   - During that delay, Windows is copying Calculator from storage into memory
   - On a fast computer, this happens in less than a second
   - The Calculator is now in memory and running
   - Close Calculator (it's removed from memory)

2. **Understanding Memory vs. Storage**:
   - Open Notepad
   - Type: "This text is in memory right now"
   - DON'T save yet
   - Everything you typed is in memory (temporary)
   - Now click File → Save As
   - Choose Documents folder and name it "memory-test.txt"
   - Click Save
   - The text is now ALSO in storage (permanent)
   - Close Notepad (text removed from memory)
   - Navigate to Documents folder in File Explorer
   - Double-click "memory-test.txt"
   - It opens! The text was saved to storage, so it still exists
   - This demonstrates that saving copies from memory to storage

3. **Testing Multitasking**:
   - Open Calculator
   - Open Notepad
   - Open Paint (Start → Paint)
   - You now have three programs running
   - All three are in memory at the same time
   - Click between the windows—they all stay open
   - This is multitasking: multiple programs in memory simultaneously
   - Close all three programs

4. **Understanding File Size and Load Time**:
   - Open Paint
   - Draw a small simple picture (just a few lines)
   - Save it as "small-picture.png" in Documents
   - Close Paint
   - Open File Explorer and find "small-picture.png"
   - Right-click it → Properties
   - Look at the "Size" - it might be 5-20 KB (very small)
   - Small files load into memory quickly
   - Close the Properties window

5. **Save Frequency Practice**:
   - Open Notepad
   - Type one sentence
   - Click File → Save, name it "practice-saving.txt"
   - Type another sentence
   - Click File → Save (quick save, no need to rename)
   - Type a third sentence
   - Click File → Save again
   - Get in the habit: Save after every important change
   - This ensures your work is copied from memory to storage frequently
   - Close Notepad

6. **Observing What's Running** (Windows 10/11):
   - Press Ctrl + Alt + Delete
   - Click "Task Manager"
   - You'll see a list of running programs
   - Look at the "Memory" column—it shows how much memory each program uses
   - Notice that Windows itself uses memory
   - Look at the total memory usage at the bottom
   - This shows what's currently in memory
   - Close Task Manager (just click the X)
   - **Note**: Don't change anything in Task Manager—just observe

---

COMMON_MISTAKES:

- **Mistake**: "Storage and memory are the same thing."
  **Explanation**: They're very different! Storage is permanent (hard drive), memory is temporary (RAM). Storage is slower but bigger. Memory is faster but smaller and erases when powered off. Programs and files are stored permanently in storage, but they're copied to memory when you use them.

- **Mistake**: "If a program is on my computer, it's in memory."
  **Explanation**: Installed programs are stored in storage (on the hard drive). They're only copied into memory when you run them. When you close a program, it's removed from memory but remains in storage. "Installed" means "in storage." "Running" means "in memory and being processed."

- **Mistake**: "I don't need to save because the computer remembers everything."
  **Explanation**: The computer only permanently remembers things saved to storage. Work in memory is temporary and will be lost if you don't save it. Until you click "Save," your changes are only in memory and can be lost if the program crashes or the power goes out.

- **Mistake**: "The processor stores my files."
  **Explanation**: The processor doesn't store anything—it processes (follows instructions and does calculations). Storage devices store files. Memory temporarily holds files while you work on them. The processor reads from memory, processes the information, and writes results back to memory. But the processor itself doesn't store things long-term.

- **Mistake**: "If my computer is slow, I need more storage space."
  **Explanation**: Maybe, but probably not. Speed is usually limited by memory (RAM) or processor speed, not storage space. If you run many programs at once and they don't all fit in memory, the computer becomes slow. More storage space just lets you save more files—it doesn't make programs run faster. More memory (RAM) helps with speed.

- **Mistake**: "Saving makes my file disappear from the screen."
  **Explanation**: Saving copies from memory to storage, but the file stays open in memory so you can keep working on it. The file is in BOTH places after saving: in memory (so you can see and edit it) and in storage (so it's saved permanently). Only closing the program removes it from memory.

---

SAFETY_AND_RESPONSIBILITY:

- Save your work frequently (every few minutes)
- If you lose power or the program crashes, you only lose work since the last save
- Don't open too many programs at once—you might run out of memory
- If a program freezes, wait 30 seconds before forcing it to close (it might be processing)
- Never turn off the computer while programs are running—always close programs and use proper shutdown
- If a program crashes, don't panic—reopen it and check if your saved work is still there
- Understand that anything not saved is at risk of being lost
- Auto-save features (in some programs) help, but manual saving is still important

---

WHY_THIS_MATTERS:

Understanding how software works helps you:
- Avoid losing work by saving frequently
- Understand why your computer sometimes runs slowly
- Make better decisions about when to close programs
- Troubleshoot problems ("Did I save?" "Is the computer out of memory?")
- Prepare for programming (eventually you'll write software that uses memory and storage)

When you learn to code in future modules, you'll write programs that:
- Load data into memory
- Process that data
- Save results to storage
- Manage memory efficiently

Understanding this cycle now makes programming concepts easier later.

Think about this: Every app, game, and program works this way. When you play a game:
- The game loads from storage into memory
- Your progress exists in memory while playing
- When you save your game, progress is copied to storage
- If you don't save, you lose your progress

This fundamental pattern applies to everything in computing.

---

MASTERY_CHECKLIST:
- [ ] I can explain the difference between storage and memory (RAM)
- [ ] I know that storage is permanent and memory is temporary
- [ ] I understand the load-process-store cycle
- [ ] I know what happens when I open a program (it loads from storage into memory)
- [ ] I understand what "saving" really means (copying from memory to storage)
- [ ] I know why I must save my work frequently
- [ ] I understand that memory is erased when the computer turns off
- [ ] I know what multitasking means (multiple programs in memory at once)
- [ ] I understand why programs freeze or crash
- [ ] I can explain what the processor does (processes instructions from memory)
- [ ] I know that unsaved work is at risk of being lost
- [ ] I understand why too many open programs make the computer slow

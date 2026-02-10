# Module 12: The Core (Advanced Systems)

## 1. Beyond the Zero and One
In the Foundations, you learned that computers use Binary (0s and 1s). Now, we will learn **Logic Gates**—the physical mechanism that makes this possible.

### The Transistor: The Atomic Switch
A CPU is made of billions of **Transistors**. A transistor is just a microscopic switch with no moving parts. It is controlled by electricity.
- **Voltage High (5V)** -> Switch ON (1)
- **Voltage Low (0V)** -> Switch OFF (0)

### Logic Gates: Doing Math with Switches
By arranging transistors in clever ways, we create **Gates**. A gate takes input bits and produces an output bit based on a rule.

1.  **AND Gate**: Output is 1 ONLY if Input A **AND** Input B are both 1.
    -   `1 AND 1 = 1`
    -   `1 AND 0 = 0`
    -   `0 AND 0 = 0`
    -   *Real world*: "I will go to the movies if I have money AND I have a ride."

2.  **OR Gate**: Output is 1 if Input A **OR** Input B (or both) are 1.
    -   `1 OR 0 = 1`
    -   `0 OR 0 = 0`
    -   *Real world*: "I will eat if I am hungry OR if there is pizza."

3.  **NOT Gate (Inverter)**: Flips the bit.
    -   `NOT 1 = 0`
    -   `NOT 0 = 1`

**Your CPU is just billions of these gates wired together to do math.**

---

## 2. Hexadecimal: The Programmer's Shorthand
Binary represents data, but it is hard for humans to read.
-   Binary: `11111111`
-   Decimal: `255`
-   Hexadecimal: `FF`

**Hexadecimal (Base 16)** is the standard way Engineers view memory and colors.
It uses 16 digits: `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F`

-   **A** = 10
-   **F** = 15

### Why Hex?
One Hex digit perfectly represents **4 bits** (a Nibble).
Two Hex digits perfectly represent **8 bits** (a Byte).

-   `#FFFFFF` (White in CSS) -> RR=255, GG=255, BB=255.
-   Memory Addresses: `0x7C00` (The location where an OS starts loading).

---

## 3. The Fetch-Decode-Execute Cycle
How does the CPU actually run your code? It follows a relentless heartbeat, occurring billions of times per second (GHz).

### Step 1: FETCH
The CPU looks at the **Program Counter (PC)**. The PC is a pointer that says "The next instruction is at memory address 0x104". The CPU asks RAM for that data.

### Step 2: DECODE
The RAM sends back a binary number, e.g., `10110000`. The **Control Unit** inside the CPU looks this up in its "Instruction Set".
-   `1011` might mean "MOV" (Move data).
-   `0000` might mean "To Register A".

### Step 3: EXECUTE
The CPU performs the action. It might engage the **ALU (Arithmetic Logic Unit)** to add two numbers, or it might copy data from RAM to a fast standard storage slot called a **Register**.

### Step 4: STORE
The result is written back to a Register or to RAM.

---

## 4. Memory Hierarchy: The Need for Speed
Not all memory is created equal. From fastest (and expensive) to slowest (and cheap):

1.  **Registers**: Inside the CPU. Instant access. Tiny capacity (Buttons of bytes).
2.  **L1/L2/L3 Cache**: Super-fast memory on the CPU chip. Stores recently used data.
3.  **RAM (Main Memory)**: Fast, temporary workspace. (Gigabytes).
4.  **SSD (Solid State Drive)**: Permanent storage. Fast storage. (Terabytes).
5.  **HDD (Hard Drive)**: Slow, spinning magnetic disks. Cheap bulk storage.

**The "Bottleneck"**: A super-fast CPU often sits idle waiting for slow RAM to send data. This is why "Cache Optimization" is a critical skill for high-performance coding (like Game Engines).

## 5. Engineer's Challenge
If you want to see this in action:
1.  Open Task Manager (Ctrl+Shift+Esc).
2.  Go to the "Performance" tab.
3.  Look at **Speed**, **Threads**, and **Cache**.
4.  You are watching the heartbeat of your machine.

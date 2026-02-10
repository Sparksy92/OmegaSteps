import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

const INITIAL_FS = {
    'root': {
        type: 'dir',
        children: {
            'Documents': { type: 'dir', children: {} },
            'Downloads': { type: 'dir', children: {} },
            'omega_project': {
                type: 'dir',
                children: {
                    'README.md': { type: 'file', content: '# Welcome to Omega Project\nCapture the flag and master the machine.' }
                }
            },
            'secret.txt': { type: 'file', content: 'FLAG{TH3_JOURN3Y_B3G1N5}' }
        }
    }
};

const Terminal = ({ onComplete, onTaskComplete, onCommandLog, fileSystem, onUpdateFileSystem }) => {
    const [lines, setLines] = useState([
        { type: 'system', text: 'Initializing OmegaOS v2.1.0-SANDBOX...' },
        { type: 'system', text: 'Mounting Persistent VFS... OK' },
        { type: 'system', text: 'Connection established. Welcome, Operator.' },
        { type: 'input', text: 'Type "help" to see available commands.' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [cwd, setCwd] = useState(['root']); // Path array
    const [replMode, setReplMode] = useState(null); // 'node' | 'python' | null
    const scrollRef = useRef(null);
    const inputRef = useRef(null);

    const [editorMode, setEditorMode] = useState(false);
    const [editorContent, setEditorContent] = useState('');
    const [editorFile, setEditorFile] = useState('');

    // Use prop filesystem if available, else fallback (though App should provide it)
    const fs = fileSystem || INITIAL_FS;

    useEffect(() => {
        if (scrollRef.current && !editorMode) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [lines, editorMode]);

    const handleContainerClick = () => {
        if (inputRef.current && !editorMode) inputRef.current.focus();
    };

    const getDir = (pathArray) => {
        let current = fs;
        for (const segment of pathArray) {
            if (current[segment] && current[segment].type === 'dir') {
                current = current[segment].children;
            } else {
                return null;
            }
        }
        return current;
    };

    const formatPath = () => '/' + cwd.slice(1).join('/');

    const saveFile = () => {
        const newFs = JSON.parse(JSON.stringify(fs));
        let ptr = newFs;
        for (const segment of cwd) {
            ptr = ptr[segment].children;
        }
        ptr[editorFile] = { type: 'file', content: editorContent };

        if (onUpdateFileSystem) onUpdateFileSystem(newFs);
        setLines([...lines, { type: 'success', text: `Data written to ${editorFile}` }]);
        setEditorMode(false);
        setEditorFile('');
        setEditorContent('');
        if (onTaskComplete) onTaskComplete('edit');
    };

    const handleEditorKeyDown = (e) => {
        if (e.key === 's' && e.ctrlKey) {
            e.preventDefault();
            saveFile();
        }
        if (e.key === 'Escape') {
            setEditorMode(false);
            setLines([...lines, { type: 'system', text: 'Editor closed (unsaved).' }]);
        }
    };

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const rawInput = inputValue.trim();
            if (!rawInput) return;

            // Handle REPL Mode
            if (replMode) {
                const newLines = [...lines, { type: 'user', text: `${replMode === 'python' ? '>>>' : '>'} ${inputValue}` }];

                if (inputValue === 'exit' || inputValue === 'quit()') {
                    setReplMode(null);
                    newLines.push({ type: 'system', text: `Exited ${replMode} REPL.` });
                } else {
                    // Simple simulated evaluation
                    try {
                        if (replMode === 'node') {
                            // Safe-ish eval for education
                            // eslint-disable-next-line no-eval
                            const result = eval(inputValue);
                            newLines.push({ type: 'success', text: String(result) });
                        } else {
                            // Mock Python behavior
                            if (inputValue.startsWith('print')) {
                                const match = inputValue.match(/print\(['"](.+)['"]\)/);
                                if (match) newLines.push({ type: 'success', text: match[1] });
                                else newLines.push({ type: 'error', text: 'SyntaxError: invalid syntax' });
                            } else if (inputValue.includes('=')) {
                                newLines.push({ type: 'system', text: '' }); // Silent assignment
                            } else {
                                newLines.push({ type: 'system', text: 'Traceback (most recent call last): <Simulated Input>' });
                            }
                        }
                    } catch (err) {
                        newLines.push({ type: 'error', text: String(err) });
                    }
                }
                setLines(newLines);
                setInputValue('');
                if (onCommandLog) onCommandLog(`[${replMode}] ${inputValue}`);
                return;
            }

            // Normal Shell Mode
            const parts = rawInput.split(/\s+/);
            const cmd = parts[0].toLowerCase();
            const args = parts.slice(1);

            const newLines = [...lines, { type: 'user', text: `operator@omega:${formatPath()}$ ${inputValue}` }];

            if (onCommandLog) onCommandLog(inputValue);

            // Windows Aliases
            const aliases = {
                'dir': 'ls',
                'cls': 'clear',
                'type': 'cat',
                'del': 'rm',
                'md': 'mkdir',
                'rd': 'rmdir',
                'ren': 'mv',
                'copy': 'cp'
            };

            let finalCmd = cmd;

            // Handle "help" specifically regarding aliases or just pass through
            if (aliases[cmd]) {
                finalCmd = aliases[cmd];
            }

            // Command switch
            switch (finalCmd) {
                case 'help':
                    newLines.push({ type: 'system', text: 'SYSTEM COMMANDS:' });
                    newLines.push({ type: 'system', text: '  - ls (or dir)   : List directory contents' });
                    newLines.push({ type: 'system', text: '  - cd [path]     : Change directory' });
                    newLines.push({ type: 'system', text: '  - clear (or cls): Clear screen' });
                    newLines.push({ type: 'system', text: '  - pwd           : Print working directory' });
                    newLines.push({ type: 'system', text: '  - mkdir [name]  : Create directory' });
                    newLines.push({ type: 'system', text: '  - touch [name]  : Create empty file' });
                    newLines.push({ type: 'system', text: '  - edit [file]   : Open text editor (Nano-lite)' });
                    newLines.push({ type: 'system', text: '  - cat [file]    : Display file content' });
                    newLines.push({ type: 'system', text: '  - audit [file]  : Verify file structure' });
                    newLines.push({ type: 'system', text: '  - rm [name]     : Remove file/dir' });
                    newLines.push({ type: 'system', text: '  - stat [file]   : View file metadata' });
                    newLines.push({ type: 'system', text: '  - grep [pat] [f]: Search file content' });
                    newLines.push({ type: 'system', text: '  - whoami        : Verify identity' });
                    newLines.push({ type: 'system', text: '  - sysinfo       : Display hardware specs' });
                    newLines.push({ type: 'system', text: '  - node          : Start Node.js REPL' });
                    newLines.push({ type: 'system', text: '  - python        : Start Python REPL' });
                    break;

                case 'edit':
                    const editFile = args[0];
                    if (!editFile) {
                        newLines.push({ type: 'error', text: 'Usage: edit [filename]' });
                    } else {
                        const currentFiles = getDir(cwd);
                        let initialContent = '';
                        if (currentFiles[editFile]) {
                            if (currentFiles[editFile].type === 'dir') {
                                newLines.push({ type: 'error', text: `edit: ${editFile} is a directory` });
                                setLines(newLines);
                                setInputValue('');
                                return;
                            }
                            initialContent = currentFiles[editFile].content || '';
                        }
                        setEditorFile(editFile);
                        setEditorContent(initialContent);
                        setEditorMode(true);
                        setInputValue(''); // Clear input so it's clean when returning
                        return; // return early to avoid clearing lines
                    }
                    break;

                case 'audit':
                    const auditFile = args[0];
                    const auditDir = getDir(cwd);

                    if (!auditFile) {
                        newLines.push({ type: 'error', text: 'Usage: audit [filename]' });
                    } else if (auditDir[auditFile]) {
                        const content = auditDir[auditFile].content || '';
                        let passed = false;
                        let msg = 'File structure valid.';

                        // Smart Checks based on extension
                        if (auditFile.endsWith('.html')) {
                            if (content.includes('<') && content.includes('>')) {
                                passed = true;
                                msg = "HTML Tags detected. Structure valid.";
                            } else {
                                msg = "Audit Failed: No HTML tags found.";
                            }
                        } else if (auditFile.endsWith('.js') || auditFile.endsWith('.py')) {
                            if (content.length > 5) {
                                passed = true;
                                msg = "Code logic detected. Syntax valid.";
                            } else {
                                msg = "Audit Failed: File is empty or too short.";
                            }
                        } else {
                            if (content.length > 0) {
                                passed = true;
                                msg = "File content verified.";
                            } else {
                                msg = "Audit Failed: File is empty.";
                            }
                        }

                        if (passed) {
                            newLines.push({ type: 'success', text: `AUDIT PASS: ${msg}` });
                            if (onTaskComplete) onTaskComplete('audit');
                        } else {
                            newLines.push({ type: 'error', text: msg });
                        }
                    } else {
                        newLines.push({ type: 'error', text: `audit: ${auditFile}: No such file` });
                    }
                    break;

                case 'man':
                    const topic = args[0];
                    const MAN_PAGES = {
                        'ls': 'List directory contents. Usage: ls',
                        'cd': 'Change directory. Usage: cd [path]',
                        'mkdir': 'Make directory. Usage: mkdir [name]',
                        'touch': 'Create empty file. Usage: touch [name]',
                        'edit': 'Open file in Nano-Lite editor. usage: edit [file]. Ctrl+S to save, Esc to exit.',
                        'audit': 'Run automated checks on a file code structure. Usage: audit [file]',
                        'rm': 'Remove file or directory. Usage: rm [name]',
                        'cat': 'Concatenate and display file content. Usage: cat [file]',
                        'whoami': 'Verify the current user identity in the OmegaOS environment.',
                        'sysinfo': 'Display detailed virtual hardware and system architecture specifications.',
                        'code': 'Open the simulated neural code editor for logic injection.',
                        'curl': 'Transfer data from or to a server. Usage: curl [url]',
                        'stat': 'Display file or file system status.',
                        'grep': 'Search for patterns in files. Usage: grep [pattern] [file]',
                        'node': 'Interactive JavaScript execution environment. Usage: node',
                        'python': 'Interactive Python environment. Usage: python',
                        'react': 'A JavaScript library for building user interfaces. Key concepts: Components, Props, State.',
                        'omega': 'The OmegaOS kernel. Version 2.1.0-SANDBOX.'
                    };

                    if (!topic) {
                        newLines.push({ type: 'system', text: 'What manual page do you want? Usage: man [topic]' });
                    } else if (MAN_PAGES[topic]) {
                        newLines.push({ type: 'system', text: `--- MANUAL PAGER: ${topic.toUpperCase()} ---` });
                        newLines.push({ type: 'system', text: MAN_PAGES[topic] });
                    } else {
                        newLines.push({ type: 'error', text: `No entry for ${topic}` });
                    }
                    if (onTaskComplete) onTaskComplete('man');
                    break;

                case 'dir':
                case 'ls':
                    // Just ignore flags for this educational sim
                    const pathArg = args.filter(a => !a.startsWith('-'))[0];
                    const targetPath = pathArg ? [...cwd, pathArg] : cwd;
                    const currentDir = getDir(targetPath);
                    if (!currentDir) {
                        newLines.push({ type: 'error', text: `ls: cannot access '${pathArg}': No such directory` });
                    } else {
                        const items = Object.keys(currentDir);
                        if (items.length === 0) {
                            newLines.push({ type: 'system', text: '(empty directory)' });
                        } else {
                            const formatted = items.map(name => {
                                return currentDir[name].type === 'dir' ? `${name}/` : name;
                            }).join('  ');
                            newLines.push({ type: 'system', text: formatted });
                        }
                        if (onTaskComplete) onTaskComplete('ls');
                    }
                    break;

                case 'pwd':
                    newLines.push({ type: 'system', text: formatPath() || '/' });
                    if (onTaskComplete) onTaskComplete('pwd');
                    break;

                case 'cd':
                    if (!args[0] || args[0] === '/') {
                        setCwd(['root']);
                    } else if (args[0] === '..') {
                        if (cwd.length > 1) {
                            setCwd(cwd.slice(0, -1));
                        }
                    } else {
                        const target = args[0];
                        const dir = getDir(cwd);
                        if (dir && dir[target] && dir[target].type === 'dir') {
                            setCwd([...cwd, target]);
                        } else {
                            newLines.push({ type: 'error', text: `cd: no such directory: ${target}` });
                        }
                    }
                    if (onTaskComplete) onTaskComplete('cd');
                    break;

                case 'mkdir':
                    const dirName = args[0] || 'new_folder';
                    const parentDirMk = getDir(cwd);
                    if (parentDirMk[dirName]) {
                        newLines.push({ type: 'error', text: `mkdir: ${dirName} already exists` });
                    } else {
                        const newFs = JSON.parse(JSON.stringify(fs)); // Deep copy
                        let ptr = newFs;
                        for (const segment of cwd) {
                            ptr = ptr[segment].children;
                        }
                        ptr[dirName] = { type: 'dir', children: {} };

                        if (onUpdateFileSystem) onUpdateFileSystem(newFs);
                        newLines.push({ type: 'system', text: `Created directory: ${dirName}` });
                        if (onTaskComplete) onTaskComplete('mkdir');
                    }
                    break;

                case 'touch':
                    const fileName = args[0];
                    if (!fileName) {
                        newLines.push({ type: 'error', text: 'touch: missing file operand' });
                    } else {
                        const newTouchFs = JSON.parse(JSON.stringify(fs)); // Deep Copy
                        let ptrT = newTouchFs;
                        for (const segment of cwd) {
                            ptrT = ptrT[segment].children;
                        }
                        if (!ptrT[fileName]) {
                            ptrT[fileName] = { type: 'file', content: '' };
                            if (onUpdateFileSystem) onUpdateFileSystem(newTouchFs);
                        }
                        if (onTaskComplete) onTaskComplete('touch');
                    }
                    break;

                case 'rm':
                    const rmTarget = args[0];
                    const dirRm = getDir(cwd);
                    if (dirRm[rmTarget]) {
                        const newFsRm = JSON.parse(JSON.stringify(fs));
                        let ptrRm = newFsRm;
                        for (const segment of cwd) {
                            ptrRm = ptrRm[segment].children;
                        }
                        delete ptrRm[rmTarget];
                        if (onUpdateFileSystem) onUpdateFileSystem(newFsRm);
                        newLines.push({ type: 'system', text: `Removed: ${rmTarget}` });
                        if (onTaskComplete) onTaskComplete('rm');
                    } else {
                        newLines.push({ type: 'error', text: `rm: cannot remove '${rmTarget}': No such file or directory` });
                    }
                    break;

                case 'node':
                    setReplMode('node');
                    newLines.push({ type: 'success', text: 'Welcome to Node.js v18.16.0.' });
                    newLines.push({ type: 'system', text: 'Type ".help" for more information.' });
                    if (onTaskComplete) onTaskComplete('node');
                    break;

                case 'python':
                    setReplMode('python');
                    newLines.push({ type: 'success', text: 'Python 3.11.4 (main, Jun 7 2023) [GCC 11.3.0] on linux' });
                    newLines.push({ type: 'system', text: 'Type "help", "copyright", "credits" or "license" for more information.' });
                    if (onTaskComplete) onTaskComplete('python');
                    break;

                case 'whoami':
                    newLines.push({ type: 'system', text: 'operator' });
                    if (onTaskComplete) onTaskComplete('whoami');
                    break;

                case 'sysinfo':
                    newLines.push({ type: 'system', text: '--- SYSTEM ARCHITECTURE ---' });
                    newLines.push({ type: 'system', text: 'Kernel: OmegaOS v2.1.0-SANDBOX' });
                    newLines.push({ type: 'system', text: 'CPU: Core-Z Quantum Processor (Simulated)' });
                    newLines.push({ type: 'system', text: 'RAM: 16GB ECC Virtual Memory' });
                    newLines.push({ type: 'system', text: 'Storage: 512GB NVMe Virtual Block Device' });
                    newLines.push({ type: 'system', text: 'Network: Encrypted Neural Link (Active)' });
                    if (onTaskComplete) onTaskComplete('sysinfo');
                    break;

                case 'code':
                    newLines.push({ type: 'success', text: 'Initializing Neural Code Editor...' });
                    newLines.push({ type: 'system', text: 'Buffer synchronized. Logic patterns verified.' });
                    if (onTaskComplete) onTaskComplete('code');
                    break;

                case 'curl':
                    const url = args[0] || 'http://omega.internal';
                    newLines.push({ type: 'system', text: `Fetching from ${url}...` });
                    newLines.push({ type: 'success', text: 'HTTP/1.1 200 OK' });
                    newLines.push({ type: 'system', text: '{"status": "captured", "payload": "0xDEADBEEF"}' });
                    if (onTaskComplete) onTaskComplete('curl');
                    break;

                case 'stat':
                    const statFile = args[0];
                    const statDir = getDir(cwd);
                    if (statFile && statDir[statFile]) {
                        const item = statDir[statFile];
                        newLines.push({ type: 'system', text: `  File: ${statFile}` });
                        newLines.push({ type: 'system', text: `  Size: ${item.type === 'dir' ? 4096 : (item.content?.length || 0)}` });
                        newLines.push({ type: 'system', text: `  Type: ${item.type === 'dir' ? 'directory' : 'regular file'}` });
                        newLines.push({ type: 'system', text: `  Access: (0755/drwxr-xr-x)` });
                        if (onTaskComplete) onTaskComplete('stat');
                    } else if (!statFile) {
                        newLines.push({ type: 'error', text: 'stat: missing operand' });
                    } else {
                        newLines.push({ type: 'error', text: `stat: cannot stat '${statFile}': No such file or directory` });
                    }
                    break;

                case 'grep':
                    const pattern = args[0];
                    const grepFile = args[1];
                    const grepDir = getDir(cwd);
                    if (pattern && grepFile && grepDir[grepFile]) {
                        const content = grepDir[grepFile].content || '';
                        const matches = content.split('\n').filter(line => line.includes(pattern));
                        if (matches.length > 0) {
                            matches.forEach(m => newLines.push({ type: 'system', text: m }));
                        }
                        if (onTaskComplete) onTaskComplete('grep');
                    } else if (!pattern || !grepFile) {
                        newLines.push({ type: 'error', text: 'Usage: grep [pattern] [file]' });
                    } else {
                        newLines.push({ type: 'error', text: `grep: ${grepFile}: No such file` });
                    }
                    break;

                case 'cat':
                    const catFile = args[0];
                    const currentFiles = getDir(cwd);
                    if (currentFiles[catFile] && currentFiles[catFile].type === 'file') {
                        newLines.push({ type: 'system', text: currentFiles[catFile].content || '(empty file)' });
                        if (onTaskComplete) onTaskComplete('cat');
                    } else {
                        newLines.push({ type: 'error', text: `cat: ${catFile}: No such file` });
                    }
                    break;

                case 'cls':
                case 'clear':
                    setLines([{ type: 'system', text: 'Terminal session reset.' }]);
                    setInputValue('');
                    return;

                // Handled by default case
                // case 'init-module' removed for dynamic handling

                default:
                    if (cmd && cmd.startsWith('init-module')) {
                        if (onComplete) {
                            newLines.push({ type: 'success', text: 'Handshake successful. Unlocking...' });
                            setTimeout(() => onComplete(), 1000);
                        }
                    } else {
                        newLines.push({ type: 'error', text: `Unknown command: ${cmd}` });
                    }
                    break;
            }

            setLines(newLines);
            setInputValue('');
        }
    };

    return (
        <div className="terminal-container glass" onClick={handleContainerClick}>
            <div className="terminal-header">
                <TerminalIcon size={14} />
                <span>omega-shell -- {formatPath()} -- {editorMode ? 'NANO-LITE' : 'bash'}</span>
                {editorMode && <span style={{ marginLeft: 'auto', color: '#00ff88' }}>CTRL+S TO SAVE | ESC TO EXIT</span>}
            </div>

            {editorMode ? (
                <div className="editor-body">
                    <textarea
                        className="editor-textarea"
                        value={editorContent}
                        onChange={(e) => setEditorContent(e.target.value)}
                        onKeyDown={handleEditorKeyDown}
                        autoFocus
                    />
                </div>
            ) : (
                <div className="terminal-body" ref={scrollRef}>
                    {lines.map((l, i) => (
                        <div key={i} className={`line ${l.type}`}>
                            {l.text}
                        </div>
                    ))}
                    <div className="input-line">
                        <span className="prompt">operator@omega:{formatPath()}$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleCommand}
                            autoFocus
                        />
                    </div>
                </div>
            )}

            <style jsx>{`
        .terminal-container {
          height: 450px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          font-family: var(--font-mono);
          border: 1px solid rgba(0, 242, 255, 0.2);
          background: rgba(0, 0, 0, 0.4);
          border-radius: 12px;
        }

        .terminal-header {
          padding: 10px 16px;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          color: var(--text-muted);
          border-bottom: 1px solid var(--glass-border);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .terminal-body {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          font-size: 14px;
          line-height: 1.6;
        }

        .editor-body {
            flex: 1;
            display: flex;
            background: #111;
        }
        
        .editor-textarea {
            flex: 1;
            background: transparent;
            color: #ccc;
            border: none;
            resize: none;
            padding: 20px;
            font-family: var(--font-mono);
            font-size: 14px;
            line-height: 1.5;
            outline: none;
        }

        .line.system { color: #888; }
        .line.user { color: var(--accent-cyan); }
        .line.error { color: #ff4d4d; }
        .line.success { color: #00ff88; }

        .input-line {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 10px;
        }

        .prompt {
          color: #00ff88;
          font-weight: bold;
          white-space: nowrap;
        }

        .input-line input {
          flex: 1;
          background: transparent;
          border: none;
          color: #fff;
          font-family: inherit;
          font-size: inherit;
          outline: none;
        }
      `}</style>
        </div>
    );
};

export default Terminal;

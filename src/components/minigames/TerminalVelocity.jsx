import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Zap, Trophy, Play } from 'lucide-react';

const WORDS = [
    'ls', 'cd', 'mkdir', 'rm', 'touch', 'cat', 'pwd',
    'cp', 'mv', 'sudo', 'grep', 'echo', 'man', 'exit'
];

const SPAWN_RATE = 2000; // ms
const FALL_DURATION = 5; // seconds

export default function TerminalVelocity({ onComplete, onXP }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [input, setInput] = useState('');
    const [targets, setTargets] = useState([]); // { id, word, x }
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3);
    const [gameOver, setGameOver] = useState(false);
    const requestRef = useRef();
    const nextSpawnTime = useRef(0);

    // Game Loop
    useEffect(() => {
        if (!isPlaying || gameOver) return;

        let lastTime = Date.now();

        const loop = () => {
            const now = Date.now();

            // Spawn logic
            if (now > nextSpawnTime.current) {
                const id = Date.now();
                const word = WORDS[Math.floor(Math.random() * WORDS.length)];
                const x = Math.random() * 80 + 10; // 10% to 90% width
                setTargets(prev => [...prev, { id, word, x, spawnedAt: now }]);
                nextSpawnTime.current = now + (SPAWN_RATE - Math.min(score * 50, 1500)); // Get faster
            }

            // Check failures (targets that hit bottom)
            setTargets(prev => {
                const kept = [];
                let hit = false;
                prev.forEach(t => {
                    if (now - t.spawnedAt > FALL_DURATION * 1000) {
                        hit = true;
                    } else {
                        kept.push(t);
                    }
                });

                if (hit) {
                    setLives(l => {
                        if (l <= 1) setGameOver(true);
                        return l - 1;
                    });
                }
                return kept;
            });

            requestRef.current = requestAnimationFrame(loop);
        };

        requestRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(requestRef.current);
    }, [isPlaying, gameOver, score]);

    const handleInput = (e) => {
        const val = e.target.value;
        setInput(val);

        // Check match
        const matchIndex = targets.findIndex(t => t.word === val.trim());
        if (matchIndex !== -1) {
            // Destroy target
            const newTargets = [...targets];
            newTargets.splice(matchIndex, 1);
            setTargets(newTargets);
            setInput('');
            setScore(s => s + 10);
            onXP && onXP(10); // Real-time XP? Or batch?
        }
    };

    const startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setScore(0);
        setLives(3);
        setTargets([]);
        setInput('');
        nextSpawnTime.current = Date.now();
    };

    if (gameOver) {
        return (
            <div className="terminal-velocity-container glass">
                <div className="game-over">
                    <Trophy size={48} className="icon-gold" />
                    <h3>Simulation Failed</h3>
                    <p>Final Score: {score}</p>
                    <button className="primary-btn glow-btn" onClick={startGame}>
                        <Play size={16} /> Retry Protocol
                    </button>
                    <button className="secondary-btn" onClick={() => onComplete && onComplete(score)}>
                        Process Data & Exit
                    </button>
                </div>
            </div>
        );
    }

    if (!isPlaying) {
        return (
            <div className="terminal-velocity-container glass center">
                <Terminal size={48} className="icon-cyan" />
                <h3>Terminal Velocity</h3>
                <p>Type the falling commands to intercept them before they breach the firewall.</p>
                <button className="primary-btn glow-btn" onClick={startGame}>
                    <Play size={16} /> Start Simulation
                </button>
            </div>
        );
    }

    return (
        <div className="terminal-velocity-container glass">
            <div className="hud">
                <div className="score">SCORE: {score}</div>
                <div className="lives">{'❤️'.repeat(lives)}</div>
            </div>

            <div className="game-area">
                <AnimatePresence>
                    {targets.map(t => (
                        <motion.div
                            key={t.id}
                            className="target-word"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 350, opacity: 1 }}
                            exit={{ scale: 2, opacity: 0, color: '#00ff88' }}
                            transition={{ duration: FALL_DURATION, ease: 'linear' }}
                            style={{ left: `${t.x}%` }}
                        >
                            {t.word}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="input-area">
                <span>&gt;</span>
                <input
                    autoFocus
                    value={input}
                    onChange={handleInput}
                    placeholder="Intercept command..."
                />
            </div>

            <style jsx>{`
        .terminal-velocity-container {
          position: relative;
          height: 450px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: rgba(0,0,0,0.8);
          border: 1px solid #00f2ff;
        }
        .center {
            align-items: center;
            justify-content: center;
            gap: 20px;
            text-align: center;
        }
        .hud {
            display: flex;
            justify-content: space-between;
            padding: 10px 20px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            font-family: 'Courier New', monospace;
            font-weight: bold;
            color: #00f2ff;
        }
        .game-area {
            flex: 1;
            position: relative;
        }
        .target-word {
            position: absolute;
            color: #fff;
            background: rgba(0,0,0,0.5);
            padding: 2px 8px;
            border-radius: 4px;
            font-family: monospace;
            font-weight: bold;
            box-shadow: 0 0 10px #bc13fe;
            border: 1px solid #bc13fe;
        }
        .input-area {
            padding: 15px;
            background: rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            gap: 10px;
            border-top: 1px solid rgba(255,255,255,0.1);
        }
        .input-area input {
            background: transparent;
            border: none;
            color: #00ff88;
            font-family: monospace;
            font-size: 18px;
            width: 100%;
            outline: none;
        }
        .game-over {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            margin-top: 80px;
        }
      `}</style>
        </div>
    );
}

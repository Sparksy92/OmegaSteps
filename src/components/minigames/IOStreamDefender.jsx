import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Keyboard, Mouse, Speaker, Printer, Cpu, Box, Disc, Zap, Trophy, Play, Layers } from 'lucide-react';

const Activity = Zap;

const MODES = {
    'default': {
        title: 'Input/Output Sorter',
        leftLabel: 'INPUT',
        rightLabel: 'OUTPUT',
        leftType: 'input',
        rightType: 'output',
        items: [
            { id: 'mouse', type: 'input', icon: Mouse, label: 'Mouse' },
            { id: 'keyboard', type: 'input', icon: Keyboard, label: 'Keyboard' },
            { id: 'mic', type: 'input', icon: Zap, label: 'Microphone' },
            { id: 'monitor', type: 'output', icon: Monitor, label: 'Monitor' },
            { id: 'speaker', type: 'output', icon: Speaker, label: 'Speaker' },
            { id: 'printer', type: 'output', icon: Printer, label: 'Printer' },
        ]
    },
    'hw-sw': {
        title: 'Hardware vs Software',
        leftLabel: 'HARDWARE (Touch it)',
        rightLabel: 'SOFTWARE (Code)',
        leftType: 'hw',
        rightType: 'sw',
        items: [
            { id: 'cpu', type: 'hw', icon: Cpu, label: 'CPU' },
            { id: 'ram', type: 'hw', icon: Disc, label: 'RAM Stick' },
            { id: 'mouse', type: 'hw', icon: Mouse, label: 'Mouse' },
            { id: 'win', type: 'sw', icon: Box, label: 'Windows 11' },
            { id: 'chrome', type: 'sw', icon: Layers, label: 'Chrome' },
            { id: 'game', type: 'sw', icon: Play, label: 'Fortnite' },
        ]
    },
    'storage': {
        title: 'Volatile vs Permanent',
        leftLabel: 'RAM (Forgets)',
        rightLabel: 'DRIVE (Remembers)',
        leftType: 'ram',
        rightType: 'drive',
        items: [
            { id: 'doc', type: 'drive', icon: Box, label: 'Saved File' },
            { id: 'pic', type: 'drive', icon: Box, label: 'Photo.jpg' },
            { id: 'game_save', type: 'drive', icon: Disc, label: 'Save Game' },
            { id: 'clip', type: 'ram', icon: Zap, label: 'Clipboard' },
            { id: 'running', type: 'ram', icon: Activity, label: 'Running App' },
            { id: 'unsaved', type: 'ram', icon: Zap, label: 'Unsaved Word Doc' },
        ]
    }
};

export default function IOStreamDefender({ mode = 'default', onComplete, onXP }) {
    const config = MODES[mode] || MODES['default'];

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentItem, setCurrentItem] = useState(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [feedback, setFeedback] = useState(null);

    const nextItem = () => {
        const item = config.items[Math.floor(Math.random() * config.items.length)];
        setCurrentItem({ ...item, key: Date.now() });
        setFeedback(null);
    };

    const handleChoice = (choice) => {
        if (!currentItem) return;

        // Check against config types (leftType vs rightType)
        const isLeft = choice === 'left';
        const chosenType = isLeft ? config.leftType : config.rightType;

        if (currentItem.type === chosenType) {
            setScore(s => s + 5);
            setFeedback('correct');
            onXP && onXP(5);
        } else {
            setScore(s => Math.max(0, s - 2));
            setFeedback('wrong');
        }

        setTimeout(nextItem, 400);
    };

    useEffect(() => {
        if (!isPlaying) return;
        const timer = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) {
                    setIsPlaying(false);
                    return 0;
                }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isPlaying]);

    const startGame = () => {
        setScore(0);
        setTimeLeft(30);
        setIsPlaying(true);
        nextItem();
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isPlaying) return;
            if (e.key === 'ArrowLeft') handleChoice('left');
            if (e.key === 'ArrowRight') handleChoice('right');
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isPlaying, currentItem]);

    if (!isPlaying && timeLeft === 0) {
        return (
            <div className="io-defender-container glass center">
                <Trophy size={48} className="icon-gold" />
                <h3>Processing Complete</h3>
                <p>Data Sorted: {score} pts</p>
                <button className="primary-btn glow-btn" onClick={startGame} style={{ marginTop: 20 }}>
                    <Play size={16} /> Re-Initialize
                </button>
            </div>
        );
    }

    if (!isPlaying) {
        return (
            <div className="io-defender-container glass center">
                <Cpu size={48} className="icon-purple" />
                <h3>{config.title}</h3>
                <p>Sort the data stream!</p>
                <div className="tutorial">
                    <div>⬅️ LEFT: <strong>{config.leftLabel}</strong></div>
                    <div>➡️ RIGHT: <strong>{config.rightLabel}</strong></div>
                </div>
                <button className="primary-btn glow-btn" onClick={startGame} style={{ marginTop: 20 }}>
                    <Play size={16} /> Start Stream
                </button>
            </div>
        );
    }

    return (
        <div className="io-defender-container glass">
            <div className="hud">
                <div>TIMER: {timeLeft}s</div>
                <div>SCORE: {score}</div>
            </div>

            <div className="game-stage">
                <div className={`lane input-lane ${feedback === 'correct' && currentItem.type === config.leftType ? 'flash-success' : ''}`}>
                    <span>{config.leftLabel}</span>
                </div>

                <div className="center-stage">
                    <AnimatePresence mode='wait'>
                        {currentItem && (
                            <motion.div
                                key={currentItem.key}
                                className={`scrolling-item ${feedback}`}
                                initial={{ y: -50, opacity: 0, scale: 0.5 }}
                                animate={{
                                    y: feedback ? (feedback === 'correct' ? (currentItem.type === config.leftType ? 100 : 100) : 0) : 0,
                                    x: feedback ? (feedback === 'correct' ? (currentItem.type === config.leftType ? -150 : 150) : 0) : 0,
                                    opacity: feedback === 'wrong' ? 0 : 1,
                                    scale: 1
                                }}
                                exit={{ opacity: 0 }}
                            >
                                <currentItem.icon size={64} className="item-icon" />
                                <span className="item-label">{currentItem.label}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className={`lane output-lane ${feedback === 'correct' && currentItem.type === config.rightType ? 'flash-success' : ''}`}>
                    <span>{config.rightLabel}</span>
                </div>
            </div>

            <style jsx>{`
            .io-defender-container {
                height: 400px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                border: 2px solid #555;
                font-family: 'Oswald', sans-serif;
            }
            .center {
                align-items: center;
                justify-content: center;
                text-align: center;
                gap: 15px;
            }
            .hud {
                display: flex;
                justify-content: space-between;
                padding: 15px 30px;
                background: rgba(0,0,0,0.3);
                font-weight: 900;
                font-size: 20px;
            }
            .game-stage {
                flex: 1;
                display: flex;
                position: relative;
            }
            .lane {
                width: 150px;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                background: rgba(0,0,0,0.2);
                border-right: 1px solid rgba(255,255,255,0.05);
                font-weight: 900;
                color: rgba(255,255,255,0.3);
                text-align: center;
                padding: 10px;
                font-size: 0.9rem;
            }
            .lane.output-lane {
                border-right: none;
                border-left: 1px solid rgba(255,255,255,0.05);
            }
            .center-stage {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .scrolling-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 10px;
                padding: 30px;
                background: rgba(255,255,255,0.1);
                border-radius: 20px;
                border: 1px solid rgba(255,255,255,0.2);
            }
            .scrolling-item.wrong {
                background: rgba(255,0,0,0.5);
                border-color: red;
            }
            .scrolling-item.correct {
                background: rgba(0,255,136,0.2);
                border-color: #00ff88;
            }
            .flash-success {
                background: rgba(0,255,136,0.1) !important;
                color: #00ff88 !important;
            }
            .tutorial {
                display: flex;
                gap: 30px;
                margin-top: 10px;
                opacity: 0.8;
            }
        `}</style>
        </div>
    );
}

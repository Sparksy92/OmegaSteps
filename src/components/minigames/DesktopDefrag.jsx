import React, { useState, useEffect } from 'react';
import { motion, Reorder } from 'framer-motion';
import { FileText, Image, Folder, Play, Check, Trash2, Trophy } from 'lucide-react';

const FILES = [
    { id: 'f1', name: 'essay.txt', type: 'doc', icon: FileText },
    { id: 'f2', name: 'photo.jpg', type: 'img', icon: Image },
    { id: 'f3', name: 'notes.txt', type: 'doc', icon: FileText },
    { id: 'f4', name: 'meme.png', type: 'img', icon: Image },
    { id: 'f5', name: 'logo.png', type: 'img', icon: Image },
    { id: 'f6', name: 'homework.doc', type: 'doc', icon: FileText },
];

export default function DesktopDefrag({ onComplete, onXP }) {
    const [queue, setQueue] = useState(FILES);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'

    const current = queue[0];

    const sort = (folder) => {
        if (!current) return;

        if (current.type === folder) {
            setScore(s => s + 10);
            onXP && onXP(10);
            setFeedback('correct');
        } else {
            setScore(s => Math.max(0, s - 5));
            setFeedback('wrong');
        }

        setTimeout(() => {
            setFeedback(null);
            const next = queue.slice(1);
            setQueue(next);
            if (next.length === 0) setFinished(true);
        }, 300);
    };

    const startGame = () => {
        setQueue(FILES);
        setScore(0);
        setFinished(false);
        setIsPlaying(true);
    };

    if (!isPlaying) {
        return (
            <div className="defrag-container glass center" style={{ height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <Folder size={48} className="icon-purple" />
                <h3>Desktop Organizer</h3>
                <p>Clean up the messy files!</p>
                <div style={{ display: 'flex', gap: 20, margin: '20px 0', opacity: 0.8 }}>
                    <div style={{ textAlign: 'center' }}>
                        <Folder color="#00aaff" /> <br /> Documents
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <Image color="#c0f" /> <br /> Images
                    </div>
                </div>
                <button className="primary-btn glow-btn" onClick={startGame}>
                    <Play size={16} /> Start Organizing
                </button>
            </div>
        );
    }

    if (finished) {
        return (
            <div className="defrag-container glass center" style={{ height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <Trophy size={48} className="icon-gold" />
                <h3>Desktop Organized!</h3>
                <p>Final Score: {score}</p>
                <button className="primary-btn glow-btn" onClick={startGame}>
                    <Play size={16} /> Re-organize
                </button>
            </div>
        );
    }

    return (
        <div className="defrag-container glass" style={{ height: 300, position: 'relative', overflow: 'hidden' }}>
            <div className="hud" style={{ padding: 10, display: 'flex', justifyContent: 'space-between', background: 'rgba(0,0,0,0.3)' }}>
                <span>FILES LEFT: {queue.length}</span>
                <span>SCORE: {score}</span>
            </div>

            <div className="sort-game" style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'space-around' }}>

                <motion.button
                    className="folder-bin"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sort('doc')}
                    style={{
                        background: 'rgba(0,100,255,0.1)',
                        border: '2px solid #00aaff',
                        padding: 30,
                        borderRadius: 15,
                        cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        width: 140
                    }}
                >
                    <Folder size={40} color="#00aaff" />
                    <div style={{ marginTop: 10, fontWeight: 'bold', color: '#00aaff' }}>DOCS</div>
                </motion.button>

                <div className="current-file" style={{ textAlign: 'center', width: 140, height: 140, position: 'relative' }}>
                    {current && (
                        <motion.div
                            key={current.id}
                            initial={{ scale: 0, opacity: 0, y: 50 }}
                            animate={{
                                scale: 1,
                                opacity: 1,
                                y: 0,
                                x: feedback === 'correct' ? (current.type === 'doc' ? -150 : 150) : (feedback === 'wrong' ? [0, -10, 10, 0] : 0)
                            }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            style={{
                                background: feedback === 'wrong' ? 'rgba(255,0,0,0.2)' : 'rgba(255,255,255,0.1)',
                                padding: 20,
                                borderRadius: 15,
                                border: feedback === 'wrong' ? '1px solid red' : '1px solid rgba(255,255,255,0.2)'
                            }}
                        >
                            <current.icon size={64} color="white" />
                            <div style={{ marginTop: 10, fontWeight: 'bold' }}>{current.name}</div>
                        </motion.div>
                    )}
                </div>

                <motion.button
                    className="folder-bin"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sort('img')}
                    style={{
                        background: 'rgba(200,0,255,0.1)',
                        border: '2px solid #c0f',
                        padding: 30,
                        borderRadius: 15,
                        cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        width: 140
                    }}
                >
                    <Image size={40} color="#c0f" />
                    <div style={{ marginTop: 10, fontWeight: 'bold', color: '#c0f' }}>PICS</div>
                </motion.button>
            </div>
        </div>
    )
}

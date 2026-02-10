import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Zap, Star, Sparkles, TrendingUp } from 'lucide-react';
import { getRank } from '../utils/gamification';
import confetti from 'canvas-confetti';

/**
 * Level-up celebration modal
 * Displays when user levels up with animations
 */
export function LevelUpCelebration({ show, newLevel, onClose }) {
    const [showConfetti, setShowConfetti] = useState(false);
    const rankInfo = getRank(newLevel);
    const oldRank = getRank(newLevel - 1);
    const rankChanged = rankInfo.name !== oldRank.name;

    useEffect(() => {
        if (show && !showConfetti) {
            setShowConfetti(true);

            // Trigger confetti
            const duration = 3000;
            const end = Date.now() + duration;

            const colors = [rankInfo.color, '#00ff88', '#0088ff'];

            (function frame() {
                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());

            // Auto-close after 5 seconds
            const timer = setTimeout(() => {
                onClose();
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [show, showConfetti, rankInfo.color, onClose]);

    return (
        <AnimatePresence>
            {show && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            backdropFilter: 'blur(8px)',
                            zIndex: 9998,
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        style={{
                            position: 'fixed',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            zIndex: 9999,
                            width: '90%',
                            maxWidth: '500px',
                        }}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{
                            type: 'spring',
                            stiffness: 200,
                            damping: 20,
                        }}
                    >
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9), rgba(20, 20, 40, 0.9))',
                            border: `3px solid ${rankInfo.color}`,
                            borderRadius: '24px',
                            padding: '2rem',
                            boxShadow: `
                0 0 30px ${rankInfo.color}80,
                0 0 60px ${rankInfo.color}40,
                inset 0 0 30px ${rankInfo.color}20
              `,
                            textAlign: 'center',
                        }}>
                            {/* Header */}
                            <motion.div
                                style={{
                                    fontSize: '3rem',
                                    marginBottom: '1rem',
                                }}
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, -10, 10, -10, 0],
                                }}
                                transition={{
                                    duration: 0.6,
                                    repeat: 2,
                                }}
                            >
                                {rankInfo.icon}
                            </motion.div>

                            <motion.h2
                                style={{
                                    fontSize: '2rem',
                                    fontWeight: 'bold',
                                    marginBottom: '0.5rem',
                                    background: `linear-gradient(135deg, ${rankInfo.color}, #00ff88)`,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                Level Up!
                            </motion.h2>

                            <motion.div
                                style={{
                                    fontSize: '3rem',
                                    fontWeight: 'bold',
                                    color: rankInfo.color,
                                    marginBottom: '1rem',
                                    textShadow: `0 0 20px ${rankInfo.color}`,
                                }}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
                            >
                                Level {newLevel}
                            </motion.div>

                            {/* Rank Info */}
                            {rankChanged && (
                                <motion.div
                                    style={{
                                        background: `${rankInfo.color}20`,
                                        border: `2px solid ${rankInfo.color}`,
                                        borderRadius: '16px',
                                        padding: '1rem',
                                        marginBottom: '1rem',
                                    }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div style={{
                                        fontSize: '0.875rem',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        marginBottom: '0.5rem',
                                    }}>
                                        New Rank Unlocked!
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.75rem',
                                        fontSize: '1.5rem',
                                        fontWeight: 'bold',
                                        color: rankInfo.color,
                                    }}>
                                        <Star size={24} />
                                        <span>{rankInfo.name}</span>
                                    </div>
                                    <div style={{
                                        fontSize: '0.875rem',
                                        color: 'rgba(255, 255, 255, 0.6)',
                                        marginTop: '0.5rem',
                                    }}>
                                        {rankInfo.description}
                                    </div>
                                </motion.div>
                            )}

                            {/* Stats */}
                            <motion.div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, 1fr)',
                                    gap: '1rem',
                                    marginBottom: '1.5rem',
                                }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                            >
                                <div style={{
                                    background: 'rgba(0, 255, 136, 0.1)',
                                    borderRadius: '12px',
                                    padding: '0.75rem',
                                }}>
                                    <Zap size={20} color="#00ff88" style={{ marginBottom: '0.25rem' }} />
                                    <div style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                                        More XP
                                    </div>
                                </div>
                                <div style={{
                                    background: 'rgba(0, 136, 255, 0.1)',
                                    borderRadius: '12px',
                                    padding: '0.75rem',
                                }}>
                                    <Trophy size={20} color="#0088ff" style={{ marginBottom: '0.25rem' }} />
                                    <div style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                                        Higher Rank
                                    </div>
                                </div>
                                <div style={{
                                    background: 'rgba(251, 191, 36, 0.1)',
                                    borderRadius: '12px',
                                    padding: '0.75rem',
                                }}>
                                    <TrendingUp size={20} color="#fbbf24" style={{ marginBottom: '0.25rem' }} />
                                    <div style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                                        Keep Growing
                                    </div>
                                </div>
                            </motion.div>

                            {/* Close Button */}
                            <motion.button
                                onClick={onClose}
                                style={{
                                    background: `linear-gradient(135deg, ${rankInfo.color}, #00ff88)`,
                                    color: '#000',
                                    border: 'none',
                                    borderRadius: '12px',
                                    padding: '0.875rem 2rem',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: `0 0 20px ${rankInfo.color}40`,
                                }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Continue
                            </motion.button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

export default LevelUpCelebration;

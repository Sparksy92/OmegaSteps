import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Calendar, Award } from 'lucide-react';
import { getStreakMessage, getStreakMultiplier } from '../utils/streaks';

/**
 * Streak display component
 * Shows current streak with flame animation
 */
export function StreakDisplay({ streakInfo, compact = false }) {
    const { current, longest, broken } = streakInfo;
    const multiplier = getStreakMultiplier(current);
    const message = getStreakMessage(streakInfo);

    if (compact) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 0.75rem',
                background: current > 0
                    ? 'linear-gradient(135deg, rgba(251, 146, 60, 0.2), rgba(239, 68, 68, 0.2))'
                    : 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                border: current > 0 ? '1px solid #fb923c' : '1px solid rgba(255, 255, 255, 0.1)',
            }}>
                <motion.div
                    animate={current > 0 ? {
                        scale: [1, 1.2, 1],
                    } : {}}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatDelay: 2,
                    }}
                >
                    <Flame size={20} color={current > 0 ? '#fb923c' : '#6b7280'} />
                </motion.div>
                <span style={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    color: current > 0 ? '#fb923c' : 'rgba(255, 255, 255, 0.6)',
                }}>
                    {current} Day{current !== 1 ? 's' : ''}
                </span>
                {multiplier > 1 && (
                    <span style={{
                        fontSize: '0.75rem',
                        color: '#fbbf24',
                        fontWeight: '600',
                    }}>
                        {Math.round((multiplier - 1) * 100)}% Bonus!
                    </span>
                )}
            </div>
        );
    }

    return (
        <div className="streak-display" style={{
            background: 'rgba(0, 0, 0, 0.3)',
            border: current > 0 ? '2px solid #fb923c' : '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '1.5rem',
            backdropFilter: 'blur(10px)',
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                marginBottom: '1rem',
            }}>
                <motion.div
                    animate={current > 0 ? {
                        scale: [1, 1.3, 1],
                        rotate: [0, -10, 10, -10, 0],
                    } : {}}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                    }}
                >
                    <Flame size={32} color={current > 0 ? '#fb923c' : '#6b7280'} />
                </motion.div>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: current > 0 ? '#fb923c' : 'rgba(255, 255, 255, 0.6)',
                }}>
                    {current}-Day Streak
                </h3>
            </div>

            {/* Message */}
            <p style={{
                textAlign: 'center',
                color: 'rgba(255, 255, 255, 0.8)',
                marginBottom: '1.5rem',
                fontSize: '0.875rem',
            }}>
                {message}
            </p>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
                marginBottom: '1rem',
            }}>
                {/* Current Streak */}
                <div style={{
                    background: 'rgba(251, 146, 60, 0.1)',
                    borderRadius: '12px',
                    padding: '1rem',
                    textAlign: 'center',
                }}>
                    <div style={{
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        color: '#fb923c',
                        marginBottom: '0.25rem',
                    }}>
                        {current}
                    </div>
                    <div style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255, 255, 255, 0.6)',
                        textTransform: 'uppercase',
                    }}>
                        Current
                    </div>
                </div>

                {/* Longest Streak */}
                <div style={{
                    background: 'rgba(251, 191, 36, 0.1)',
                    borderRadius: '12px',
                    padding: '1rem',
                    textAlign: 'center',
                }}>
                    <div style={{
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        color: '#fbbf24',
                        marginBottom: '0.25rem',
                    }}>
                        {longest}
                    </div>
                    <div style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255, 255, 255, 0.6)',
                        textTransform: 'uppercase',
                    }}>
                        Best
                    </div>
                </div>
            </div>

            {/* Bonus Multiplier */}
            {multiplier > 1 && (
                <motion.div
                    style={{
                        background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(249, 115, 22, 0.2))',
                        border: '1px solid #fbbf24',
                        borderRadius: '12px',
                        padding: '0.75rem',
                        textAlign: 'center',
                    }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#fbbf24',
                    }}>
                        <Award size={16} />
                        <span>
                            {Math.round((multiplier - 1) * 100)}% XP Bonus Active!
                        </span>
                    </div>
                </motion.div>
            )}

            {/* Broken Streak Warning */}
            {broken && (
                <motion.div
                    style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid #ef4444',
                        borderRadius: '12px',
                        padding: '0.75rem',
                        marginTop: '1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        color: '#ef4444',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <Calendar size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                    Streak broken. Login daily to rebuild!
                </motion.div>
            )}
        </div>
    );
}

export default StreakDisplay;

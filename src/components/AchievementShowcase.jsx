import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

/**
 * Achievement card component
 * Displays individual achievement with unlock status
 */
export function AchievementCard({ achievement, unlocked = false, progress = null }) {
    const tierColors = {
        bronze: '#cd7f32',
        silver: '#c0c0c0',
        gold: '#fbbf24',
        platinum: '#a855f7',
    };

    const tierColor = tierColors[achievement.tier] || '#6b7280';

    return (
        <motion.div
            className="achievement-card"
            style={{
                background: unlocked
                    ? `linear-gradient(135deg, ${tierColor}15, rgba(255, 255, 255, 0.05))`
                    : 'rgba(255, 255, 255, 0.03)',
                border: `2px solid ${unlocked ? tierColor : 'rgba(255, 255, 255, 0.1)'}`,
                borderRadius: '12px',
                padding: '1rem',
                position: 'relative',
                overflow: 'hidden',
                opacity: unlocked ? 1 : 0.6,
                filter: unlocked ? 'none' : 'grayscale(70%)',
            }}
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.2 }}
        >
            {/* Tier badge */}
            <div style={{
                position: 'absolute',
                top: '0.5rem',
                right: '0.5rem',
                fontSize: '0.625rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: tierColor,
                backgroundColor: `${tierColor}20`,
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
            }}>
                {achievement.tier}
            </div>

            {/* Icon */}
            <div style={{
                fontSize: '3rem',
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                {achievement.icon}
            </div>

            {/* Name */}
            <h3 style={{
                fontSize: '1.125rem',
                fontWeight: 'bold',
                marginBottom: '0.5rem',
                color: unlocked ? tierColor : 'rgba(255, 255, 255, 0.6)',
                textAlign: 'center',
            }}>
                {achievement.name}
            </h3>

            {/* Description */}
            <p style={{
                fontSize: '0.875rem',
                color: 'rgba(255, 255, 255, 0.7)',
                marginBottom: '0.75rem',
                textAlign: 'center',
            }}>
                {achievement.description}
            </p>

            {/* XP Reward */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                color: '#00ff88',
                fontWeight: '600',
            }}>
                <span>⚡</span>
                <span>+{achievement.xpReward} XP</span>
            </div>

            {/* Progress indicator if applicable */}
            {progress !== null && !unlocked && (
                <div style={{
                    marginTop: '0.75rem',
                    width: '100%',
                }}>
                    <div style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255, 255, 255, 0.6)',
                        marginBottom: '0.25rem',
                        textAlign: 'center',
                    }}>
                        {progress}% Complete
                    </div>
                    <div style={{
                        width: '100%',
                        height: '4px',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '2px',
                        overflow: 'hidden',
                    }}>
                        <motion.div
                            style={{
                                height: '100%',
                                backgroundColor: tierColor,
                                width: `${progress}%`,
                            }}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>
            )}

            {/* Unlocked stamp */}
            {unlocked && (
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: '0.5rem',
                        right: '0.5rem',
                        color: tierColor,
                    }}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                    <Trophy size={20} />
                </motion.div>
            )}
        </motion.div>
    );
}

/**
 * Achievement showcase component
 * Grid display of all achievements
 */
export function AchievementShowcase({ achievements, unlockedIds = [], userStats = {} }) {
    const categories = [...new Set(achievements.map(a => a.category))];

    return (
        <div className="achievement-showcase" style={{
            padding: '2rem',
        }}>
            <h2 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #00ff88, #0088ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
            }}>
                🏆 Achievements
            </h2>

            {categories.map(category => {
                const categoryAchievements = achievements.filter(a => a.category === category);

                return (
                    <div key={category} style={{ marginBottom: '2rem' }}>
                        <h3 style={{
                            fontSize: '1.25rem',
                            fontWeight: '600',
                            marginBottom: '1rem',
                            textTransform: 'capitalize',
                            color: 'rgba(255, 255, 255, 0.9)',
                        }}>
                            {category}
                        </h3>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                            gap: '1rem',
                        }}>
                            {categoryAchievements.map(achievement => (
                                <AchievementCard
                                    key={achievement.id}
                                    achievement={achievement}
                                    unlocked={unlockedIds.includes(achievement.id)}
                                    progress={null} // TODO: Calculate progress from userStats
                                />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default AchievementShowcase;

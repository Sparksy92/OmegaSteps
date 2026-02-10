import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Award, Zap } from 'lucide-react';
import { getRank } from '../utils/gamification';

/**
 * Leaderboard component
 * Displays top students ranked by XP with Medal positions
 */
export function Leaderboard({ students, currentUserId, maxDisplay = 10 }) {
    const [filter, setFilter] = useState('all'); // all, class, global

    // Sort students by XP (descending)
    const sortedStudents = [...students].sort((a, b) => b.totalXP - a.totalXP);
    const displayStudents = sortedStudents.slice(0, maxDisplay);

    // Find current user's rank
    const currentUserRank = sortedStudents.findIndex(s => s.id === currentUserId) + 1;
    const currentuser = sortedStudents.find(s => s.id === currentUserId);

    const getMedalIcon = (rank) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return null;
    };

    return (
        <div className="leaderboard" style={{
            background: 'rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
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
                marginBottom: '1.5rem',
            }}>
                <Trophy size={28} color="#fbbf24" />
                <h2 style={{
                    fontSize: '1.75rem',
                    fontWeight: 'bold',
                    background: 'linear-gradient(135deg, #fbbf24, #f97316)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    Top Operators
                </h2>
            </div>

            {/* Current User Summary (if not in top 10) */}
            {currentUserRank > maxDisplay && currentUser && (
                <div style={{
                    background: 'rgba(0, 255, 136, 0.1)',
                    border: '2px solid #00ff88',
                    borderRadius: '12px',
                    padding: '1rem',
                    marginBottom: '1rem',
                }}>
                    <div style={{
                        fontSize: '0.875rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        marginBottom: '0.5rem',
                    }}>
                        Your Rank
                    </div>
                    <LeaderboardEntry
                        student={currentUser}
                        rank={currentUserRank}
                        isCurrentUser={true}
                        showMedal={false}
                    />
                </div>
            )}

            {/* Leaderboard Entries */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
            }}>
                {displayStudents.map((student, idx) => {
                    const rank = idx + 1;
                    return (
                        <LeaderboardEntry
                            key={student.id}
                            student={student}
                            rank={rank}
                            isCurrentUser={student.id === currentUserId}
                            medal={getMedalIcon(rank)}
                        />
                    );
                })}
            </div>

            {/* Motivational Message */}
            {currentUserRank > 3 && (
                <motion.div
                    style={{
                        marginTop: '1rem',
                        padding: '0.75rem',
                        background: 'rgba(59, 130, 246, 0.1)',
                        borderRadius: '8px',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        color: '#3b82f6',
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <TrendingUp size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                    Keep learning to climb the ranks!
                </motion.div>
            )}
        </div>
    );
}

/**
 * Individual leaderboard entry
 */
function LeaderboardEntry({ student, rank, isCurrentUser, medal }) {
    const rankInfo = getRank(student.level || 0);

    return (
        <motion.div
            className={`leaderboard-entry ${isCurrentUser ? 'current-user' : ''}`}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 1rem',
                background: isCurrentUser
                    ? 'linear-gradient(135deg, rgba(0, 255, 136, 0.15), rgba(0, 136, 255, 0.15))'
                    : 'rgba(255, 255, 255, 0.05)',
                border: isCurrentUser
                    ? '2px solid #00ff88'
                    : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                transition: 'all 0.2s',
            }}
            whileHover={{
                scale: 1.02,
                boxShadow: isCurrentUser
                    ? '0 0 20px rgba(0, 255, 136, 0.3)'
                    : '0 4px 12px rgba(0, 0, 0, 0.3)',
            }}
        >
            {/* Rank Number */}
            <div style={{
                minWidth: '2.5rem',
                textAlign: 'center',
            }}>
                {medal ? (
                    <span className="medal" style={{ fontSize: '1.5rem' }}>{medal}</span>
                ) : (
                    <span className="rank" style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        color: isCurrentUser ? '#00ff88' : 'rgba(255, 255, 255, 0.5)',
                    }}>
                        #{rank}
                    </span>
                )}
            </div>

            {/* User Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: isCurrentUser ? '#00ff88' : '#ffffff',
                    marginBottom: '0.25rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                }}>
                    {student.username || `Student ${student.id}`}
                    {isCurrentUser && (
                        <span style={{
                            marginLeft: '0.5rem',
                            fontSize: '0.75rem',
                            color: '#00ff88',
                            fontWeight: 'normal',
                        }}>
                            (You)
                        </span>
                    )}
                </div>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.75rem',
                    color: 'rgba(255, 255, 255, 0.6)',
                }}>
                    <span style={{ color: rankInfo.color }}>
                        {rankInfo.icon} {rankInfo.name}
                    </span>
                    <span>•</span>
                    <span>Level {student.level || 0}</span>
                </div>
            </div>

            {/* XP Display */}
            <div style={{
                textAlign: 'right',
            }}>
                <div style={{
                    fontSize: '1.125rem',
                    fontWeight: 'bold',
                    color: '#00ff88',
                    marginBottom: '0.125rem',
                }}>
                    {student.totalXP?.toLocaleString() || 0}
                </div>
                <div style={{
                    fontSize: '0.75rem',
                    color: 'rgba(255, 255, 255, 0.5)',
                }}>
                    XP
                </div>
            </div>
        </motion.div>
    );
}

export default Leaderboard;

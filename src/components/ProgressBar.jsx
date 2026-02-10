import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated progress bar component
 * Shows completion progress with smooth animation
 */
export function ProgressBar({
    current,
    total,
    label,
    color = '#00ff88',
    showPercentage = true,
    showCount = true,
    height = '8px',
    glowEffect = true,
}) {
    const percentage = Math.min((current / total) * 100, 100);

    return (
        <div className="progress-container" style={{ marginBottom: '1rem' }}>
            {label && (
                <div className="progress-header" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem',
                    fontSize: '0.875rem',
                    color: 'rgba(255, 255, 255, 0.8)',
                }}>
                    <span className="progress-label">{label}</span>
                    {showCount && (
                        <span className="progress-count" style={{
                            fontWeight: 'bold',
                            color: color,
                        }}>
                            {current}/{total}
                        </span>
                    )}
                </div>
            )}

            <div className="progress-track" style={{
                width: '100%',
                height: height,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '999px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.3)',
            }}>
                <motion.div
                    className="progress-fill"
                    style={{
                        height: '100%',
                        backgroundColor: color,
                        borderRadius: '999px',
                        boxShadow: glowEffect ? `0 0 10px ${color}` : 'none',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{
                        duration: 0.8,
                        ease: [0.4, 0.0, 0.2, 1],
                        delay: 0.1,
                    }}
                />
            </div>

            {showPercentage && (
                <div className="progress-percent" style={{
                    marginTop: '0.25rem',
                    fontSize: '0.75rem',
                    color: 'rgba(255, 255, 255, 0.6)',
                    textAlign: 'right',
                }}>
                    {Math.round(percentage)}%
                </div>
            )}
        </div>
    );
}

export default ProgressBar;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Floating XP notification component
 * Displays when user gains XP with animation
 */
export function XPNotification({ xp, show, onComplete, bonusText = null }) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="xp-notification"
                    style={{
                        position: 'fixed',
                        bottom: '20px',
                        right: '20px',
                        zIndex: 9999,
                        pointerEvents: 'none',
                    }}
                    initial={{ x: 50, opacity: 0, scale: 0.8 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                >
                    <div style={{
                        background: 'rgba(0, 20, 10, 0.9)',
                        border: '1px solid #00ff88',
                        borderRadius: '8px',
                        padding: '10px 16px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                    }}>
                        <span style={{ fontSize: '1.2rem' }}>⚡</span>
                        <div>
                            <div className="xp-amount" style={{
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                color: '#00ff88',
                            }}>
                                +{xp} XP
                            </div>
                            {bonusText && (
                                <div style={{
                                    fontSize: '0.75rem',
                                    color: '#fbbf24',
                                    fontWeight: '600',
                                }}>
                                    {bonusText}
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default XPNotification;

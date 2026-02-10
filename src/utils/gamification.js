// Gamification System - XP, Levels, and Ranks

// XP Reward Constants
export const XP_REWARDS = {
    TASK_COMPLETE: 50,
    QUIZ_PER_QUESTION: 20,
    QUIZ_PERFECT_BONUS: 100,
    MODULE_COMPLETE: 200,
    FIRST_TRY_BONUS: 25,
    SPEED_BONUS: 50, // Complete in < median time
    STREAK_MULTIPLIER: 0.1, // +10% per day
    DAILY_LOGIN: 10,
};

/**
 * Calculate XP earned for a specific action
 * @param {string} action - The action type (e.g., 'TASK_COMPLETE')
 * @param {object} metadata - Additional data for multipliers
 * @returns {number} Total XP earned
 */
export function calculateXP(action, metadata = {}) {
    let xp = XP_REWARDS[action] || 0;

    // Apply bonus multipliers
    if (metadata.perfect) xp += XP_REWARDS.QUIZ_PERFECT_BONUS;
    if (metadata.firstTry) xp += XP_REWARDS.FIRST_TRY_BONUS;
    if (metadata.speed) xp += XP_REWARDS.SPEED_BONUS;

    // Streak multiplier (stacks)
    if (metadata.streakDays && metadata.streakDays > 0) {
        const multiplier = 1 + (metadata.streakDays * XP_REWARDS.STREAK_MULTIPLIER);
        xp = Math.floor(xp * multiplier);
    }

    return Math.floor(xp);
}

/**
 * Calculate level based on total XP
 * Uses square root curve for balanced progression
 * @param {number} totalXP - Player's total accumulated XP
 * @returns {number} Current level
 */
export function getLevel(totalXP) {
    // Square root progression: Level = sqrt(XP / 100)
    // Level 1 = 100 XP
    // Level 5 = 2,500 XP
    // Level 10 = 10,000 XP
    // Level 20 = 40,000 XP
    return Math.floor(Math.sqrt(totalXP / 100));
}

/**
 * Calculate XP needed for next level
 * @param {number} currentLevel - Current player level
 * @returns {number} XP required to reach next level
 */
export function getXPForNextLevel(currentLevel) {
    const nextLevel = currentLevel + 1;
    return (nextLevel * nextLevel) * 100;
}

/**
 * Get XP progress to next level
 * @param {number} totalXP - Total accumulated XP
 * @returns {object} Progress info {current, required, percentage}
 */
export function getLevelProgress(totalXP) {
    const currentLevel = getLevel(totalXP);
    const currentLevelXP = (currentLevel * currentLevel) * 100;
    const nextLevelXP = getXPForNextLevel(currentLevel);
    const xpIntoLevel = totalXP - currentLevelXP;
    const xpNeeded = nextLevelXP - currentLevelXP;

    return {
        current: xpIntoLevel,
        required: xpNeeded,
        percentage: Math.floor((xpIntoLevel / xpNeeded) * 100),
    };
}

/**
 * Get rank based on level with cyberpunk theme
 * @param {number} level - Player level
 * @returns {object} Rank info {name, icon, color, description}
 */
export function getRank(level) {
    if (level < 5) {
        return {
            name: 'Trainee',
            icon: '🌱',
            color: '#6b7280',
            description: 'Just starting your journey into the digital realm',
        };
    }
    if (level < 10) {
        return {
            name: 'Junior Operator',
            icon: '⚡',
            color: '#3b82f6',
            description: 'Learning the basics of system navigation',
        };
    }
    if (level < 20) {
        return {
            name: 'Senior Operator',
            icon: '🔥',
            color: '#f97316',
            description: 'Skilled in the fundamentals of coding',
        };
    }
    if (level < 30) {
        return {
            name: 'Elite Hacker',
            icon: '💀',
            color: '#a855f7',
            description: 'Mastered advanced programming techniques',
        };
    }
    return {
        name: 'Architect',
        icon: '👑',
        color: '#fbbf24',
        description: 'Supreme commander of code and systems',
    };
}

/**
 * Get all rank thresholds for display
 * @returns {array} Array of rank info with level threshold
 */
export function getAllRanks() {
    return [
        { level: 0, ...getRank(0) },
        { level: 5, ...getRank(5) },
        { level: 10, ...getRank(10) },
        { level: 20, ...getRank(20) },
        { level: 30, ...getRank(30) },
    ];
}

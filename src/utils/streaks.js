// Streak Tracking System

/**
 * Calculate login streak based on user's login history
 * @param {array} loginDates - Array of ISO date strings
 * @returns {object} Streak information
 */
export function calculateStreak(loginDates) {
    if (!loginDates || loginDates.length === 0) {
        return {
            current: 0,
            longest: 0,
            lastLogin: null,
        };
    }

    // Sort dates descending
    const sortedDates = loginDates
        .map(d => new Date(d).setHours(0, 0, 0, 0))
        .sort((a, b) => b - a);

    const today = new Date().setHours(0, 0, 0, 0);
    const yesterday = today - (24 * 60 * 60 * 1000);

    // Check if streak is active (logged in today or yesterday)
    const lastLogin = sortedDates[0];
    const isActiveStreak = lastLogin === today || lastLogin === yesterday;

    if (!isActiveStreak) {
        return {
            current: 0,
            longest: calculateLongestStreak(sortedDates),
            lastLogin: new Date(lastLogin),
            broken: true,
        };
    }

    // Calculate current streak
    let currentStreak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
        const diff = sortedDates[i - 1] - sortedDates[i];
        const daysDiff = diff / (24 * 60 * 60 * 1000);

        if (daysDiff === 1) {
            currentStreak++;
        } else {
            break;
        }
    }

    return {
        current: currentStreak,
        longest: Math.max(currentStreak, calculateLongestStreak(sortedDates)),
        lastLogin: new Date(lastLogin),
        broken: false,
    };
}

/**
 * Calculate longest streak from login history
 * @param {array} sortedDates - Sorted array of timestamps
 * @returns {number} Longest streak count
 */
function calculateLongestStreak(sortedDates) {
    if (sortedDates.length === 0) return 0;

    let longest = 1;
    let current = 1;

    for (let i = 1; i < sortedDates.length; i++) {
        const diff = sortedDates[i - 1] - sortedDates[i];
        const daysDiff = diff / (24 * 60 * 60 * 1000);

        if (daysDiff === 1) {
            current++;
            longest = Math.max(longest, current);
        } else {
            current = 1;
        }
    }

    return longest;
}

/**
 * Get streak bonus multiplier
 * @param {number} streakDays - Current streak count
 * @returns {number} Multiplier (e.g., 1.5 for 50% bonus)
 */
export function getStreakMultiplier(streakDays) {
    if (streakDays < 3) return 1.0;
    if (streakDays < 7) return 1.1; // 10% bonus
    if (streakDays < 14) return 1.25; // 25% bonus
    if (streakDays < 30) return 1.5; // 50% bonus
    return 2.0; // 100% bonus for 30+ days!
}

/**
 * Get streak milestone rewards
 * @param {number} streakDays - Current streak count
 * @returns {object|null} Milestone info if reached, null otherwise
 */
export function getStreakMilestone(streakDays) {
    const milestones = [
        { days: 3, name: 'Getting Started', reward: 50, icon: '🔥' },
        { days: 7, name: 'Week Warrior', reward: 150, icon: '⚡' },
        { days: 14, name: 'Two Week Champion', reward: 300, icon: '💪' },
        { days: 30, name: 'Month Master', reward: 1000, icon: '👑' },
        { days: 60, name: 'Unstoppable', reward: 2500, icon: '🚀' },
        { days: 100, name: 'Legendary', reward: 5000, icon: '🏆' },
    ];

    // Find the milestone just reached
    return milestones.find(m => m.days === streakDays) || null;
}

/**
 * Get streak status message
 * @param {object} streakInfo - Streak information object
 * @returns {string} Status message
 */
export function getStreakMessage(streakInfo) {
    if (streakInfo.broken) {
        return `Your ${streakInfo.longest}-day streak ended. Start a new one today!`;
    }

    if (streakInfo.current === 0) {
        return 'Start your learning streak today!';
    }

    if (streakInfo.current === 1) {
        return 'Great start! Come back tomorrow to continue your streak.';
    }

    if (streakInfo.current < 7) {
        return `${streakInfo.current} day streak! Keep it going!`;
    }

    if (streakInfo.current < 30) {
        return `Amazing ${streakInfo.current}-day streak! You're on fire! 🔥`;
    }

    return `Legendary ${streakInfo.current}-day streak! You're unstoppable! 🚀`;
}

/**
 * Check if user logged in today
 * @param {array} loginDates - Array of ISO date strings
 * @returns {boolean} True if logged in today
 */
export function loggedInToday(loginDates) {
    if (!loginDates || loginDates.length === 0) return false;

    const today = new Date().setHours(0, 0, 0, 0);
    return loginDates.some(d => new Date(d).setHours(0, 0, 0, 0) === today);
}

/**
 * Record a login for today
 * @param {array} loginDates - Existing login dates
 * @returns {array} Updated login dates
 */
export function recordLogin(loginDates = []) {
    const today = new Date().toISOString();
    const todayDate = new Date().setHours(0, 0, 0, 0);

    // Check if already logged in today
    const alreadyLoggedToday = loginDates.some(
        d => new Date(d).setHours(0, 0, 0, 0) === todayDate
    );

    if (alreadyLoggedToday) {
        return loginDates;
    }

    return [...loginDates, today];
}

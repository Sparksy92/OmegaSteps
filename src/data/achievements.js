// Achievement and Badge System

/**
 * Achievement definitions with unlock criteria
 */
export const ACHIEVEMENTS = [
    // Beginner Achievements
    {
        id: 'first_steps',
        name: 'First Steps',
        description: 'Complete your first module',
        icon: '👣',
        category: 'progress',
        tier: 'bronze',
        criteria: { modulesCompleted: 1 },
        xpReward: 50,
    },
    {
        id: 'getting_started',
        name: 'Getting Started',
        description: 'Complete 3 modules',
        icon: '🚀',
        category: 'progress',
        tier: 'bronze',
        criteria: { modulesCompleted: 3 },
        xpReward: 100,
    },

    // Foundation Achievements
    {
        id: 'foundations_master',
        name: 'Foundations Master',
        description: 'Complete all Computer Foundations modules',
        icon: '🎓',
        category: 'milestone',
        tier: 'gold',
        criteria: { cfModulesComplete: 10 },
        xpReward: 500,
    },
    {
        id: 'full_stack',
        name: 'Full Stack Complete',
        description: 'Complete all modules in the curriculum',
        icon: '🏆',
        category: 'milestone',
        tier: 'platinum',
        criteria: { modulesCompleted: 21 }, // 10 CF + 11 advanced
        xpReward: 1000,
    },

    // Quiz Achievements
    {
        id: 'perfect_quiz',
        name: 'Perfect Score',
        description: 'Get 100% on any quiz',
        icon: '💯',
        category: 'skill',
        tier: 'silver',
        criteria: { quizPerfect: 1 },
        xpReward: 75,
    },
    {
        id: 'quiz_master',
        name: 'Quiz Master',
        description: 'Get 100% on 5 different quizzes',
        icon: '🧠',
        category: 'skill',
        tier: 'gold',
        criteria: { quizPerfect: 5 },
        xpReward: 250,
    },

    // Streak Achievements
    {
        id: 'week_streak',
        name: 'Dedicated Learner',
        description: 'Login 7 days in a row',
        icon: '🔥',
        category: 'consistency',
        tier: 'silver',
        criteria: { loginStreak: 7 },
        xpReward: 150,
    },
    {
        id: 'month_streak',
        name: 'Unstoppable',
        description: 'Login 30 days in a row',
        icon: '⚡',
        category: 'consistency',
        tier: 'platinum',
        criteria: { loginStreak: 30 },
        xpReward: 1000,
    },

    // Speed Achievements
    {
        id: 'speed_demon',
        name: 'Speed Demon',
        description: 'Complete a module faster than average',
        icon: '💨',
        category: 'mastery',
        tier: 'silver',
        criteria: { speedRecord: 1 },
        xpReward: 100,
    },
    {
        id: 'speedrunner',
        name: 'Speedrunner',
        description: 'Complete 5 modules faster than average',
        icon: '🏃',
        category: 'mastery',
        tier: 'gold',
        criteria: { speedRecord: 5 },
        xpReward: 300,
    },

    // Task Achievements
    {
        id: 'task_completionist',
        name: 'Task Completionist',
        description: 'Complete 50 tasks',
        icon: '✅',
        category: 'progress',
        tier: 'silver',
        criteria: { tasksCompleted: 50 },
        xpReward: 200,
    },
    {
        id: 'terminal_adept',
        name: 'Terminal Adept',
        description: 'Execute 100 terminal commands',
        icon: '⌨️',
        category: 'mastery',
        tier: 'gold',
        criteria: { commandsExecuted: 100 },
        xpReward: 250,
    },

    // Social Achievements
    {
        id: 'top_ten',
        name: 'Top 10',
        description: 'Reach top 10 on the leaderboard',
        icon: '🥉',
        category: 'competitive',
        tier: 'gold',
        criteria: { leaderboardRank: 10 },
        xpReward: 300,
    },
    {
        id: 'podium_finish',
        name: 'Podium Finish',
        description: 'Reach top 3 on the leaderboard',
        icon: '🥈',
        category: 'competitive',
        tier: 'platinum',
        criteria: { leaderboardRank: 3 },
        xpReward: 500,
    },
    {
        id: 'champion',
        name: 'Champion',
        description: 'Reach #1 on the leaderboard',
        icon: '🥇',
        category: 'competitive',
        tier: 'platinum',
        criteria: { leaderboardRank: 1 },
        xpReward: 1000,
    },
];

/**
 * Check which achievements a user has unlocked
 * @param {object} userStats - User statistics object
 * @param {array} currentAchievements - Already unlocked achievement IDs
 * @returns {array} Newly unlocked achievements
 */
export function checkAchievements(userStats, currentAchievements = []) {
    const newlyUnlocked = ACHIEVEMENTS.filter(achievement => {
        // Skip if already unlocked
        if (currentAchievements.includes(achievement.id)) {
            return false;
        }

        // Check if all criteria are met
        return Object.entries(achievement.criteria).every(([key, value]) => {
            const userValue = userStats[key] || 0;

            // For rank-based criteria (lower is better)
            if (key === 'leaderboardRank' && userStats[key]) {
                return userStats[key] <= value;
            }

            // For count-based criteria
            return userValue >= value;
        });
    });

    return newlyUnlocked;
}

/**
 * Get achievement by ID
 * @param {string} id - Achievement ID
 * @returns {object|null} Achievement object or null
 */
export function getAchievementById(id) {
    return ACHIEVEMENTS.find(a => a.id === id) || null;
}

/**
 * Get achievements by category
 * @param {string} category - Category name
 * @returns {array} Achievements in category
 */
export function getAchievementsByCategory(category) {
    return ACHIEVEMENTS.filter(a => a.category === category);
}

/**
 * Get achievements by tier
 * @param {string} tier - Tier name (bronze, silver, gold, platinum)
 * @returns {array} Achievements in tier
 */
export function getAchievementsByTier(tier) {
    return ACHIEVEMENTS.filter(a => a.tier === tier);
}

/**
 * Calculate completion percentage
 * @param {array} unlockedIds - Array of unlocked achievement IDs
 * @returns {number} Percentage (0-100)
 */
export function getAchievementProgress(unlockedIds = []) {
    return Math.floor((unlockedIds.length / ACHIEVEMENTS.length) * 100);
}

/**
 * Get achievement statistics
 * @param {array} unlockedIds - Array of unlocked achievement IDs
 * @returns {object} Stats by tier and category
 */
export function getAchievementStats(unlockedIds = []) {
    const unlocked = ACHIEVEMENTS.filter(a => unlockedIds.includes(a.id));

    const byTier = {
        bronze: unlocked.filter(a => a.tier === 'bronze').length,
        silver: unlocked.filter(a => a.tier === 'silver').length,
        gold: unlocked.filter(a => a.tier === 'gold').length,
        platinum: unlocked.filter(a => a.tier === 'platinum').length,
    };

    const byCategory = {};
    unlocked.forEach(a => {
        byCategory[a.category] = (byCategory[a.category] || 0) + 1;
    });

    return { byTier, byCategory };
}

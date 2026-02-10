const express = require('express');
const cors = require('cors');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Serve static files from the build directory
app.use(express.static(path.join(__dirname, 'dist')));

// Diagnostic: Log every incoming request
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

// Helper for JSON serialization
const safeJsonParse = (str, fallback) => {
    try { return JSON.parse(str); } catch { return fallback; }
};

// Get user progress
app.get('/api/progress/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const user = await prisma.user.findUnique({
            where: { operatorId: userId },
            include: { progress: true }
        });

        if (user && user.progress) {
            // Expand JSON strings back to objects for the frontend
            const p = user.progress;
            const expanded = {
                ...p,
                unlockedModuleIds: safeJsonParse(p.unlockedModules, [0]),
                completedModuleIds: safeJsonParse(p.completedModules, []),
                initializedModuleIds: safeJsonParse(p.initializedModules, []),
                commandHistory: safeJsonParse(p.commandHistory, []),
                quizDetails: safeJsonParse(p.quizDetails, {}),
                competencies: safeJsonParse(p.competencies, { VCS: 0, SYS: 0, DEV: 0, SEC: 0 }),
                sessionDurations: safeJsonParse(p.sessionDurations, {}),
                fileSystem: safeJsonParse(p.fileSystem, { root: { type: 'dir', children: {} } }),
                roomProgress: safeJsonParse(p.roomProgress, {}),
            };
            res.json(expanded);
        } else {
            res.json(null);
        }
    } catch (error) {
        console.error('DB Error:', error);
        res.status(500).json({ error: 'Database failure' });
    }
});

// Get list of all users
app.get('/api/users', async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { operatorId: true }
        });
        res.json(users.map(u => u.operatorId));
    } catch (error) {
        res.status(500).json({ error: 'Failed to list users' });
    }
});

// Get aggregated analytics
app.get('/api/analytics', async (req, res) => {
    try {
        const allProgress = await prisma.progress.findMany();
        const totalStudents = allProgress.length;

        let totalXP = 0;
        const moduleCompletions = {};
        const globalCompetencies = { VCS: 0, SYS: 0, DEV: 0, SEC: 0 };

        allProgress.forEach(p => {
            totalXP += p.xp || 0;

            // Re-hydrate JSONs
            const completed = safeJsonParse(p.completedModules, []);
            completed.forEach(id => moduleCompletions[id] = (moduleCompletions[id] || 0) + 1);

            const comps = safeJsonParse(p.competencies, {});
            Object.keys(globalCompetencies).forEach(k => {
                globalCompetencies[k] += (comps[k] || 0);
            });
        });

        // Calculate averages
        const averages = {
            xp: totalStudents ? totalXP / totalStudents : 0,
            competencies: {}
        };
        Object.keys(globalCompetencies).forEach(key => {
            averages.competencies[key] = totalStudents ? globalCompetencies[key] / totalStudents : 0;
        });

        res.json({ totalStudents, moduleCompletions, averages });
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate analytics' });
    }
});

// Save user progress
app.post('/api/progress/:userId', async (req, res) => {
    const { userId } = req.params;
    const data = req.body;

    try {
        // Upsert User first
        const user = await prisma.user.upsert({
            where: { operatorId: userId },
            update: {},
            create: { operatorId: userId, role: 'STUDENT' }
        });

        // Upsert Progress
        // Note: We deliberately serialize complex objects to strings for SQLite/Prisma simplicity
        await prisma.progress.upsert({
            where: { userId: user.id },
            update: {
                activeModuleId: data.activeModuleId,
                xp: data.xp,
                unlockedModules: JSON.stringify(data.unlockedModuleIds || []),
                completedModules: JSON.stringify(data.completedModuleIds || []),
                initializedModules: JSON.stringify(data.initializedModuleIds || []),
                commandHistory: JSON.stringify(data.commandHistory || []),
                quizDetails: JSON.stringify(data.quizDetails || {}),
                competencies: JSON.stringify(data.competencies || {}),
                sessionDurations: JSON.stringify(data.sessionDurations || {}),
                fileSystem: JSON.stringify(data.fileSystem || {}), // Persist VFS
                roomProgress: JSON.stringify(data.roomProgress || {}),
                instructorFeedback: data.instructorFeedback
            },
            create: {
                userId: user.id,
                activeModuleId: data.activeModuleId,
                xp: data.xp,
                unlockedModules: JSON.stringify(data.unlockedModuleIds || []),
                completedModules: JSON.stringify(data.completedModuleIds || []),
                initializedModules: JSON.stringify(data.initializedModuleIds || []),
                commandHistory: JSON.stringify(data.commandHistory || []),
                quizDetails: JSON.stringify(data.quizDetails || {}),
                competencies: JSON.stringify(data.competencies || {}),
                sessionDurations: JSON.stringify(data.sessionDurations || {}),
                fileSystem: JSON.stringify(data.fileSystem || {}),
                roomProgress: JSON.stringify(data.roomProgress || {}),
                instructorFeedback: data.instructorFeedback
            }
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Error saving progress:', error);
        res.status(500).json({ error: 'Failed to save progress' });
    }
});

// Admin Authentication
app.post('/api/admin/verify', (req, res) => {
    const { password } = req.body;
    if (password === 'Master2026') {
        res.json({ success: true });
    } else {
        res.status(401).json({ success: false, error: 'INVALID INSTRUCTOR KEY' });
    }
});

// Catch-all handler for SPA (Must be last)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

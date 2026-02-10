-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Progress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "activeModuleId" INTEGER NOT NULL DEFAULT 0,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "unlockedModules" TEXT NOT NULL DEFAULT '[0]',
    "completedModules" TEXT NOT NULL DEFAULT '[]',
    "initializedModules" TEXT NOT NULL DEFAULT '[]',
    "commandHistory" TEXT NOT NULL DEFAULT '[]',
    "quizDetails" TEXT NOT NULL DEFAULT '{}',
    "competencies" TEXT NOT NULL DEFAULT '{"VCS":0,"SYS":0,"DEV":0,"SEC":0}',
    "sessionDurations" TEXT NOT NULL DEFAULT '{}',
    "fileSystem" TEXT NOT NULL DEFAULT '{"root":{"type":"dir","children":{}}}',
    "roomProgress" TEXT NOT NULL DEFAULT '{}',
    "instructorFeedback" TEXT,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Progress" ("activeModuleId", "commandHistory", "competencies", "completedModules", "fileSystem", "id", "initializedModules", "instructorFeedback", "quizDetails", "sessionDurations", "unlockedModules", "updatedAt", "userId", "xp") SELECT "activeModuleId", "commandHistory", "competencies", "completedModules", "fileSystem", "id", "initializedModules", "instructorFeedback", "quizDetails", "sessionDurations", "unlockedModules", "updatedAt", "userId", "xp" FROM "Progress";
DROP TABLE "Progress";
ALTER TABLE "new_Progress" RENAME TO "Progress";
CREATE UNIQUE INDEX "Progress_userId_key" ON "Progress"("userId");
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;

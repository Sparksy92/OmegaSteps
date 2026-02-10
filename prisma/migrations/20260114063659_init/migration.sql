-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "operatorId" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'STUDENT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Progress" (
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
    "instructorFeedback" TEXT,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_operatorId_key" ON "User"("operatorId");

-- CreateIndex
CREATE UNIQUE INDEX "Progress_userId_key" ON "Progress"("userId");

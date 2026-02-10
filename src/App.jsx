import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Trophy,
  Zap,
  Monitor,
  Lightbulb,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Component Imports
import Terminal from './components/Terminal';
import ModuleContent from './components/ModuleContent';
import Quiz from './components/Quiz';
import Login from './components/Login';
import AdminReview from './components/AdminReview';
import TerminalVelocity from './components/minigames/TerminalVelocity';
import IOStreamDefender from './components/minigames/IOStreamDefender';
import DesktopDefrag from './components/minigames/DesktopDefrag';

// Data Imports
import { modules } from './data/modules';

import XPNotification from './components/XPNotification';
import { calculateXP, getLevel, getRank } from './utils/gamification';

function App() {
  const scrollContainerRef = useRef(null);

  // State for User ID
  const [userId, setUserId] = useState(() => localStorage.getItem('omega_user_id') || '');

  // Derived State Helpers
  const getModuleById = (id) => modules.find(m => m.id === id) || modules[0];
  const getNextModule = (id) => {
    const idx = modules.findIndex(m => m.id === id);
    return (idx !== -1 && idx < modules.length - 1) ? modules[idx + 1] : null;
  };

  const [progress, setProgress] = useState({
    activeModuleId: modules[0]?.id || 0,
    initializedModuleIds: [],
    completedModuleIds: [],
    unlockedModuleIds: [modules[0]?.id || 0],
    xp: 0,
    // Advanced Grading Data
    commandHistory: [], // { command: string, timestamp: number, moduleId: number }
    quizDetails: {},    // { [moduleId]: { attempts: [], scores: [], lastTaken: number } }
    competencies: {
      VCS: 0,
      SYS: 0,
      DEV: 0,
      SEC: 0
    },
    roomProgress: {}, // { [moduleId]: [completedTaskIds] }
    lastLoginDate: null,
    streakCount: 0,
    // Interactive Sandbox FS
    fileSystem: {
      'root': {
        type: 'dir',
        children: {
          'Documents': { type: 'dir', children: {} },
          'Downloads': { type: 'dir', children: {} },
          'omega_project': {
            type: 'dir',
            children: {
              'README.md': { type: 'file', content: '# Welcome to Omega Project\nCapture the flag and master the machine.' },
              'main.js': { type: 'file', content: 'console.log("Omega Core Online");' }
            }
          },
          'sys': {
            type: 'dir',
            children: {
              'logs': {
                type: 'dir', children: {
                  'error.log': { type: 'file', content: 'Error: SEGFAULT at 0x000000 (FLAG_2: M3M0RY_L3AK_D3T3CT3D)' }
                }
              },
              'config': { type: 'file', content: 'FLAG_3: R3ACT_R3C0NC1L1AT10N_MAST3R' }
            }
          },
          'local': {
            type: 'dir',
            children: {
              '.hidden_credentials': { type: 'file', content: 'FLAG_1: G1T_COMM1T_H4SH_S3CUR3' },
              'operator_id.txt': { type: 'file', content: 'operator' }
            }
          },
          'secret.txt': { type: 'file', content: 'FLAG_0: TH3_JOURN3Y_B3G1N5' },
          'sys_manifest.txt': { type: 'file', content: 'Core-Z Quantum Processor' }
        }
      }
    }
  });

  const [activeModuleId, setActiveModuleId] = useState(progress.activeModuleId);
  // completedLabs is now derived from progress.roomProgress
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showRankUp, setShowRankUp] = useState(false);
  const prevRankRef = useRef('NOVICE');
  const [isInstructor, setIsInstructor] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);

  // Gamification State
  const [xpNotification, setXpNotification] = useState({ show: false, amount: 0 });

  const awardXP = (action, metadata = {}) => {
    const amount = calculateXP(action, metadata);
    if (amount > 0) {
      setProgress(prev => {
        const newXP = (prev.xp || 0) + amount;
        return { ...prev, xp: newXP };
      });
      setXpNotification({ show: true, amount });
    }
  };

  // Persist Progress
  useEffect(() => {
    if (userId) {
      const saved = localStorage.getItem(`omega_progress_${userId}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Merge saved progress with default FS structure in case we changed it
          setProgress(prev => ({
            ...prev,
            ...parsed,
            fileSystem: parsed.fileSystem || prev.fileSystem // Keep saved FS if exists
          }));
          setActiveModuleId(parsed.activeModuleId || modules[0].id);
        } catch (e) {
          console.error("Save Load Error", e);
        }
      }
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      localStorage.setItem(`omega_progress_${userId}`, JSON.stringify(progress));
    }
  }, [progress, userId]); const [studentRoster, setStudentRoster] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  // Load progress when userId is set
  useEffect(() => {
    if (!userId) return;

    localStorage.setItem('omega_user_id', userId);
    setIsLoading(true);

    fetch(`/api/progress/${userId}`)
      .then(res => res.json())
      .then(data => {
        if (data) {
          setProgress(data);
          setActiveModuleId(data.activeModuleId);

          // Streak Logic
          const today = new Date().toISOString().split('T')[0];
          const lastDate = data.lastLoginDate;

          if (lastDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            setProgress(prev => ({
              ...prev,
              lastLoginDate: today,
              streakCount: (lastDate === yesterdayStr) ? (prev.streakCount + 1) : 1
            }));
          }
        }
        setIsLoading(false);
        setIsDataLoaded(true);
      })
      .catch(err => {
        console.error('Error fetching progress:', err);
        setIsLoading(false);
        setIsDataLoaded(true); // Allow saving even if load failed (start fresh or offline)
      });
  }, [userId]);

  // Sync with Backend
  useEffect(() => {
    if (!userId || isInstructor || !isDataLoaded) return;

    const dataToSave = {
      ...progress,
      activeModuleId
    };

    fetch(`/api/progress/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataToSave)
    }).catch(err => console.error('Error saving progress:', err));
  }, [progress, activeModuleId, userId, isInstructor]);

  // Handle auto-scroll on module change
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeModuleId]);

  const currentModule = getModuleById(activeModuleId);
  const isInitialized = progress.initializedModuleIds.includes(activeModuleId);
  const isCompleted = progress.completedModuleIds.includes(activeModuleId);
  const isUnlocked = (id) => isInstructor || progress.unlockedModuleIds.includes(id);

  const fetchRoster = async () => {
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      setStudentRoster(data);
    } catch (e) {
      console.error("Failed to fetch roster");
    }
  };

  const loadStudentData = async (studentId) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/progress/${studentId}`);
      const data = await res.json();
      if (data) {
        setProgress(data);
        setActiveModuleId(data.activeModuleId || 0);
        setSelectedStudentId(studentId);
      }
    } catch (e) {
      console.error("Failed to load student data");
    } finally {
      setIsLoading(false);
    }
  };

  const saveInstructorFeedback = async (studentId, feedback) => {
    const updatedProgress = { ...progress, instructorFeedback: feedback };
    try {
      await fetch(`/api/progress/${studentId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProgress)
      });
      setProgress(updatedProgress);
    } catch (e) {
      console.error("Failed to save feedback");
    }
  };

  const handleJumpToModule = (modId) => {
    setActiveModuleId(modId);
    setShowAdmin(false);
  };

  const handleResetProgress = async (studentId) => {
    if (!window.confirm(`SECURITY ALERT: Permanently erase all operational data for Operator ${studentId}?`)) return;

    const defaultProgress = {
      xp: 0,
      completedModuleIds: [0],
      unlockedModuleIds: [0],
      initializedModuleIds: [],
      commandHistory: [],
      quizDetails: {},
      competencies: { VCS: 0, SYS: 0, DEV: 0, SEC: 0 },
      sessionDurations: {},
      fileSystem: {
        'root': {
          type: 'dir',
          children: {
            'Documents': { type: 'dir', children: {} },
            'Downloads': { type: 'dir', children: {} },
            'omega_project': {
              type: 'dir',
              children: {
                'README.md': { type: 'file', content: '# Welcome to Omega Project\nCapture the flag and master the machine.' },
                'main.js': { type: 'file', content: 'console.log("Omega Core Online");' }
              }
            },
            'sys': {
              type: 'dir',
              children: {
                'logs': {
                  type: 'dir', children: {
                    'error.log': { type: 'file', content: 'Error: SEGFAULT at 0x000000 (FLAG_2: M3M0RY_L3AK_D3T3CT3D)' }
                  }
                },
                'config': { type: 'file', content: 'FLAG_3: R3ACT_R3C0NC1L1AT10N_MAST3R' }
              }
            },
            'local': {
              type: 'dir',
              children: {
                '.hidden_credentials': { type: 'file', content: 'FLAG_1: G1T_COMM1T_H4SH_S3CUR3' }
              }
            },
            'secret.txt': { type: 'file', content: 'FLAG_0: TH3_JOURN3Y_B3G1N5' }
          }
        }
      }
    };

    try {
      await fetch(`/api/progress/${studentId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(defaultProgress)
      });
      if (selectedStudentId === studentId) {
        setProgress(defaultProgress);
      }
      fetchRoster();
    } catch (e) {
      console.error("Failed to reset progress");
    }
  };

  const handleLogin = (id) => {
    const upperId = id.toUpperCase();
    if (upperId === 'ADMIN' || upperId === 'ADMIN-MASTER') {
      setIsInstructor(true);
      setUserId('ADMIN-MASTER');
      fetchRoster();
    } else {
      setUserId(id);
      setIsInstructor(false);
    }
  };

  const handleInitModule = () => {
    setSessionStartTime(Date.now());
    if (!progress.initializedModuleIds.includes(activeModuleId)) {
      setProgress(prev => ({
        ...prev,
        initializedModuleIds: [...prev.initializedModuleIds, activeModuleId]
      }));

      setTimeout(() => {
        scrollContainerRef.current?.scrollTo({ top: 400, behavior: 'smooth' });
      }, 500);
    }
  };

  const handleTaskComplete = (task) => {
    const currentLabs = progress.roomProgress?.[activeModuleId] || [];

    if (currentModule.labs?.includes(task) && !currentLabs.includes(task)) {

      // Map task to competency
      const taskCompetencyMap = {
        'ls': 'SYS', 'whoami': 'SYS', 'sysinfo': 'SYS', 'pwd': 'SYS', 'cd': 'SYS',
        'mkdir': 'SYS', 'touch': 'SYS', 'rm': 'SYS', 'cat': 'SYS',
        'python': 'DEV', 'node': 'DEV', 'code': 'DEV', 'curl': 'DEV', 'stat': 'SYS', 'grep': 'SYS',
        'edit': 'DEV', 'audit': 'DEV'
      };

      const domain = taskCompetencyMap[task] || 'SYS';
      setProgress(prev => ({
        ...prev,
        roomProgress: {
          ...prev.roomProgress,
          [activeModuleId]: [...(prev.roomProgress?.[activeModuleId] || []), task]
        },
        competencies: {
          ...prev.competencies,
          [domain]: (prev.competencies[domain] || 0) + 10
        }
      }));
    }
  };

  const handleLogCommand = (cmd) => {
    const newEntry = { command: cmd, timestamp: Date.now(), moduleId: activeModuleId };
    setProgress(prev => ({
      ...prev,
      commandHistory: [...(prev.commandHistory || []), newEntry].slice(-500) // Keep reasonable history
    }));
  };

  const handleFileSystemUpdate = (newFs) => {
    setProgress(prev => ({
      ...prev,
      fileSystem: newFs
    }));
  };

  const handleTaskVerify = (taskId, questionId) => {
    setProgress(prev => {
      const currentRoomTasks = prev.roomProgress?.[activeModuleId] || [];
      if (currentRoomTasks.includes(taskId)) return prev;

      return {
        ...prev,
        xp: prev.xp + 50, // Fallback direct add if awardXP fails async, but awardXP should handle it. 
        // Actually, better to use awardXP but we are inside setState updater.
        // So we should call awardXP outside? No, awardXP sets state.
        // We generally shouldn't mix setProgress calls.

        // Let's just use the direct XP calculation here to be safe and match the existing pattern, 
        // OR refactor to use awardXP.
        // Given existing code adds +50, let's just make sure we trigger notification.
        roomProgress: {
          ...prev.roomProgress,
          [activeModuleId]: [...currentRoomTasks, taskId]
        }
      };
    });
    // Trigger notification side effect
    const amount = calculateXP('TASK_COMPLETE');
    if (amount > 0) setXpNotification({ show: true, amount });

  };

  const handleCompleteModule = (quizResult) => {
    const { score, details } = quizResult;

    // Trigger Notifications for XP
    const xpBonus = calculateXP('QUIZ_PERFECT_BONUS', { perfect: score === 100 });
    const xpQuiz = calculateXP('QUIZ_PER_QUESTION', { count: details.correct });
    const xpModule = !progress.completedModuleIds.includes(activeModuleId) ? calculateXP('MODULE_COMPLETE') : 0;

    const totalXPRun = xpBonus + xpQuiz + xpModule;
    if (totalXPRun > 0) setXpNotification({ show: true, amount: totalXPRun });

    if (!progress.completedModuleIds.includes(activeModuleId)) {
      const nextModule = getNextModule(activeModuleId);
      const duration = sessionStartTime ? Math.floor((Date.now() - sessionStartTime) / 1000) : 0;

      setProgress(prev => {
        const newCompleted = [...prev.completedModuleIds, activeModuleId];
        const newUnlocked = nextModule
          ? Array.from(new Set([...prev.unlockedModuleIds, nextModule.id]))
          : prev.unlockedModuleIds;

        const newQuizDetails = {
          ...prev.quizDetails,
          [activeModuleId]: {
            attempts: [...(prev.quizDetails[activeModuleId]?.attempts || []), details],
            scores: [...(prev.quizDetails[activeModuleId]?.scores || []), score],
            lastTaken: Date.now()
          }
        };

        return {
          ...prev,
          completedModuleIds: newCompleted,
          unlockedModuleIds: newUnlocked,
          xp: prev.xp + totalXPRun,
          quizDetails: newQuizDetails,
          sessionDurations: {
            ...(prev.sessionDurations || {}),
            [activeModuleId]: (prev.sessionDurations?.[activeModuleId] || 0) + duration
          },
          competencies: {
            ...prev.competencies,
            DEV: prev.competencies.DEV + 20,
            SYS: prev.competencies.SYS + 10
          }
        };
      });

      setActiveModuleId(nextModule?.id || activeModuleId);
    }
  };

  const handleNextModule = () => {
    const nextModule = getNextModule(activeModuleId);
    if (nextModule && isUnlocked(nextModule.id)) {
      setActiveModuleId(nextModule.id);
    }
  };

  const labsRequired = currentModule.labs || [];
  const completedLabs = progress.roomProgress?.[activeModuleId] || []; // Derived
  const labsDone = labsRequired.every(l => completedLabs.includes(l));

  const getRank = (xp) => {
    if (xp >= 1000) return 'SYSTEM ARCHITECT';
    if (xp >= 600) return 'ELITE OPERATOR';
    if (xp >= 300) return 'FIELD OPERATOR';
    if (xp >= 100) return 'SPECIALIST';
    return 'NOVICE';
  };
  const rank = getRank(progress.xp);
  const level = Math.floor(progress.xp / 100) + 1;

  useEffect(() => {
    if (rank !== prevRankRef.current && prevRankRef.current !== 'NOVICE') {
      setShowRankUp(true);
      setTimeout(() => setShowRankUp(false), 4000);
    }
    prevRankRef.current = rank;
  }, [rank]);

  if (!userId) {
    return <Login onLogin={handleLogin} />;
  }

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>SYNCHRONIZING OPERATOR DATA...</p>
        <style jsx>{`
          .loading-screen {
            height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: #050608;
            color: #00f2ff;
            gap: 20px;
          }
          .loader {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(0, 242, 255, 0.1);
            border-top: 3px solid #00f2ff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="app-container">
      <AnimatePresence>
        {showRankUp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="rank-up-overlay"
          >
            <div className="glitch-box">
              <span className="label">CREDENTIALS UPGRADED</span>
              <h2>{rank}</h2>
              <p>Level {level} Operator Cleared</p>
              <div className="scan-line"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar glass">
        <div className="logo-area" onClick={() => setShowAdmin(!showAdmin)} style={{ cursor: 'pointer' }}>
          <h1 className="text-gradient">ΩMEGA CODE</h1>
          <div className="version-tag">v2.0.0-PRO-ELITE</div>
        </div>

        <nav className="nav-links">
          {modules.map((m) => (
            <button
              key={m.id}
              className={`nav-item ${activeModuleId === m.id ? 'active' : ''} ${!isUnlocked(m.id) ? 'locked' : ''}`}
              onClick={() => isUnlocked(m.id) && setActiveModuleId(m.id)}
            >
              {m.icon}
              <div className="nav-text">
                <span className="title">{m.title}</span>
                <span className="subtitle">{m.id === -1 ? 'META' : `M${m.id}`}</span>
              </div>
              {progress.completedModuleIds.includes(m.id) && <CheckCircle2 size={14} className="status-icon completed" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer glass">
          <div className="rank-container">
            <span className="rank-label">CURRENT RANK</span>
            <span className="rank-value">{rank}</span>
            {progress.streakCount > 0 && (
              <div className="streak-badge glass">
                <Zap size={10} fill="#ffaa00" color="#ffaa00" />
                <span>{progress.streakCount} DAY STREAK</span>
              </div>
            )}
            <div className="xp-stat">
              <span>{progress.xp} XP</span>
              <div className="xp-bar-outer">
                <div className="xp-bar-inner" style={{ width: `${(progress.xp % 100)}%` }}></div>
              </div>
            </div>
          </div>

          <div className="competencies-area">
            <h4>Competency Mastery</h4>
            {Object.entries(progress.competencies).map(([domain, val]) => (
              <div key={domain} className="comp-item">
                <span className="comp-label">{domain}</span>
                <div className="comp-bar">
                  <div className="comp-fill" style={{ width: `${Math.min(val, 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="content-area">
        <header className="top-bar glass">
          <div className="breadcrumb">
            <span>Systems</span>
            <ChevronRight size={16} />
            <span className="current">{currentModule.title}</span>
          </div>
          <div className="header-actions">
            <div className="level-badge gradient-border">
              <Zap size={14} />
              <span>Rank: {rank} (Lvl {level})</span>
            </div>
          </div>
        </header>

        <section className="main-view">
          {showAdmin ? (
            <AdminReview
              progress={progress}
              modules={modules}
              isInstructor={isInstructor}
              roster={studentRoster}
              onSelectStudent={loadStudentData}
              selectedStudentId={selectedStudentId}
              onSaveFeedback={saveInstructorFeedback}
              onJumpToModule={handleJumpToModule}
              onResetProgress={handleResetProgress}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={activeModuleId}
              className="module-container glass"
            >
              <div className="card-scroll" ref={scrollContainerRef}>
                {/* MODULE HEADER */}
                <div className="module-header">
                  <div className="title-section">
                    <span className="module-id">OPERATIONAL UNIT {activeModuleId}</span>
                    <h2>{currentModule.title}</h2>
                    <p className="subtitle">{currentModule.desc}</p>

                    {currentModule.outcomes && (
                      <div className="outcomes-list">
                        {currentModule.outcomes.map((o, idx) => (
                          <span key={idx} className="outcome-tag">✓ {o}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="progress-badge">
                    <div className="circular-progress">
                      <svg viewBox="0 0 36 36">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="circle" strokeDasharray={`${isCompleted ? 100 : (isInitialized ? 50 : 0)}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <span className="percent">{isCompleted ? '100%' : (isInitialized ? '50%' : '0%')}</span>
                    </div>
                  </div>
                </div>

                {/* MODULE BODY */}
                <div className="module-content-body">
                  {isInitialized ? (
                    <>
                      {/* Educational Content */}
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                        <ModuleContent
                          content={currentModule.content || '# Under Construction'}
                          fullContent={currentModule.fullContent}
                          tasks={currentModule.tasks}
                          completedTasks={progress.roomProgress?.[activeModuleId] || []}
                          onTaskVerify={handleTaskVerify}
                        />
                      </motion.div>

                      {/* Training Simulation Area */}
                      {currentModule.minigame && (
                        <div className="simulation-section" style={{ margin: '40px 0' }}>
                          <div className="labs-separator">
                            <div className="line"></div>
                            <div className="label">TRAINING SIMULATION</div>
                            <div className="line"></div>
                          </div>

                          {currentModule.minigame === 'terminal-velocity' && (
                            <TerminalVelocity
                              onComplete={() => awardXP('MODULE_COMPLETE')} // Bonus logic?
                              onXP={(amount) => awardXP('TASK_COMPLETE', { count: amount })}
                            />
                          )}
                          {currentModule.minigame === 'io-defender' && (
                            <IOStreamDefender
                              mode={currentModule.minigameMode || 'default'}
                              onComplete={() => awardXP('MODULE_COMPLETE')}
                              onXP={(amount) => awardXP('TASK_COMPLETE', { count: amount })}
                            />
                          )}
                          {currentModule.minigame === 'desktop-defrag' && (
                            <DesktopDefrag
                              onComplete={() => awardXP('MODULE_COMPLETE')}
                              onXP={(amount) => awardXP('TASK_COMPLETE', { count: amount })}
                            />
                          )}
                        </div>
                      )}

                      {/* Lab Section */}
                      <div className="labs-separator">
                        <div className="line"></div>
                        <div className="label">SECURE LAB ENVIRONMENT</div>
                        <div className="line"></div>
                      </div>

                      {labsRequired.length > 0 && (
                        <div className="lab-instructions glass">
                          <div className="lab-header">
                            <Target size={18} className="icon-purple" />
                            <h4>Mission Objectives</h4>
                          </div>
                          <ul className="lab-list">
                            {labsRequired.map((task, idx) => {
                              const taskLabels = {
                                'ls': 'Inspect directory contents',
                                'whoami': 'Verify system identity',
                                'sysinfo': 'Audit virtual hardware specs',
                                'mkdir': 'Create a project directory',
                                'cd': 'Navigate to your workspace',
                                'touch': 'Create a new source file',
                                'python': 'Initialize Python logic simulation',
                                'node': 'Activate Node.js runtime environment',
                                'pwd': 'Print current working directory',
                                'cat': 'Read encrypted file contents (cat)',
                                'code': 'Establish neural link (code)',
                                'curr': 'Finalize HTTP handshake (curl)',
                                'rm': 'Remove build debris (rm)',
                                'curl': 'Execute HTTP request (curl)'
                              };
                              const label = taskLabels[task] || `Execute ${task} command`;
                              const isDone = completedLabs.includes(task);

                              return (
                                <li key={idx} className={isDone ? 'done' : ''}>
                                  <div className="check-box">{isDone ? <CheckCircle2 size={12} /> : null}</div>
                                  <span>{label}: <code>{task}</code></span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {labsRequired.length > 0 && (
                        <div className="terminal-wrapper" style={{ marginTop: '20px' }}>
                          <Terminal
                            onComplete={() => { }}
                            onTaskComplete={handleTaskComplete}
                            onCommandLog={handleLogCommand}
                            fileSystem={progress.fileSystem || {}}
                            onUpdateFileSystem={handleFileSystemUpdate}
                          />
                        </div>
                      )}

                      {/* Quiz Section - UNLOCKS AFTER LABS */}
                      {labsDone && currentModule.quiz && !isCompleted && (
                        <div className="quiz-section-wrapper">
                          <div className="labs-separator">
                            <div className="line"></div>
                            <div className="label">FINAL KNOWLEDGE VERIFICATION</div>
                            <div className="line"></div>
                          </div>
                          <div className="quiz-intro glass">
                            <Lightbulb size={24} className="icon-cyan" />
                            <p>All mission objectives verified. Complete the theory examination to lock in your mastery.</p>
                          </div>
                          <Quiz
                            questions={currentModule.quiz}
                            onComplete={handleCompleteModule}
                          />
                        </div>
                      )}

                      {/* Completion State */}
                      {isCompleted && (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="action-card success glass">
                          <CheckCircle2 size={60} className="icon-success" />
                          <h3>Unit Mastered</h3>
                          <p>Credentials updated. High-level architecture unlocked. Proceed to the next objective.</p>
                          <button className="primary-btn glow-btn" onClick={handleNextModule}>
                            Next Operational Unit <ChevronRight size={20} />
                          </button>
                        </motion.div>
                      )}
                    </>
                  ) : (
                    /* Initial Handshake State */
                    <div className="init-experience">
                      <div className="init-card glass">
                        <Monitor size={58} className="icon-cyan" />
                        <h3>{activeModuleId < 8 ? "Mission Ready" : "Handshake Required"}</h3>

                        {activeModuleId < 8 ? (
                          <>
                            <p style={{ marginBottom: '24px', opacity: 0.8 }}>Your mission briefing packages are decrypted and ready for review.</p>
                            <button className="primary-btn glow-btn" onClick={handleInitModule} style={{ width: '100%', justifyContent: 'center', padding: '16px' }}>
                              <Zap size={20} /> INITIALIZE UPLINK
                            </button>
                          </>
                        ) : (
                          <>
                            <p>Accessing elite operational manuals requires a secure identity handshake. Authenticate via the console.</p>

                            <div className="onboarding-hint">
                              <span className="label">HANDSHAKE STRING:</span>
                              <code>&gt; init-module{activeModuleId}</code>
                            </div>
                          </>
                        )}
                      </div>

                      {activeModuleId >= 8 && (
                        <Terminal
                          onComplete={handleInitModule}
                          onCommandLog={handleLogCommand}
                          fileSystem={progress.fileSystem || {}}
                          onUpdateFileSystem={handleFileSystemUpdate}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </section>
      </main>

      <style jsx>{`
        .app-container {
          display: flex;
          height: 100vh;
          padding: 24px;
          gap: 24px;
          background: #050608;
          color: #e0e0e0;
        }

        /* Sidebar Styling */
        .sidebar {
          width: 320px;
          display: flex;
          flex-direction: column;
          padding: 24px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(10, 11, 14, 0.6);
        }

        .logo-area {
          margin-bottom: 40px;
          padding-left: 8px;
        }

        .logo-area h1 {
          font-size: 26px;
          font-weight: 900;
          letter-spacing: 3px;
          background: linear-gradient(135deg, #00f2ff, #bc13fe);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .version-tag {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.3);
          font-family: var(--font-mono);
          margin-top: 4px;
        }

        .nav-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
          overflow-y: auto;
          margin-right: -4px;
          padding-right: 4px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 20px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          color: #888;
          cursor: pointer;
          transition: all 0.25s;
          text-align: left;
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(0, 242, 255, 0.1), transparent);
          border-left: 3px solid #00f2ff;
          color: #fff;
        }

        .nav-item.locked {
          opacity: 0.3;
          cursor: not-allowed;
          filter: grayscale(1);
        }

        .nav-text {
            display: flex;
            flex-direction: column;
        }

        .nav-text .title {
            font-size: 14px;
            font-weight: 700;
        }

        .nav-text .subtitle {
            font-size: 10px;
            text-transform: uppercase;
            opacity: 0.5;
            letter-spacing: 1px;
        }

        .status-icon.completed {
          margin-left: auto;
          color: #00ff88;
        }

        .sidebar-footer {
          margin-top: 24px;
          padding: 20px;
          border-radius: 16px;
          background: rgba(0, 0, 0, 0.2);
        }

        .stat-item {
          display: flex;
          gap: 16px;
        }

        .stat-label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }

        .xp-bar-mini {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
          overflow: hidden;
        }

        .xp-fill-mini {
          height: 100%;
          background: #00f2ff;
          box-shadow: 0 0 15px rgba(0, 242, 255, 0.5);
        }

        /* Content Area */
        .content-area {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          min-width: 0;
        }

        .top-bar {
          height: 80px;
          padding: 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-radius: 20px;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 16px;
          color: #555;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 12px;
          letter-spacing: 1px;
        }

        .breadcrumb .current {
          color: #fff;
        }

        .level-badge {
          padding: 10px 20px;
          background: rgba(188, 19, 254, 0.1);
          border: 1px solid rgba(188, 19, 254, 0.2);
          border-radius: 30px;
          color: #bc13fe;
          font-weight: 900;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
        }

        .main-view {
          flex: 1;
          overflow: hidden;
        }

        .module-container {
          height: 100%;
          border-radius: 30px;
          overflow: hidden;
        }

        .card-scroll {
          padding: 50px 80px;
          height: 100%;
          overflow-y: auto;
        }

        .module-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 60px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 40px;
        }

        .module-id {
          font-size: 11px;
          font-weight: 900;
          color: #00f2ff;
          letter-spacing: 4px;
          margin-bottom: 12px;
          display: block;
        }

        .module-header h2 {
          font-size: 52px;
          font-weight: 900;
          margin-bottom: 12px;
          letter-spacing: -1px;
        }

        .subtitle {
          font-size: 20px;
          color: #777;
        }

        /* Labs Interface */
        .lab-instructions {
          margin: 30px 0;
          padding: 30px;
          border-radius: 20px;
          background: rgba(188, 19, 254, 0.02);
          border: 1px solid rgba(188, 19, 254, 0.1);
        }

        .lab-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 24px;
        }

        .lab-header h4 {
            text-transform: uppercase;
            letter-spacing: 2px;
            font-size: 16px;
        }

        .lab-list {
          list-style: none;
          padding: 0;
          display: grid;
          gap: 16px;
        }

        .lab-list li {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 20px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 12px;
          font-family: var(--font-mono);
          color: #666;
          transition: 0.3s;
        }

        .lab-list li.done {
          background: rgba(0, 255, 136, 0.05);
          color: #00ff88;
        }

        .check-box {
          width: 24px;
          height: 24px;
          border: 1px solid #333;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lab-list li.done .check-box {
            border-color: #00ff88;
        }

        .labs-separator {
          display: flex;
          align-items: center;
          gap: 24px;
          margin: 80px 0 40px;
        }

        .labs-separator .line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
        }

        .labs-separator .label {
          font-size: 11px;
          font-weight: 900;
          color: #bc13fe;
          letter-spacing: 4px;
        }

        .quiz-intro {
          padding: 30px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 20px;
          border-radius: 20px;
          background: rgba(0, 242, 255, 0.02);
          border: 1px solid rgba(0, 242, 255, 0.05);
        }

        /* Progress Circle */
        .circular-progress {
          position: relative;
          width: 90px;
          height: 90px;
        }

        .circle-bg { fill: none; stroke: rgba(255, 255, 255, 0.03); stroke-width: 4; }
        .circle { fill: none; stroke: #00f2ff; stroke-width: 3; stroke-linecap: round; transition: 0.6s; }
        .percent { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 900; }

        .action-card {
            margin-top: 60px;
            padding: 80px;
            text-align: center;
            border-radius: 30px;
        }

        .action-card.success {
            background: radial-gradient(circle at center, rgba(0, 255, 136, 0.05), transparent);
            border: 1px solid rgba(0, 255, 136, 0.2);
        }

        .action-card h3 { font-size: 32px; font-weight: 900; margin-top: 24px; }
        .action-card p { color: #888; margin-bottom: 40px; font-size: 18px; }

        .primary-btn {
          padding: 20px 50px;
          background: #00f2ff;
          color: #000;
          border: none;
          border-radius: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 auto;
        }

        .glow-btn { box-shadow: 0 0 30px rgba(0, 242, 255, 0.3); }

        /* Handshake UI */
        .init-card { padding: 80px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 30px; }
        .onboarding-hint { padding: 30px 60px; background: #000; border-radius: 20px; border: 1px solid #111; }
        .onboarding-hint .label { font-size: 12px; font-weight: 900; color: #555; }
        .onboarding-hint code { 
          font-size: 28px; 
          color: #00f2ff; 
          font-weight: 900; 
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { text-shadow: 0 0 10px rgba(0, 242, 255, 0.5); }
          50% { text-shadow: 0 0 25px rgba(0, 242, 255, 0.8), 0 0 40px rgba(0, 242, 255, 0.4); }
          100% { text-shadow: 0 0 10px rgba(0, 242, 255, 0.5); }
        }

        .icon-cyan { color: #00f2ff; }
        .icon-purple { color: #bc13fe; }

        /* Advanced Grading & Academic UI */
        .competencies-area {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .competencies-area h4 {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #888;
            margin-bottom: 15px;
        }

        .comp-item {
            margin-bottom: 12px;
        }

        .comp-label {
            font-size: 10px;
            font-family: var(--font-mono);
            color: #555;
            margin-bottom: 4px;
            display: block;
        }

        .comp-bar {
            height: 4px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 2px;
            overflow: hidden;
        }

        .comp-fill {
            height: 100%;
            background: linear-gradient(90deg, #bc13fe, #00f2ff);
            box-shadow: 0 0 10px rgba(0, 242, 255, 0.2);
            transition: width 0.5s ease;
        }

        .rank-container {
            padding: 20px;
            background: rgba(0, 242, 255, 0.03);
            border-radius: 12px;
            border: 1px solid rgba(0, 242, 255, 0.1);
        }

        .streak-badge {
            display: flex;
            align-items: center;
            gap: 6px;
            margin: 8px 0;
            padding: 4px 10px;
            border-radius: 4px;
            background: rgba(255, 170, 0, 0.1);
            border: 1px solid rgba(255, 170, 0, 0.2);
            color: #ffaa00;
            font-size: 9px;
            font-weight: bold;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .rank-label {
            font-size: 9px;
            font-weight: 900;
            color: #555;
            letter-spacing: 2px;
            display: block;
            margin-bottom: 4px;
        }

        .rank-value {
            font-size: 18px;
            font-weight: 900;
            color: #00f2ff;
            display: block;
            margin-bottom: 12px;
            letter-spacing: 1px;
            text-shadow: 0 0 10px rgba(0, 242, 255, 0.3);
        }

        .xp-stat {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .xp-stat span {
            font-size: 11px;
            font-family: var(--font-mono);
            color: #888;
        }

        .xp-bar-outer {
            height: 4px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 2px;
            overflow: hidden;
        }

        .xp-bar-inner {
            height: 100%;
            background: #00f2ff;
            box-shadow: 0 0 5px #00f2ff;
            transition: width 0.3s ease;
        }

        .rank-up-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            pointer-events: none;
        }

        .glitch-box {
            text-align: center;
            padding: 60px;
            border: 2px solid #00f2ff;
            background: #000;
            position: relative;
            box-shadow: 0 0 50px rgba(0, 242, 255, 0.2);
        }

        .glitch-box .label {
            font-size: 14px;
            letter-spacing: 5px;
            color: #888;
            display: block;
            margin-bottom: 20px;
        }

        .glitch-box h2 {
            font-size: 72px;
            font-weight: 950;
            color: #fff;
            margin: 0;
            text-transform: uppercase;
            text-shadow: 2px 2px #ff00ff, -2px -2px #00ffff;
        }

        .glitch-box p {
            font-size: 24px;
            color: #00f2ff;
            margin-top: 20px;
            font-family: var(--font-mono);
        }

        .scan-line {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: rgba(0, 242, 255, 0.5);
            animation: scanner 2s linear infinite;
        }

        @keyframes scanner {
            0% { top: 0; }
            100% { top: 100%; }
        }

        .outcomes-list {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 20px;
        }

        .outcome-tag {
            font-size: 10px;
            font-weight: 800;
            padding: 6px 12px;
            background: rgba(0, 242, 255, 0.05);
            border: 1px solid rgba(0, 242, 255, 0.1);
            color: #00f2ff;
            border-radius: 4px;
            letter-spacing: 1px;
            text-transform: uppercase;
        }
      `}</style>
      {/* XP Notification Overlay */}
      <XPNotification
        xp={xpNotification.amount}
        show={xpNotification.show}
        onComplete={() => setXpNotification(prev => ({ ...prev, show: false }))}
      />
    </div>
  );
}

export default App;

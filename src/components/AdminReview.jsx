import React, { useState, useEffect } from 'react';
import {
    ClipboardList,
    History,
    Award,
    CheckCircle2,
    XCircle,
    Clock,
    Users,
    MessageSquare,
    Save,
    TrendingUp,
    BookOpen,
    Settings,
    RefreshCw,
    Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminReview = ({
    progress,
    modules,
    isInstructor,
    roster,
    onSelectStudent,
    selectedStudentId,
    onSaveFeedback,
    onJumpToModule,
    onResetProgress
}) => {
    const [activeTab, setActiveTab] = useState('audit'); // 'audit', 'analytics', 'curriculum'
    const [feedback, setFeedback] = useState(progress.instructorFeedback || '');
    const [classAnalytics, setClassAnalytics] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        setFeedback(progress.instructorFeedback || '');
    }, [progress.instructorFeedback]);

    useEffect(() => {
        if (isInstructor && activeTab === 'analytics') {
            fetch('/api/analytics')
                .then(res => res.json())
                .then(data => setClassAnalytics(data));
        }
    }, [activeTab, isInstructor]);

    const formatTime = (ts) => new Date(ts).toLocaleTimeString();
    const formatDuration = (sec) => {
        if (!sec) return '0s';
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = sec % 60;
        if (h > 0) return `${h}h ${m}m`;
        return m > 0 ? `${m}m ${s}s` : `${s}s`;
    };

    const handleRefreshCurriculum = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    return (
        <div className="admin-review-container glass">
            <div className="admin-header">
                <div className="header-main-info">
                    <ClipboardList size={28} className="icon-cyan" />
                    <div className="header-text">
                        <h3>Academic Performance Audit</h3>
                        <p>{isInstructor ? 'Professional Instructor Suite' : 'Operational Telemetry View'}</p>
                    </div>
                </div>

                {isInstructor && (
                    <div className="instructor-nav">
                        <button
                            className={`nav-btn ${activeTab === 'audit' ? 'active' : ''}`}
                            onClick={() => setActiveTab('audit')}
                        >
                            <Users size={16} /> Operator Audit
                        </button>
                        <button
                            className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
                            onClick={() => setActiveTab('analytics')}
                        >
                            <TrendingUp size={16} /> Class Insights
                        </button>
                        <button
                            className={`nav-btn ${activeTab === 'curriculum' ? 'active' : ''}`}
                            onClick={() => setActiveTab('curriculum')}
                        >
                            <BookOpen size={16} /> Curriculum
                        </button>

                        <div className="student-selector">
                            <select
                                value={selectedStudentId || ''}
                                onChange={(e) => onSelectStudent(e.target.value)}
                            >
                                <option value="" disabled>Select Operator...</option>
                                {roster.map(id => <option key={id} value={id}>{id}</option>)}
                            </select>
                        </div>
                        {selectedStudentId && (
                            <button className="reset-btn" onClick={() => onResetProgress(selectedStudentId)} title="Reset Student Progress">
                                <RefreshCw size={14} />
                            </button>
                        )}
                    </div>
                )}
            </div>

            <div className="tab-content">
                <AnimatePresence mode="wait">
                    {activeTab === 'audit' && (
                        <motion.div
                            key="audit"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="admin-grid"
                        >
                            {/* LEFT COLUMN: COMPETENCIES & FEEDBACK */}
                            <div className="admin-col">
                                <div className="admin-section glass">
                                    <div className="section-title">
                                        <Award size={18} />
                                        <h4>Competency Domains</h4>
                                    </div>
                                    <div className="domain-list">
                                        {Object.entries(progress.competencies || {}).map(([domain, value]) => (
                                            <div key={domain} className="domain-row">
                                                <span className="domain-name">{domain}</span>
                                                <div className="admin-progress-bg">
                                                    <div className="admin-progress-fill" style={{ width: `${Math.min(value, 100)}%` }}></div>
                                                </div>
                                                <span className="domain-val">{value}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {isInstructor && (
                                    <div className="admin-section glass feedback-section">
                                        <div className="section-title">
                                            <MessageSquare size={18} />
                                            <h4>Instructor Feedback</h4>
                                        </div>
                                        <textarea
                                            placeholder="Enter pedagogical notes for this operator..."
                                            value={feedback}
                                            onChange={(e) => setFeedback(e.target.value)}
                                        />
                                        <button className="save-btn" onClick={() => onSaveFeedback(selectedStudentId, feedback)}>
                                            <Save size={16} /> Update Record
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* RIGHT COLUMN: TELEMETRY */}
                            <div className="admin-col">
                                <div className="admin-section glass">
                                    <div className="section-title">
                                        <History size={18} />
                                        <h4>Interaction Telemetry</h4>
                                    </div>
                                    <div className="log-list">
                                        {(progress.commandHistory || []).slice(-50).reverse().map((log, idx) => (
                                            <div key={idx} className="log-row">
                                                <span className="log-time">{formatTime(log.timestamp)}</span>
                                                <code className="log-cmd">&gt; {log.command}</code>
                                                <span className="log-mod">M{log.moduleId}</span>
                                            </div>
                                        ))}
                                        {(!progress.commandHistory || progress.commandHistory.length === 0) && (
                                            <p className="empty-msg">No interaction data recorded.</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* FULL WIDTH: QUIZ AUDIT */}
                            <div className="admin-section glass full-width">
                                <div className="section-title">
                                    <CheckCircle2 size={18} />
                                    <h4>Knowledge Verification Audit</h4>
                                </div>
                                <div className="quiz-audit-list">
                                    {Object.entries(progress.quizDetails || {}).map(([modId, data]) => {
                                        const module = modules.find(m => m.id === parseInt(modId));
                                        const duration = progress.sessionDurations?.[modId] || 0;
                                        return (
                                            <div key={modId} className="quiz-audit-item">
                                                <div className="audit-mod-header">
                                                    <h5>Unit {modId}: {module?.title}</h5>
                                                    <div className="audit-meta">
                                                        <span className="duration"><Clock size={12} /> Time on Task: {formatDuration(duration)}</span>
                                                        <span className="attempts">Attempts: {data.attempts.length}</span>
                                                    </div>
                                                </div>
                                                <div className="attempt-details">
                                                    {data.attempts.map((attempt, aIdx) => (
                                                        <div key={aIdx} className="attempt-row">
                                                            <div className="attempt-meta">
                                                                <span className="total-score">Score: {data.scores?.[aIdx]} / {attempt.length}</span>
                                                            </div>
                                                            <div className="question-results">
                                                                {attempt.map((q, qIdx) => (
                                                                    <div key={qIdx} className={`q-result ${q.isCorrect ? 'pass' : 'fail'}`} title={q.question}>
                                                                        {q.isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                                                                        <span>Q{qIdx + 1}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'analytics' && classAnalytics && (
                        <motion.div
                            key="analytics"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="class-analytics"
                        >
                            <div className="analytics-grid">
                                <div className="stat-card glass">
                                    <span className="label">Active Operators</span>
                                    <span className="value">{classAnalytics.totalStudents}</span>
                                </div>
                                <div className="stat-card glass">
                                    <span className="label">Avg. Class Performance</span>
                                    <span className="value">{Math.round(classAnalytics.averages.xp)} XP</span>
                                </div>
                            </div>

                            <div className="analytics-details">
                                <div className="competency-averages glass">
                                    <div className="section-title"><Award size={18} /> <h4>Global Mastery Averages</h4></div>
                                    <div className="domain-list">
                                        {Object.entries(classAnalytics.averages.competencies).map(([domain, value]) => (
                                            <div key={domain} className="domain-row">
                                                <span className="domain-name">{domain}</span>
                                                <div className="admin-progress-bg">
                                                    <div className="admin-progress-fill" style={{ width: `${Math.min(value, 100)}%` }}></div>
                                                </div>
                                                <span className="domain-val">{Math.round(value)}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="module-heat-map glass">
                                    <div className="section-title"><CheckCircle2 size={18} /> <h4>Module Completion Heatmap</h4></div>
                                    <div className="heat-map-list">
                                        {modules.map(m => {
                                            const count = classAnalytics.moduleCompletions[m.id] || 0;
                                            const percent = (count / classAnalytics.totalStudents) * 100;
                                            return (
                                                <div key={m.id} className="heat-box">
                                                    <span className="m-id">M{m.id}</span>
                                                    <div className="heat-bar-bg">
                                                        <div className="heat-bar-fill" style={{ width: `${percent}%` }}></div>
                                                    </div>
                                                    <span className="m-count">{count}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'curriculum' && (
                        <motion.div
                            key="curriculum"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="curriculum-mgmt"
                        >
                            <div className="mgmt-header">
                                <div className="mgmt-title">
                                    <BookOpen className="icon-cyan" size={24} />
                                    <h3>Curriculum Oversight</h3>
                                </div>
                                <div className="mgmt-actions">
                                    <button className="action-btn" onClick={handleRefreshCurriculum} disabled={isRefreshing}>
                                        <RefreshCw size={16} className={isRefreshing ? 'spinning' : ''} />
                                        {isRefreshing ? 'REFRESHING...' : 'SYNC MODULES'}
                                    </button>
                                    <button className="action-btn purple">
                                        <Plus size={16} /> NEW UNIT
                                    </button>
                                </div>
                            </div>

                            <div className="module-audit-grid">
                                {modules.map(m => (
                                    <div key={m.id} className="mod-audit-card glass">
                                        <div className="card-top">
                                            <span className="unit-label">UNIT {m.id}</span>
                                            <Settings size={14} className="config-icon" />
                                        </div>
                                        <h5>{m.title}</h5>
                                        <div className="outcomes-audit">
                                            {m.outcomes?.map((o, idx) => (
                                                <span key={idx} className="outcome-row">✓ {o}</span>
                                            ))}
                                        </div>
                                        <div className="card-footer">
                                            <span>Labs: {m.labs?.length || 0}</span>
                                            <span>Quiz: {m.quiz?.length || 0}q</span>
                                        </div>
                                        <button className="jump-btn" onClick={() => onJumpToModule(m.id)}>
                                            JUMP TO UNIT
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="admin-hint glass">
                                <Settings size={18} />
                                <p>Dynamic curriculum editing is currently linked to the <code>src/data/modules.jsx</code> source file. Use the "SYNC" tool after manually updating the static curriculum definition.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style jsx>{`
        .admin-review-container {
          padding: 30px;
          border-radius: 24px;
          background: rgba(10, 11, 14, 0.4);
          color: #e0e0e0;
          margin-top: 20px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          height: calc(100vh - 120px);
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 20px;
        }

        .header-main-info { display: flex; align-items: center; gap: 20px; }
        .header-text h3 { font-size: 22px; margin: 0; letter-spacing: 1px; }
        .header-text p { font-size: 13px; color: #888; margin: 2px 0 0 0; }

        .instructor-nav { display: flex; gap: 10px; align-items: center; }
        .nav-btn {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
            color: #888;
            padding: 8px 14px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            transition: all 0.2s;
        }
        .nav-btn:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }
        .nav-btn.active { background: rgba(0, 242, 255, 0.1); border-color: #00f2ff; color: #00f2ff; }

        .student-selector select {
            background: rgba(0, 0, 0, 0.3);
            border: 1px solid #bc13fe;
            color: #bc13fe;
            padding: 7px 12px;
            border-radius: 8px;
            outline: none;
            font-family: var(--font-mono);
            font-size: 12px;
        }

        .tab-content { flex: 1; }

        .admin-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .admin-col { display: flex; flex-direction: column; gap: 20px; }
        .admin-section {
          padding: 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .full-width { grid-column: span 2; }
        .section-title { display: flex; align-items: center; gap: 10px; margin-bottom: 15px; color: var(--accent-cyan); }
        .section-title h4 { margin: 0; text-transform: uppercase; font-size: 11px; letter-spacing: 2px; }

        .domain-row { display: flex; align-items: center; gap: 15px; margin-bottom: 10px; }
        .domain-name { width: 35px; font-family: var(--font-mono); font-size: 11px; font-weight: 800; }
        .admin-progress-bg { flex: 1; height: 5px; background: rgba(255, 255, 255, 0.05); border-radius: 2px; }
        .admin-progress-fill { height: 100%; background: var(--accent-cyan); border-radius: 2px; }
        .domain-val { width: 35px; font-size: 11px; color: #666; text-align: right; }

        .feedback-section textarea {
            width: 100%;
            height: 80px;
            background: rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 8px;
            color: #fff;
            padding: 12px;
            margin-bottom: 12px;
            font-size: 13px;
            resize: none;
        }
        .save-btn {
            width: 100%;
            padding: 10px;
            background: #bc13fe;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 12px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }

        .log-list { max-height: 200px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
        .log-row { display: flex; align-items: center; gap: 10px; padding: 6px 10px; background: rgba(0, 0, 0, 0.2); border-radius: 4px; font-size: 10.5px; }
        .log-time { color: #555; }
        .log-cmd { color: #00f2ff; flex: 1; }
        .log-mod { color: #bc13fe; font-weight: 800; }

        .quiz-audit-item { margin-bottom: 20px; padding-bottom: 15px; border-bottom: 1px solid rgba(255, 255, 255, 0.03); }
        .audit-mod-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
        .audit-mod-header h5 { margin: 0; font-size: 15px; color: #fff; font-weight: 600; }
        .audit-meta { display: flex; gap: 15px; }
        .duration { color: var(--accent-cyan); font-size: 11px; display: flex; align-items: center; gap: 5px; }
        .attempts { color: #666; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; }

        .attempt-row { background: rgba(255, 255, 255, 0.01); padding: 12px; border-radius: 10px; margin-bottom: 8px; }
        .total-score { color: #00f2ff; font-weight: 800; font-size: 12px; display: block; margin-bottom: 10px; }
        .question-results { display: flex; flex-wrap: wrap; gap: 12px; }
        .q-result { display: flex; align-items: center; gap: 6px; font-size: 10px; font-weight: 700; }
        .q-result.pass { color: #00ff88; }
        .q-result.fail { color: #ff4d4d; }

        /* ANALYTICS */
        .analytics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        .stat-card { padding: 25px; text-align: center; }
        .stat-card .label { color: #666; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; }
        .stat-card .value { font-size: 32px; font-weight: 900; color: #00f2ff; display: block; margin-top: 5px; }
        .analytics-details { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .module-heat-map { padding: 20px; }
        .heat-map-list { display: flex; flex-direction: column; gap: 10px; }
        .heat-box { display: flex; align-items: center; gap: 12px; }
        .m-id { width: 30px; font-size: 10px; font-weight: 800; color: #bc13fe; }
        .heat-bar-bg { flex: 1; height: 10px; background: rgba(255, 255, 255, 0.03); border-radius: 5px; overflow: hidden; }
        .heat-bar-fill { height: 100%; background: linear-gradient(90deg, #bc13fe, #00f2ff); box-shadow: 0 0 10px rgba(0, 242, 255, 0.2); }
        .m-count { width: 30px; font-size: 11px; color: #fff; font-weight: 700; text-align: right; }

        /* CURRICULUM */
        .mgmt-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; }
        .mgmt-title { display: flex; align-items: center; gap: 15px; }
        .mgmt-title h3 { margin: 0; font-size: 20px; }
        .mgmt-actions { display: flex; gap: 12px; }
        .action-btn { 
            background: rgba(255, 255, 255, 0.05); 
            border: 1px solid rgba(255, 255, 255, 0.1); 
            color: #ddd; 
            padding: 10px 18px; 
            border-radius: 10px; 
            font-size: 12px; 
            font-weight: 700; 
            cursor: pointer; 
            display: flex; 
            align-items: center; 
            gap: 10px;
        }
        .action-btn:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }
        .action-btn.purple { background: #bc13fe; color: #fff; border: none; }
        .spinning { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .module-audit-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
        .mod-audit-card { padding: 20px; border-radius: 16px; border-color: rgba(188, 19, 254, 0.1); }
        .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
        .unit-label { font-size: 10px; font-weight: 900; color: #bc13fe; background: rgba(188, 19, 254, 0.1); padding: 2px 8px; border-radius: 4px; }
        .config-icon { color: #444; cursor: pointer; }
        .mod-audit-card h5 { margin: 0 0 12px 0; font-size: 15px; color: #fff; }
        .outcomes-audit { display: flex; flex-direction: column; gap: 6px; margin-bottom: 15px; }
        .outcome-row { font-size: 10.5px; color: #777; line-height: 1.4; }
        .card-footer { border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 12px; display: flex; justify-content: space-between; font-size: 10px; color: #555; text-transform: uppercase; font-weight: 700; }

        .admin-hint { margin-top: 30px; padding: 15px 20px; display: flex; align-items: center; gap: 15px; font-size: 12px; color: #888; border-color: rgba(255, 255, 255, 0.05); }
        .admin-hint code { color: var(--accent-cyan); background: rgba(0, 242, 255, 0.05); padding: 2px 6px; border-radius: 4px; }

        .reset-btn {
            background: rgba(255, 77, 77, 0.1);
            border: 1px solid rgba(255, 77, 77, 0.3);
            color: #ff4d4d;
            padding: 7px;
            border-radius: 8px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .reset-btn:hover { background: rgba(255, 77, 77, 0.2); }

        .jump-btn {
            width: 100%;
            margin-top: 15px;
            padding: 8px;
            background: rgba(0, 242, 255, 0.1);
            border: 1px solid rgba(0, 242, 255, 0.2);
            color: #00f2ff;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            text-transform: uppercase;
           letter-spacing: 1px;
        }
        .jump-btn:hover { background: rgba(0, 242, 255, 0.2); }

        /* SCROLLBAR */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 5px; }
      `}</style>
        </div>
    );
};

export default AdminReview;

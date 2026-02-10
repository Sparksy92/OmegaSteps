import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle, CheckCircle2, BookOpen, Monitor } from 'lucide-react';

const AlertBlock = ({ children }) => {
  let type = 'default';

  // Clean children cleaning logic
  let validChildren = children;

  if (Array.isArray(children) && children[0] && children[0].type === 'p') {
    const originalText = children[0].props.children[0];

    if (typeof originalText === 'string') {
      const match = originalText.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/);

      if (match) {
        const tag = match[1];
        if (tag === 'NOTE' || tag === 'TIP') type = 'note';
        else if (tag === 'IMPORTANT') type = 'important';
        else if (tag === 'WARNING' || tag === 'CAUTION') type = 'warning';

        // Clone the paragraph and children to remove the tag text safely
        const newText = originalText.replace(match[0], '').trim();

        // Create new children array with modified first text node
        const newPChildren = [...children[0].props.children];
        newPChildren[0] = newText;

        const newP = React.cloneElement(children[0], {}, newPChildren);

        validChildren = [...children];
        validChildren[0] = newP;
      }
    }
  }

  return (
    <blockquote className={`alert-box ${type}`}>
      {validChildren}
    </blockquote>
  );
};

const ModuleContent = ({ content, fullContent, tasks = [], completedTasks = [], onTaskVerify }) => {
  const [viewMode, setViewMode] = useState('briefing'); // 'briefing' | 'manual'
  const [expandedTask, setExpandedTask] = useState(tasks[0]?.id);
  const [flagInputs, setFlagInputs] = useState({});
  const [showHint, setShowHint] = useState({});

  // Reset view mode when content changes
  React.useEffect(() => {
    setViewMode('briefing');
  }, [content]);

  const handleFlagSubmit = (taskId, questionId, value, correctAnswer) => {
    if (value.trim().toLowerCase() === correctAnswer.toLowerCase()) {
      onTaskVerify(taskId, questionId);
    }
  };

  const renderers = {
    blockquote: AlertBlock
  };

  // If we have full content, show the toggle
  const showToggle = !!fullContent;
  const activeContent = viewMode === 'manual' && fullContent ? fullContent : content;

  return (
    <div className="room-container">
      {showToggle && (
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'briefing' ? 'active' : ''}`}
            onClick={() => setViewMode('briefing')}
          >
            <Monitor size={16} /> MISSION BRIEFING
          </button>
          <button
            className={`toggle-btn ${viewMode === 'manual' ? 'active' : ''}`}
            onClick={() => setViewMode('manual')}
          >
            <BookOpen size={16} /> OPERATOR MANUAL
          </button>
        </div>
      )}

      <div className={`room-header-desc ${viewMode === 'manual' ? 'manual-mode' : ''}`}>
        <ReactMarkdown components={renderers}>{activeContent}</ReactMarkdown>
      </div>

      <div className="tasks-separator">
        <div className="line"></div>
        <div className="label">ACTIVE OBJECTIVES</div>
        <div className="line"></div>
      </div>

      <div className="tasks-list">
        {tasks.map((task, idx) => (
          <div key={task.id} className={`task-card glass ${completedTasks.includes(task.id) ? 'completed' : ''}`}>
            <div
              className="task-header"
              onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
            >
              <div className="task-status">
                {completedTasks.includes(task.id) ? (
                  <CheckCircle2 color="#00ff88" size={18} />
                ) : (
                  <span className="task-num">Task {idx + 1}</span>
                )}
              </div>
              <h3>{task.title}</h3>
              {expandedTask === task.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>

            <AnimatePresence>
              {expandedTask === task.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="task-body"
                >
                  <div className="task-content">
                    <ReactMarkdown components={renderers}>{task.content}</ReactMarkdown>
                  </div>

                  {task.hint && (
                    <div className="hint-section">
                      <button
                        className="btn-hint"
                        onClick={() => setShowHint(prev => ({ ...prev, [task.id]: !prev[task.id] }))}
                      >
                        <HelpCircle size={14} /> {showHint[task.id] ? 'Hide' : 'Show'} Hint
                      </button>
                      {showHint[task.id] && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hint-text">
                          {task.hint}
                        </motion.p>
                      )}
                    </div>
                  )}

                  {task.questions?.map(q => (
                    <div key={q.id} className="question-box">
                      <p className="q-text">{q.question}</p>
                      <div className="flag-input-group">
                        <input
                          type="text"
                          placeholder="Enter Flag or Answer..."
                          value={flagInputs[`${task.id}_${q.id}`] || ''}
                          onChange={(e) => setFlagInputs(prev => ({ ...prev, [`${task.id}_${q.id}`]: e.target.value }))}
                          disabled={completedTasks.includes(task.id)}
                        />
                        {!completedTasks.includes(task.id) && (
                          <button
                            onClick={() => handleFlagSubmit(task.id, q.id, flagInputs[`${task.id}_${q.id}`] || '', q.answer)}
                          >
                            Verify
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {!task.questions && !completedTasks.includes(task.id) && (
                    <button className="btn-complete-task" onClick={() => onTaskVerify(task.id)}>
                      Mark as Complete
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <style jsx>{`
                .room-container {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                }
                
                .view-toggle {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 0px;
                    background: rgba(0,0,0,0.3);
                    padding: 4px;
                    border-radius: 8px;
                    width: fit-content;
                    border: 1px solid var(--glass-border);
                }
                
                .toggle-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    border-radius: 6px;
                    border: none;
                    background: transparent;
                    color: var(--text-muted);
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                
                .toggle-btn:hover {
                    color: #fff;
                    background: rgba(255,255,255,0.05);
                }
                
                .toggle-btn.active {
                    background: var(--accent-cyan);
                    color: #000;
                    box-shadow: 0 0 10px rgba(0, 242, 255, 0.3);
                }

                .room-header-desc {
                    padding: 24px;
                    border-left: 4px solid var(--accent-cyan);
                    background: rgba(0, 242, 255, 0.05);
                    line-height: 1.8;
                    border-radius: 0 12px 12px 0;
                    min-height: 200px;
                }
                
                /* Manual Mode Styles - More "Document" like */
                .room-header-desc.manual-mode {
                    background: rgba(0, 0, 0, 0.2);
                    border-left: 4px solid #fff;
                    font-family: 'Inter', sans-serif; /* Cleaner font for reading */
                }
                
                .room-header-desc.manual-mode :global(h1), 
                .room-header-desc.manual-mode :global(h2) {
                    color: #fff;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                    padding-bottom: 10px;
                }
                
                /* Typography enhancements */
                .room-header-desc :global(h1) {
                    font-size: 2em;
                    margin-bottom: 24px;
                    color: var(--accent-cyan);
                }
                .room-header-desc :global(h2) {
                    font-size: 1.5em;
                    margin-top: 32px;
                    margin-bottom: 16px;
                    color: #fff;
                }
                .room-header-desc :global(h3) {
                    font-size: 1.25em;
                    margin-top: 24px;
                    margin-bottom: 12px;
                    color: var(--text-muted);
                }
                .room-header-desc :global(p) {
                    margin-bottom: 16px;
                }
                .room-header-desc :global(ul), .room-header-desc :global(ol) {
                    margin-bottom: 24px;
                    padding-left: 24px;
                }
                .room-header-desc :global(li) {
                    margin-bottom: 12px;
                }

                .tasks-separator {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin: 20px 0 10px 0;
                }
                .tasks-separator .line {
                    flex: 1;
                    height: 1px;
                    background: var(--glass-border);
                }
                .tasks-separator .label {
                    color: var(--text-muted);
                    font-size: 11px;
                    letter-spacing: 2px;
                    font-weight: 700;
                }

                .task-card {
                    margin-bottom: 12px;
                    border: 1px solid var(--glass-border);
                    border-radius: 8px;
                    overflow: hidden;
                    transition: all 0.3s ease;
                }
                .task-card.completed {
                    border-color: rgba(0, 255, 136, 0.3);
                    background: rgba(0, 255, 136, 0.02);
                }
                .task-header {
                    padding: 16px 20px;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    cursor: pointer;
                    background: rgba(255, 255, 255, 0.02);
                }
                .task-header h3 {
                    flex: 1;
                    margin: 0;
                    font-size: 16px;
                    font-weight: 600;
                    color: var(--text-main);
                }
                .task-num {
                    font-size: 11px;
                    font-weight: bold;
                    color: var(--text-muted);
                    text-transform: uppercase;
                    background: rgba(255, 255, 255, 0.05);
                    padding: 2px 8px;
                    border-radius: 4px;
                }
                .task-body {
                    padding: 0 20px 20px 54px;
                }
                .task-content {
                    color: var(--text-muted);
                    font-size: 14px;
                    line-height: 1.6;
                }
                .task-content :global(p) {
                    margin-bottom: 16px;
                }
                .hint-section {
                    margin-top: 15px;
                }
                .btn-hint {
                    background: transparent;
                    border: none;
                    color: var(--accent-cyan);
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    cursor: pointer;
                    padding: 0;
                }
                .hint-text {
                    margin-top: 8px;
                    padding: 10px;
                    background: rgba(0, 242, 255, 0.05);
                    border-radius: 4px;
                    font-size: 12px;
                    color: var(--accent-cyan);
                    font-style: italic;
                }
                .question-box {
                    margin-top: 20px;
                    padding-top: 20px;
                    border-top: 1px solid var(--glass-border);
                }
                .q-text {
                    font-size: 14px;
                    font-weight: 600;
                    margin-bottom: 12px;
                }
                .flag-input-group {
                    display: flex;
                    gap: 10px;
                }
                .flag-input-group input {
                    flex: 1;
                    background: rgba(0, 0, 0, 0.3);
                    border: 1px solid var(--glass-border);
                    border-radius: 4px;
                    padding: 8px 12px;
                    color: #fff;
                    font-family: var(--font-mono);
                    font-size: 13px;
                }
                .flag-input-group button {
                    background: var(--accent-cyan);
                    border: none;
                    border-radius: 4px;
                    padding: 0 20px;
                    color: #000;
                    font-weight: bold;
                    font-size: 12px;
                    cursor: pointer;
                }
                .btn-complete-task {
                    margin-top: 20px;
                    width: 100%;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid var(--glass-border);
                    padding: 8px;
                    color: #fff;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 12px;
                    transition: all 0.2s;
                }
                .btn-complete-task:hover {
                    background: var(--accent-cyan);
                    color: #000;
                    font-weight: bold;
                }

                /* Alert Box Styles for main content area too */
                .alert-box {
                    border-left: 4px solid #555;
                    padding: 16px;
                    margin: 24px 0;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 0 8px 8px 0;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                }
                .alert-box.note {
                    border-left-color: #00f2ff; /* Cyan */
                    background: rgba(0, 242, 255, 0.1);
                }
                .alert-box.important {
                    border-left-color: #bc13fe; /* Purple */
                    background: rgba(188, 19, 254, 0.1);
                }
                .alert-box.warning {
                    border-left-color: #ffaa00; /* Orange/Warning */
                    background: rgba(255, 170, 0, 0.1);
                }
                .alert-box.default {
                     border-left-color: #555;
                }
                .alert-box :global(p) {
                    margin: 0;
                    line-height: 1.6;
                }
                .alert-box strong {
                    color: #fff;
                    font-weight: 700;
                }
            `}</style>
    </div>
  );
};

export default ModuleContent;

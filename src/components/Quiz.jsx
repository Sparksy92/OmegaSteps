import React, { useState } from 'react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Quiz = ({ questions, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [details, setDetails] = useState([]); // Array of { questionIndex, selectedIndex, isCorrect, timestamp }

  const handleOptionSelect = (index) => {
    if (showExplanation) return;
    setSelectedOption(index);
    const correct = index === questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    setShowExplanation(true);
    if (correct) setScore(score + 1);

    setDetails(prev => [...prev, {
      question: questions[currentQuestion].question,
      selected: index,
      correct: questions[currentQuestion].correctAnswer,
      isCorrect: correct,
      timestamp: Date.now()
    }]);
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setShowExplanation(false);
    setScore(0);
    setCompleted(false);
    setDetails([]);
  };

  if (completed) {
    const passed = score / questions.length >= 0.7;
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="quiz-results glass"
      >
        <div className="result-header">
          {passed ? <CheckCircle2 size={48} className="icon-success" /> : <RotateCcw size={48} className="icon-error" />}
          <h3>{passed ? 'Verification Successful' : 'Verification Failed'}</h3>
          <p className="score-text">You scored {score} out of {questions.length}</p>
        </div>

        <div className="result-actions">
          {passed ? (
            <button className="primary-btn" onClick={() => onComplete({ score, total: questions.length, details })}>
              Claim Mastery & XP
            </button>
          ) : (
            <button className="secondary-btn" onClick={restartQuiz}>
              Retry Verification
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="quiz-container glass">
      <div className="quiz-progress">
        <div className="progress-text">Question {currentQuestion + 1} of {questions.length}</div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
        </div>
      </div>

      <div className="question-section">
        <h4 className="question-text">{q.question}</h4>
        <div className="options-grid">
          {q.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${selectedOption === index ? (isCorrect ? 'correct' : 'incorrect') : ''} ${showExplanation && index === q.correctAnswer ? 'correct' : ''}`}
              onClick={() => handleOptionSelect(index)}
              disabled={showExplanation}
            >
              <span className="option-label">{String.fromCharCode(65 + index)}</span>
              <span className="option-content">{option}</span>
              {showExplanation && index === q.correctAnswer && <CheckCircle2 size={18} className="status-icon" />}
              {showExplanation && selectedOption === index && !isCorrect && <XCircle size={18} className="status-icon" />}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`explanation-box ${isCorrect ? 'success' : 'error'}`}
          >
            <div className="explanation-header">
              {isCorrect ? 'Correct!' : 'System Error'}
            </div>
            <p>{q.explanation}</p>
            <button className="next-btn" onClick={handleNext}>
              {currentQuestion + 1 < questions.length ? 'Next Question' : 'View Results'} <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .quiz-container {
          padding: 30px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: 40px;
        }

        .quiz-progress {
          margin-bottom: 30px;
        }

        .progress-text {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          margin-bottom: 10px;
        }

        .progress-bar-container {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: var(--accent-cyan);
          box-shadow: 0 0 10px var(--accent-cyan);
          transition: width 0.3s ease;
        }

        .question-text {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 24px;
          line-height: 1.4;
        }

        .options-grid {
          display: grid;
          gap: 12px;
        }

        .option-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          color: var(--text-main);
          font-size: 16px;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
        }

        .option-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.1);
          transform: translateX(4px);
        }

        .option-btn.correct {
          background: rgba(0, 255, 136, 0.1);
          border-color: rgba(0, 255, 136, 0.4);
          color: #00ff88;
        }

        .option-btn.incorrect {
          background: rgba(255, 77, 77, 0.1);
          border-color: rgba(255, 77, 77, 0.4);
          color: #ff4d4d;
        }

        .option-label {
          font-family: var(--font-mono);
          font-weight: 900;
          font-size: 14px;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 6px;
        }

        .option-content {
          flex: 1;
        }

        .status-icon {
          flex-shrink: 0;
        }

        .explanation-box {
          margin-top: 24px;
          padding: 20px;
          border-radius: 12px;
          overflow: hidden;
        }

        .explanation-box.success {
          background: rgba(0, 255, 136, 0.05);
          border: 1px solid rgba(0, 255, 136, 0.1);
        }

        .explanation-box.error {
          background: rgba(255, 77, 77, 0.05);
          border: 1px solid rgba(255, 77, 77, 0.1);
        }

        .explanation-header {
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 8px;
        }

        .explanation-box p {
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .next-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: var(--accent-cyan);
          color: var(--bg-dark);
          border: none;
          border-radius: 8px;
          font-weight: 800;
          font-size: 14px;
          cursor: pointer;
          margin-left: auto;
        }

        .quiz-results {
          padding: 50px;
          text-align: center;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .score-text {
          font-size: 24px;
          font-weight: 800;
          color: var(--accent-cyan);
        }

        .icon-success { color: #00ff88; }
        .icon-error { color: #ff4d4d; }

        .result-actions {
          margin-top: 20px;
        }
      `}</style>
    </div>
  );
};

export default Quiz;

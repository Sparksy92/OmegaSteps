import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, Shield, ChevronRight, Lock, AlertCircle, ArrowLeft } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isPendingAdmin, setIsPendingAdmin] = useState(false);
  const [error, setError] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleIdSubmit = (e) => {
    e.preventDefault();
    const cleanId = id.trim();
    const upperId = cleanId.toUpperCase();
    if (!cleanId) return;

    if (upperId === 'ADMIN' || upperId === 'ADMIN-MASTER') {
      setIsPendingAdmin(true);
      setError(null);
    } else {
      onLogin(cleanId);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!password) return;

    setIsVerifying(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        setError(errorData.error || `HTTP ERROR ${res.status}`);
        return;
      }

      const data = await res.json();
      if (data.success) {
        onLogin('ADMIN-MASTER');
      } else {
        setError(data.error || 'INVALID SECURITY KEY');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('COMMUNICATION FAILURE: CHECK BACKEND');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="login-overlay">
      <AnimatePresence mode="wait">
        {!isPendingAdmin ? (
          <motion.div
            key="id-step"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="login-card glass"
          >
            <div className="login-header">
              <Shield className="icon-cyan" size={48} />
              <h1>IDENTITY HANDSHAKE</h1>
              <p>AUTHORIZED OPERATORS ONLY</p>
            </div>

            <form onSubmit={handleIdSubmit} className="login-form">
              <div className="input-group">
                <TerminalIcon className="input-icon" size={18} />
                <input
                  type="text"
                  placeholder="ENTER OPERATOR ID..."
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  autoFocus
                />
              </div>

              <button type="submit" className="login-btn glow-btn">
                ESTABLISH LINK <ChevronRight size={20} />
              </button>
            </form>

            <div className="login-footer">
              <span className="secure-tag">ENCRYPTED CHANNEL V2.4</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="pw-step"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="login-card glass security-challenge"
          >
            <div className="login-header">
              <Lock className="icon-purple" size={48} />
              <h1>SECURITY CHALLENGE</h1>
              <p>INSTRUCTOR CREDENTIALS REQUIRED</p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="login-form">
              <div className="input-group">
                <Lock className="input-icon" size={18} />
                <input
                  type="password"
                  placeholder="ENTER MASTER KEY..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="error-msg"
                >
                  <AlertCircle size={14} /> {error}
                </motion.div>
              )}

              <div className="btn-group">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setIsPendingAdmin(false)}
                  disabled={isVerifying}
                >
                  <ArrowLeft size={18} />
                </button>
                <button type="submit" className="login-btn glow-btn purple" disabled={isVerifying}>
                  {isVerifying ? 'VERIFYING...' : 'AUTHORIZE ACCESS'} <ChevronRight size={20} />
                </button>
              </div>
            </form>

            <div className="login-footer">
              <span className="secure-tag purple">LEVEL 4 CLEARANCE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .login-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #020305;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .login-card {
          width: 100%;
          max-width: 450px;
          padding: 60px 40px;
          text-align: center;
          border-radius: 30px;
          border: 1px solid rgba(0, 242, 255, 0.1);
          background: rgba(10, 11, 14, 0.8);
          box-shadow: 0 0 50px rgba(0, 0, 0, 0.5);
        }

        .security-challenge {
          border-color: rgba(188, 19, 254, 0.2);
        }

        .login-header {
          margin-bottom: 40px;
        }

        .login-header h1 {
          font-size: 24px;
          font-weight: 900;
          letter-spacing: 4px;
          margin-top: 20px;
          color: #fff;
        }

        .login-header p {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 2px;
          margin-top: 8px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          position: relative;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          overflow: hidden;
        }

        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #00f2ff;
          opacity: 0.5;
        }

        .security-challenge .input-icon { color: #bc13fe; }

        input {
          width: 100%;
          padding: 16px 16px 16px 45px;
          background: transparent;
          border: none;
          color: #fff;
          font-family: inherit;
          font-size: 16px;
          letter-spacing: 1px;
        }

        input:focus {
          outline: none;
        }

        .login-btn {
          padding: 18px;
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
          justify-content: center;
          gap: 12px;
          transition: all 0.3s;
          flex: 1;
        }

        .login-btn.purple {
          background: #bc13fe;
          color: #fff;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }

        .login-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-group {
          display: flex;
          gap: 12px;
        }

        .back-btn {
          width: 54px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #888;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
        }

        .back-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .error-msg {
          color: #ff4d4d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(255, 77, 77, 0.1);
          padding: 10px;
          border-radius: 8px;
        }

        .login-footer {
          margin-top: 40px;
        }

        .secure-tag {
          font-size: 10px;
          font-weight: 800;
          color: #bc13fe;
          letter-spacing: 2px;
          padding: 4px 12px;
          border: 1px solid rgba(188, 19, 254, 0.3);
          border-radius: 4px;
        }

        .secure-tag.purple {
          color: #bc13fe;
          border-color: #bc13fe;
        }

        .icon-cyan { color: #00f2ff; }
        .icon-purple { color: #bc13fe; }
      `}</style>
    </div>
  );
};

export default Login;

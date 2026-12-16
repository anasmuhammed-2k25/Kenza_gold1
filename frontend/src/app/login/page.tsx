'use client';

import { useState, useContext, Suspense } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Eye, EyeOff, Gem, ArrowRight, Mail, Lock, User } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

/* ── Inner form component (uses useSearchParams) ── */
function LoginForm() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';

  const [mode, setMode] = useState(initialMode);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const { login, register } = useContext(AuthContext);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await login(email, password); } catch (_) {}
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await register(name, regEmail, regPassword); } catch (_) {}
    setLoading(false);
  };

  return (
    <div style={styles.formInner}>
      {/* Mobile / Top Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '3rem' }}>
        <Gem size={16} strokeWidth={1.5} style={{ color: 'var(--secondary-color)' }} />
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '3px', color: '#f9f6f0' }}>KENZA GOLD</div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.55rem', letterSpacing: '4px', color: 'var(--secondary-color)', marginTop: '2px' }}>FINE JEWELRY & DIAMONDS</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '3rem' }}>
        <button className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
          Sign In
        </button>
        <button className={`auth-tab-btn ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>
          Create Account
        </button>
      </div>

      {/* Forms */}
      <AnimatePresence mode="wait">
        {mode === 'login' ? (
          <motion.form
            key="login"
            onSubmit={handleLogin}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.32, ease: 'easeInOut' }}
          >
            <div style={{ marginBottom: '2.5rem' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', fontWeight: 400, letterSpacing: '4px', color: '#f9f6f0', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                Welcome Back
              </h1>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '2.5px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
                Access your Kenza Gold account
              </p>
            </div>

            <div className="auth-field-group">
              <div className="auth-field-icon"><Mail size={14} strokeWidth={1.5} /></div>
              <input type="email" className="auth-input" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
            </div>

            <div className="auth-field-group">
              <div className="auth-field-icon"><Lock size={14} strokeWidth={1.5} /></div>
              <input type={showPass ? 'text' : 'password'} className="auth-input" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
              <button type="button" className="auth-eye-btn" onClick={() => setShowPass(v => !v)}>
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              <span>{loading ? 'Signing In…' : 'Sign In'}</span>
              {!loading && <ArrowRight size={14} />}
            </button>

            <div className="auth-divider">
              <span style={{ fontSize: '0.65rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }}>Or</span>
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.3)' }}>
              New to Kenza Gold?&nbsp;
              <button type="button" className="auth-switch-link" onClick={() => setMode('register')}>Create an account</button>
            </p>
          </motion.form>
        ) : (
          <motion.form
            key="register"
            onSubmit={handleRegister}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.32, ease: 'easeInOut' }}
          >
            <div style={{ marginBottom: '2.5rem' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', fontWeight: 400, letterSpacing: '4px', color: '#f9f6f0', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                Join Us
              </h1>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '2.5px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
                Begin your Kenza Gold journey
              </p>
            </div>

            <div className="auth-field-group">
              <div className="auth-field-icon"><User size={14} strokeWidth={1.5} /></div>
              <input type="text" className="auth-input" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required autoComplete="name" />
            </div>

            <div className="auth-field-group">
              <div className="auth-field-icon"><Mail size={14} strokeWidth={1.5} /></div>
              <input type="email" className="auth-input" placeholder="Email Address" value={regEmail} onChange={e => setRegEmail(e.target.value)} required autoComplete="email" />
            </div>

            <div className="auth-field-group">
              <div className="auth-field-icon"><Lock size={14} strokeWidth={1.5} /></div>
              <input type={showPass ? 'text' : 'password'} className="auth-input" placeholder="Create Password" value={regPassword} onChange={e => setRegPassword(e.target.value)} required autoComplete="new-password" minLength={6} />
              <button type="button" className="auth-eye-btn" onClick={() => setShowPass(v => !v)}>
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              <span>{loading ? 'Creating Account…' : 'Create Account'}</span>
              {!loading && <ArrowRight size={14} />}
            </button>

            <div className="auth-divider">
              <span style={{ fontSize: '0.65rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }}>Or</span>
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.3)' }}>
              Already have an account?&nbsp;
              <button type="button" className="auth-switch-link" onClick={() => setMode('login')}>Sign in</button>
            </p>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div style={{ marginTop: '3.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Link href="/" style={{ fontSize: '0.68rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', display: 'flex', gap: '6px', alignItems: 'center' }}>
          ← Return to Store
        </Link>
        <p style={{ marginTop: '1rem', fontSize: '0.62rem', letterSpacing: '1px', color: 'rgba(255,255,255,0.15)', lineHeight: 1.8 }}>
          By continuing, you agree to Kenza Gold's Privacy Policy and Terms of Service.
        </p>
      </div>
    </div>
  );
}

/* ── Page Shell ── */
export default function LoginPage() {
  return (
    <div style={styles.page}>
      <style>{`
        .auth-tab-btn {
          flex: 1; padding: 0.85rem 1rem; background: transparent; border: none;
          color: rgba(255,255,255,0.35); font-family: var(--font-body);
          font-size: 0.72rem; letter-spacing: 3px; text-transform: uppercase;
          cursor: pointer; transition: color 0.3s ease; position: relative;
        }
        .auth-tab-btn.active { color: var(--secondary-color); }
        .auth-tab-btn::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0;
          height: 1px; background: var(--secondary-color);
          transform: scaleX(0); transition: transform 0.3s ease;
        }
        .auth-tab-btn.active::after { transform: scaleX(1); }
        .auth-field-group { position: relative; margin-bottom: 2rem; }
        .auth-field-icon {
          position: absolute; left: 0; top: 50%; transform: translateY(-50%);
          color: rgba(197,160,89,0.5); pointer-events: none; display: flex; align-items: center;
        }
        .auth-input {
          width: 100%; background: transparent; border: none;
          border-bottom: 1px solid rgba(255,255,255,0.12); color: #f9f6f0;
          padding: 0.75rem 2rem 0.75rem 1.8rem; font-size: 0.9rem; letter-spacing: 1.5px;
          outline: none; font-family: var(--font-body); transition: border-color 0.3s ease; margin-bottom: 0;
        }
        .auth-input::placeholder {
          color: rgba(255,255,255,0.2); letter-spacing: 2px;
          text-transform: uppercase; font-size: 0.72rem;
        }
        .auth-input:focus { border-bottom-color: var(--secondary-color); }
        .auth-submit-btn {
          width: 100%; padding: 1.1rem 2rem; background: transparent;
          border: 1px solid rgba(197,160,89,0.45); color: var(--secondary-color);
          font-family: var(--font-body); font-size: 0.75rem; letter-spacing: 4px;
          text-transform: uppercase; cursor: pointer; transition: all 0.4s ease;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          position: relative; overflow: hidden;
        }
        .auth-submit-btn::before {
          content: ''; position: absolute; inset: 0; background: var(--secondary-color);
          transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease;
        }
        .auth-submit-btn:hover::before { transform: scaleX(1); }
        .auth-submit-btn:hover { color: #0D0D0D; }
        .auth-submit-btn span, .auth-submit-btn svg { position: relative; z-index: 1; }
        .auth-submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .auth-image-panel { position: relative; flex: 1.4; display: none; overflow: hidden; }
        @media (min-width: 900px) { .auth-image-panel { display: block; } }
        .auth-eye-btn {
          position: absolute; right: 0; top: 50%; transform: translateY(-50%);
          background: none; border: none; color: rgba(255,255,255,0.3);
          cursor: pointer; display: flex; align-items: center; padding: 0; transition: color 0.3s;
        }
        .auth-eye-btn:hover { color: var(--secondary-color); }
        .auth-divider { display: flex; align-items: center; gap: 1rem; margin: 2rem 0; }
        .auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.08); }
        .auth-switch-link {
          font-size: 0.75rem; letter-spacing: 1.5px; color: rgba(255,255,255,0.45);
          cursor: pointer; background: none; border: none; font-family: var(--font-body);
          text-transform: uppercase; transition: color 0.3s; text-decoration: underline;
          text-underline-offset: 3px;
        }
        .auth-switch-link:hover { color: var(--secondary-color); }
      `}</style>

      {/* ── Image Panel ── */}
      <div className="auth-image-panel">
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/collection-model-dark.png')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(13,13,13,0.15) 0%, rgba(13,13,13,0.65) 100%)' }} />
        {/* Vertical decorative line */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '33%', width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(197,160,89,0.25) 30%, rgba(197,160,89,0.25) 70%, transparent)' }} />
        {/* Top logo */}
        <div style={{ position: 'absolute', top: '2.5rem', left: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Gem size={16} strokeWidth={1.5} style={{ color: 'var(--secondary-color)' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '3px', color: '#f9f6f0' }}>KENZA GOLD</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.55rem', letterSpacing: '4px', color: 'var(--secondary-color)', marginTop: '2px' }}>FINE JEWELRY & DIAMONDS</div>
          </div>
        </div>
        {/* Bottom quote */}
        <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem' }}>
          <div style={{ width: '32px', height: '1px', background: 'var(--secondary-color)', marginBottom: '1.2rem' }} />
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 400, letterSpacing: '2px', color: '#f9f6f0', lineHeight: 1.45, marginBottom: '0.8rem' }}>
            Where Craftsmanship<br />Meets Eternity
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '2px', color: 'rgba(197,160,89,0.8)', textTransform: 'uppercase' }}>
            Fine Jewelry Since 1988
          </p>
        </div>
      </div>

      {/* ── Form Panel ── */}
      <div style={styles.formPanel}>
        <Suspense fallback={
          <div style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)', letterSpacing: '3px', fontSize: '0.75rem', textTransform: 'uppercase' }}>
            Loading…
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex' as const,
    width: '100vw',
    minHeight: '100vh',
    background: '#050505',
    position: 'absolute' as const,
    top: 0,
    left: 0,
  },
  formPanel: {
    flex: 1,
    background: '#080808',
    display: 'flex',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: '4rem 3rem',
    minWidth: 0,
  },
  formInner: {
    width: '100%',
    maxWidth: '420px',
  },
};

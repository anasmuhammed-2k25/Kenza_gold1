'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
      }}
    >
      <div className="container" style={{ maxWidth: '680px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span
            style={{
              fontSize: '0.8rem',
              letterSpacing: '3px',
              color: 'var(--secondary-color)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '1rem',
            }}
          >
            ATELIER PRIVATE CIRCLE
          </span>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            JOIN THE PRIVILEGE LIST
          </h2>
          <p
            style={{
              fontSize: '1rem',
              color: 'var(--text-light)',
              lineHeight: '1.6',
              marginBottom: '2.5rem',
            }}
          >
            Receive private invitations to private vault releases, bespoke jewelry trunk shows, and editorial previews.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                padding: '2rem',
                backgroundColor: 'rgba(197, 160, 89, 0.1)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                color: 'var(--secondary-color)',
              }}
            >
              <CheckCircle2 size={24} />
              <span style={{ fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                WELCOME TO THE KENZA GOLD PRIVATE CIRCLE
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '0',
                  borderBottom: '1px solid var(--secondary-color)',
                  position: 'relative',
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL ADDRESS"
                  style={{
                    flex: 1,
                    padding: '1.2rem 1rem',
                    fontSize: '0.9rem',
                    letterSpacing: '2px',
                    fontFamily: 'var(--font-body)',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-dark)',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    borderRadius: 0,
                    padding: '1.2rem 2.5rem',
                    background: 'var(--secondary-color)',
                    color: '#000000',
                    border: 'none',
                    fontWeight: 600,
                    letterSpacing: '2px',
                  }}
                >
                  SUBSCRIBE <ArrowRight size={16} style={{ display: 'inline', marginLeft: '6px' }} />
                </button>
              </div>
              {error && (
                <p style={{ color: '#ff6b6b', fontSize: '0.8rem', marginTop: '0.8rem', textAlign: 'left' }}>
                  {error}
                </p>
              )}
            </form>
          )}

          <p
            style={{
              fontSize: '0.75rem',
              color: 'var(--text-light)',
              marginTop: '1.5rem',
              letterSpacing: '0.5px',
            }}
          >
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

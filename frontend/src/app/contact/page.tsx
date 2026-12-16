'use client';

import React, { useState } from 'react';
import PageTransition from '../../components/PageTransition';
import AnimatedText from '../../components/AnimatedText';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import Newsletter from '../../components/Newsletter';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Bespoke Ring Consultation',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <div style={{ paddingTop: '130px', backgroundColor: 'var(--bg-pure)' }}>
        {/* Header */}
        <section style={{ padding: '4rem 2rem 2rem', textAlign: 'center' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <span
              style={{
                fontSize: '0.8rem',
                letterSpacing: '3px',
                color: 'var(--secondary-color)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
                display: 'block',
              }}
            >
              PRIVATE CONCIERGE
            </span>
            <AnimatedText text={`BOOK AN APPOINTMENT`} el="h1" className="hero-title" style={{ fontSize: '3.2rem' }} />
            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginTop: '1rem', lineHeight: '1.7' }}>
              Schedule a private consultation at our Flagship Atelier or arrange a virtual appointment with our Master Gemologist.
            </p>
          </div>
        </section>

        {/* Contact & Appointment Form Section */}
        <section className="section-padding" style={{ backgroundColor: 'var(--bg-soft)', borderTop: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
              {/* Left Column: Atelier Contact Information */}
              <div>
                <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  FLAGSHIP ATELIER
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                    <MapPin size={24} style={{ color: 'var(--secondary-color)', marginTop: '4px' }} />
                    <div>
                      <h4 style={{ color: 'var(--text-dark)', letterSpacing: '1px', marginBottom: '4px' }}>ADDRESS</h4>
                      <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
                        740 Fifth Avenue, 18th Floor<br />New York, NY 10019, United States
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                    <Phone size={24} style={{ color: 'var(--secondary-color)', marginTop: '4px' }} />
                    <div>
                      <h4 style={{ color: 'var(--text-dark)', letterSpacing: '1px', marginBottom: '4px' }}>DIRECT LINE</h4>
                      <p style={{ color: 'var(--text-light)' }}>+1 (800) 987-5369</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                    <Mail size={24} style={{ color: 'var(--secondary-color)', marginTop: '4px' }} />
                    <div>
                      <h4 style={{ color: 'var(--text-dark)', letterSpacing: '1px', marginBottom: '4px' }}>EMAIL INQUIRIES</h4>
                      <p style={{ color: 'var(--text-light)' }}>concierge@kenzagold.com</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                    <Clock size={24} style={{ color: 'var(--secondary-color)', marginTop: '4px' }} />
                    <div>
                      <h4 style={{ color: 'var(--text-dark)', letterSpacing: '1px', marginBottom: '4px' }}>ATELIER HOURS</h4>
                      <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
                        Monday – Saturday: 10:00 AM – 7:00 PM EST<br />By Private Appointment Only
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Appointment Form */}
              <div style={{ background: 'var(--bg-pure)', padding: '3rem', border: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1.3rem', letterSpacing: '2px', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                  REQUEST APPOINTMENT
                </h3>

                {submitted ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--secondary-color)' }}>
                    <CheckCircle2 size={48} style={{ margin: '0 auto 1rem' }} />
                    <h4 style={{ fontSize: '1.2rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
                      APPOINTMENT REQUEST RECEIVED
                    </h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                      Our Concierge will reach out within 24 hours to confirm your private session.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', letterSpacing: '1px', color: 'var(--text-light)', display: 'block', marginBottom: '6px' }}>
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'var(--bg-soft)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-dark)',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', letterSpacing: '1px', color: 'var(--text-light)', display: 'block', marginBottom: '6px' }}>
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'var(--bg-soft)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-dark)',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', letterSpacing: '1px', color: 'var(--text-light)', display: 'block', marginBottom: '6px' }}>
                        SERVICE INTEREST
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'var(--bg-soft)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-dark)',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      >
                        <option>Bespoke Ring Consultation</option>
                        <option>Custom Diamond Solitaire</option>
                        <option>Wedding & Anniversary Bands</option>
                        <option>High Jewelry Private Viewing</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', letterSpacing: '1px', color: 'var(--text-light)', display: 'block', marginBottom: '6px' }}>
                        SPECIAL REQUESTS / NOTES
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your preferences, dates, or specific pieces..."
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'var(--bg-soft)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-dark)',
                          fontSize: '0.9rem',
                          outline: 'none',
                          resize: 'vertical',
                        }}
                      />
                    </div>

                    <button type="submit" className="btn-secondary" style={{ marginTop: '0.5rem', width: '100%' }}>
                      SUBMIT REQUEST
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <Newsletter />
      </div>
    </PageTransition>
  );
}

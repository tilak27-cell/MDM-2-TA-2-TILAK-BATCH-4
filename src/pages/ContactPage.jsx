import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const INIT = { name: '', email: '', subject: '', message: '' };

const ContactPage = () => {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const validate = (name, value) => {
    if (!value.trim()) return 'This field is required';
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
    if (name === 'message' && value.trim().length < 20) return 'Message must be at least 20 characters';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const err = validate(name, value);
    if (err) setErrors(er => ({ ...er, [name]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(form).forEach(k => {
      const err = validate(k, form[k]);
      if (err) newErrors[k] = err;
    });
    
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setForm(INIT);
    }, 1200);
  };

  return (
    <div className="fade-in" style={s.page}>
      <div style={s.container}>
        
        <div style={s.header}>
          <h1 style={s.title}>Get in Touch</h1>
          <p style={s.subtitle}>
            Have a question about our products, an order, or need technical support? 
            We're here to help.
          </p>
        </div>

        <div style={s.grid}>
          {/* Form Side */}
          <div style={s.formWrapper}>
            {status === 'success' ? (
              <div style={s.successState}>
                <div style={s.successIcon}>✓</div>
                <h3 style={s.successTitle}>Message Sent</h3>
                <p style={s.successDesc}>Thanks for reaching out! We'll get back to you within 24 hours.</p>
                <button onClick={() => setStatus('idle')} style={s.resetBtn}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={s.form}>
                <div style={s.row}>
                  <Field 
                    label="Name" id="name" name="name" 
                    value={form.name} onChange={handleChange} onBlur={handleBlur} error={errors.name} 
                  />
                  <Field 
                    label="Email Address" id="email" name="email" type="email" 
                    value={form.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} 
                  />
                </div>
                
                <Field 
                  label="Subject" id="subject" name="subject" 
                  value={form.subject} onChange={handleChange} onBlur={handleBlur} error={errors.subject} 
                />
                
                <Field 
                  label="How can we help?" id="message" name="message" type="textarea" 
                  value={form.message} onChange={handleChange} onBlur={handleBlur} error={errors.message} 
                />

                <button type="submit" disabled={status === 'loading'} style={s.submitBtn}>
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                  {status !== 'loading' && <ArrowRight size={16} />}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info Side */}
          <div style={s.infoSidebar}>
            
            <div style={s.infoBlock}>
              <h3 style={s.infoTitle}>Contact Information</h3>
              
              <div style={s.contactList}>
                <div style={s.contactItem}>
                  <Mail size={20} style={s.icon} />
                  <div>
                    <p style={s.itemLabel}>Email</p>
                    <p style={s.itemValue}>hello@ebazaar.in</p>
                  </div>
                </div>
                
                <div style={s.contactItem}>
                  <Phone size={20} style={s.icon} />
                  <div>
                    <p style={s.itemLabel}>Phone Support</p>
                    <p style={s.itemValue}>+91 98765 43210</p>
                  </div>
                </div>
                
                <div style={s.contactItem}>
                  <MapPin size={20} style={s.icon} />
                  <div>
                    <p style={s.itemLabel}>Headquarters</p>
                    <p style={s.itemValue}>12 Tech Park Road<br />Bengaluru, KA 560001</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={s.hoursBlock}>
              <h4 style={s.hoursTitle}>Business Hours</h4>
              <div style={s.hoursRow}><span>Monday - Friday</span><span>9:00 AM - 8:00 PM</span></div>
              <div style={s.hoursRow}><span>Saturday</span><span>10:00 AM - 6:00 PM</span></div>
              <div style={s.hoursRow}><span>Sunday</span><span>Closed</span></div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Field Component
const Field = ({ label, id, name, type = 'text', value, onChange, onBlur, error }) => (
  <div style={s.fieldGroup}>
    <label htmlFor={id} style={s.label}>{label}</label>
    {type === 'textarea' ? (
      <textarea
        id={id} name={name} value={value} onChange={onChange} onBlur={onBlur}
        style={{ ...s.input, minHeight: '120px', resize: 'vertical', borderColor: error ? 'var(--danger)' : 'var(--border)' }}
      />
    ) : (
      <input
        type={type} id={id} name={name} value={value} onChange={onChange} onBlur={onBlur}
        style={{ ...s.input, borderColor: error ? 'var(--danger)' : 'var(--border)' }}
      />
    )}
    {error && <p style={s.error}>{error}</p>}
  </div>
);

const s = {
  page: {
    padding: '5rem 0',
    backgroundColor: 'var(--bg)',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    maxWidth: '500px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: '4rem',
    alignItems: 'start',
  },
  formWrapper: {
    backgroundColor: 'var(--surface)',
    padding: '2.5rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--text)',
  },
  input: {
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--surface)',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  error: {
    fontSize: '0.8rem',
    color: 'var(--danger)',
    marginTop: '0.25rem',
  },
  submitBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '1rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: 'var(--radius-md)',
    fontWeight: '600',
    fontSize: '1rem',
    marginTop: '1rem',
    transition: 'opacity 0.2s',
  },
  successState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '3rem 1rem',
  },
  successIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--success-bg)',
    color: 'var(--success)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    marginBottom: '1.5rem',
  },
  successTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  successDesc: {
    color: 'var(--text-secondary)',
    marginBottom: '2rem',
  },
  resetBtn: {
    padding: '0.75rem 1.5rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    fontWeight: '500',
  },
  infoSidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  infoTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
  },
  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  contactItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  icon: {
    color: 'var(--text-secondary)',
    marginTop: '2px',
  },
  itemLabel: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text)',
    marginBottom: '0.25rem',
  },
  itemValue: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: '1.5',
  },
  hoursBlock: {
    backgroundColor: 'var(--surface-muted)',
    padding: '1.5rem',
    borderRadius: 'var(--radius-md)',
  },
  hoursTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '1rem',
  },
  hoursRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    padding: '0.5rem 0',
    borderBottom: '1px solid var(--border)',
  }
};

export default ContactPage;

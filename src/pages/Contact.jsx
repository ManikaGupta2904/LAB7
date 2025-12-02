import { useState, useEffect } from 'react';
import '../styles/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const draft = localStorage.getItem('contactDraft');
    if (draft) setFormData(JSON.parse(draft));
  }, []);

  useEffect(() => {
    if (formData.name || formData.email || formData.subject || formData.message) {
      localStorage.setItem('contactDraft', JSON.stringify(formData));
    }
  }, [formData]);

  const validate = () => {
    const err = {};
    if (!formData.name.trim()) err.name = 'Required';
    else if (!/^[a-zA-ZÀ-ÿ\s'\-]+$/.test(formData.name)) err.name = 'Invalid';
    if (!formData.email.trim()) err.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) err.email = 'Invalid';
    if (!formData.subject.trim()) err.subject = 'Required';
    else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(formData.subject)) err.subject = 'Letters only';
    if (!formData.message.trim()) err.message = 'Required';
    else if (/[<>]/.test(formData.message)) err.message = 'No < >';
    if (!formData.consent) err.consent = 'Required';
    return err;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length > 0) return setErrors(err);
    try {
  const res = await fetch('http://localhost:3001/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error();
      localStorage.removeItem('contactDraft');
      setFormData({ name: '', email: '', subject: '', message: '', consent: false });
      setErrors({});
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setErrors({ submit: 'Failed' });
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact</h1>
      {success && <div className="success">Message sent!</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div>
          <label>Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div>
          <label>Subject *</label>
          <input type="text" name="subject" value={formData.subject} onChange={handleChange} />
          {errors.subject && <span className="error">{errors.subject}</span>}
        </div>
        <div>
          <label>Message *</label>
          <textarea name="message" value={formData.message} onChange={handleChange} rows="5" />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>
        <div>
          <label>
            <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} />
            I agree to be contacted *
          </label>
          {errors.consent && <span className="error">{errors.consent}</span>}
        </div>
        {errors.submit && <div className="error">{errors.submit}</div>}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

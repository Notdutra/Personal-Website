'use client';

import { useState } from 'react';
import { FiArrowRight, FiMail } from 'react-icons/fi';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const { name, email, subject, message } = Object.fromEntries(new FormData(form));
    if (!name.trim() || !message.trim()) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '943e7213-c24a-4057-8716-7e41f424d1ac',
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Portfolio inquiry',
          message: message.trim(),
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).success) {
        setStatus('failed');
        return;
      }
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div>
        <h2 id="contact-heading">
          Let’s talk<span>.</span>
        </h2>
        <p>Hiring a full-stack developer? Tell me about the role and your team.</p>
        <p>
          Interested in Barley? I can walk you through an opening checklist for your restaurant.
        </p>
        <a href="mailto:notdutra@gmail.com">
          <FiMail />
          notdutra@gmail.com
        </a>
      </div>
      <form onSubmit={submit} onChange={() => setStatus('idle')}>
        <fieldset disabled={status === 'sending'}>
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Subject (optional)
            <input name="subject" maxLength={180} />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required maxLength={5000} />
          </label>
          <button type="submit" className="primary">
            {status === 'sending' ? 'Sending…' : 'Send message'}
            <FiArrowRight />
          </button>
        </fieldset>
        <div role="status">
          {status === 'invalid' && 'Please enter your name and a message.'}
          {status === 'sent' && 'Thanks for getting in touch. Your message was sent.'}
          {status === 'failed' && (
            <>
              I couldn’t confirm delivery. Please try again or email{' '}
              <a href="mailto:notdutra@gmail.com">notdutra@gmail.com</a>.
            </>
          )}
        </div>
      </form>
    </section>
  );
}

import React, { useRef, useState } from 'react';
import Ridge from './Ridge';
import { contact, resume } from '../data/site';

// Web3Forms emails each submission to the address its access key was created for.
// The key is public by design (it ships in the browser bundle), so it is set at build time.
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
const REQUEST_TIMEOUT_MS = 15000;

const ERROR_MESSAGES = {
  notConfigured: "This form isn't set up yet, so your message was not sent.",
  rateLimited: 'Too many messages were sent just now, so yours did not go through. Please try again in a few minutes.',
  rejected: 'Your message could not be sent. Please try again.',
  unconfirmed: "I couldn't confirm that your message was sent. Please check your connection and try again.",
};

// Resolves to null when the service confirms delivery, otherwise to a key of ERROR_MESSAGES.
const sendMessage = async (fields) => {
  if (!WEB3FORMS_ACCESS_KEY) return 'notConfigured';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...fields,
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Website message from ${fields.name}`,
      }),
      signal: controller.signal,
    });

    if (response.status === 429) return 'rateLimited';
    if (!response.ok) return 'rejected';

    const result = await response.json();
    return result.success === true ? null : 'rejected';
  } catch {
    // Network failure, timeout or an unreadable reply: delivery is unknown.
    return 'unconfirmed';
  } finally {
    clearTimeout(timeout);
  }
};

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorKey, setErrorKey] = useState(null);
  const isSubmitting = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting.current) return;
    isSubmitting.current = true;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    setErrorKey(null);
    setStatus('sending');

    const failure = await sendMessage(fields);

    if (failure) {
      setErrorKey(failure);
      setStatus('error');
    } else {
      form.reset();
      setStatus('success');
    }
    isSubmitting.current = false;
  };

  const isSending = status === 'sending';

  return (
    <section id="contact" className="band is-5">
      <Ridge seed={2.7} />
      <div className="wrap">
        <div className="split">
          <div>
            <h2 className="approach">Contact</h2>
            <p>I'm open to new projects and ideas, or just a hello.</p>
            <a className="mail" href={`mailto:${contact.email}`}>
              {contact.email.split('@')[0]}<wbr />@{contact.email.split('@')[1]}
            </a>
            <p className="links">
              <a href={contact.github}>GitHub</a>
              <a href={contact.linkedin}>LinkedIn</a>
              <a href={resume.page}>Resume</a>
            </p>
          </div>

          <form onSubmit={handleSubmit} aria-busy={isSending}>
            {/* Honeypot: people never see this, and Web3Forms drops submissions that tick it. */}
            <input type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" autoComplete="name" required readOnly={isSending} />
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" autoComplete="email" required readOnly={isSending} />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" required readOnly={isSending} />
            <button type="submit" className="button" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'}</button>
            <div role="status">
              {status === 'success' && <p className="form-note">Thank you! Your message has been sent.</p>}
            </div>
            <div role="alert">
              {status === 'error' && (
                <p className="form-note">
                  {ERROR_MESSAGES[errorKey]} You can also email me at{' '}
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { useId, useState } from 'react';

type Props = {
  mode?: 'mailto' | 'form';
  email?: string; // used when mode is mailto
};

export function ContactForm({ mode = 'mailto', email = '[REPLACE_WITH_YOUR_EMAIL]' }: Props) {
  const nameId = useId();
  const emailId = useId();
  const msgId = useId();
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  if (mode === 'mailto') {
    const subject = encodeURIComponent('Project Inquiry');
    return (
      <div className="max-w-lg">
        <p className="text-gray-700 mb-4">
          Det skal være en lille måde at kontakte mig, enten via en lille formular eller bare med e-mail.
        </p>
        <a
          href={`mailto:${email}?subject=${subject}`}
          className="btn btn-primary"
          aria-label="Email me"
        >
          Email me
        </a>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !from || !message) return;
    try {
      setStatus('submitting');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: from, message, website })
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setName('');
      setFrom('');
      setMessage('');
      setWebsite('');
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 max-w-lg" aria-describedby="contact-helper" noValidate>
      <p id="contact-helper" className="text-gray-700">
        Det skal være en lille måde at kontakte mig, enten via en lille formular eller bare med e-mail.
      </p>
      <div>
        <label htmlFor={nameId} className="block text-sm font-medium text-gray-700">Name</label>
        <input id={nameId} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label htmlFor={emailId} className="block text-sm font-medium text-gray-700">Email</label>
        <input id={emailId} type="email" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2" value={from} onChange={(e) => setFrom(e.target.value)} required />
      </div>
      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden>
        <label htmlFor={`${msgId}-website`}>Website</label>
        <input id={`${msgId}-website`} name="website" value={website} onChange={(e) => setWebsite(e.target.value)} autoComplete="off" tabIndex={-1} />
      </div>
      <div>
        <label htmlFor={msgId} className="block text-sm font-medium text-gray-700">Message</label>
        <textarea id={msgId} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
      </div>
      <div>
        <button className="btn btn-primary" disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send'}
        </button>
        {status === 'success' && <span className="ml-3 text-green-700">Thanks! I will reply shortly.</span>}
        {status === 'error' && <span className="ml-3 text-red-700">Something went wrong. Try again.</span>}
      </div>
    </form>
  );
}

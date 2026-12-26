import React, { useId, useState } from 'react';
import { subscribe } from '../lib/subscribe';
import { isValidEmail } from '../lib/validation';
import { EMAIL } from '../constants';

const SubscribeForm: React.FC = () => {
  const id = useId();
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState(''); // honeypot
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'invalid' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) { setStatus('invalid'); return; }
    setStatus('loading');
    setStatus(await subscribe({ email, hp }) ? 'success' : 'error');
  };

  const bad = status === 'invalid' || status === 'error';
  if (status === 'success') return <p className="form-ok" role="status">You’re on the list. Medha will email you when shows are announced.</p>;
  return (
    <form className="subscribe" onSubmit={onSubmit} noValidate>
      {/* Hidden from people; bots that fill it are dropped server-side */}
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={e => setHp(e.target.value)} className="hp" />
      <label htmlFor={id}>Your email address</label>
      <div className="subscribe-row">
        <input
          id={id} type="email" name="email" autoComplete="email" value={email}
          aria-invalid={status === 'invalid' || undefined}
          aria-describedby={bad ? `${id}-msg` : undefined}
          onChange={e => { setEmail(e.target.value); if (bad) setStatus('idle'); }}
        />
        <button className="btn btn-light" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Signing up…' : 'Sign up'}
        </button>
      </div>
      {bad && (
        <p className="form-err" id={`${id}-msg`} role="alert">
          {status === 'invalid' ? 'Enter a full email address, like name@example.com.' : `The sign-up didn’t go through. Try again, or email ${EMAIL}.`}
        </p>
      )}
    </form>
  );
};
export default SubscribeForm;

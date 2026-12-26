
import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { EMAIL } from '../constants';
import { isValidEmail } from '../lib/validation';
import { subscribe } from '../lib/subscribe';

const EMAILJS_PUBLIC_KEY          = 'hH3S3b-dWVLUkbNOF';
const EMAILJS_SERVICE_ID          = 'service_ts9oglm';
const EMAILJS_NOTIFICATION_TPL    = 'template_nhez0n9';
const EMAILJS_AUTOREPLY_TPL       = 'template_fd010hk';

declare global {
  interface Window {
    grecaptcha?: {
      render: (container: HTMLElement, params: {
        sitekey: string;
        callback?: (token: string) => void;
        'expired-callback'?: () => void;
        'error-callback'?: () => void;
        theme?: 'light' | 'dark';
        size?: 'normal' | 'compact';
      }) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
    };
  }
}

// Google reCAPTCHA v2 — universal test key for dev (always passes); real key for
// production. Get the production site key from https://www.google.com/recaptcha/admin
const RECAPTCHA_SITE_KEY = import.meta.env.DEV
  ? '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'
  : '6Le7ITAtAAAAAGwHNuKgHgurhyZ4nf0jaNLExbX5';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const SUBJECTS = [
  'Performance Booking',
  'Workshop / Masterclass',
  'Collaboration',
  'Press Inquiry',
  'Other',
];

const RecaptchaWidget: React.FC<{
  onToken: (token: string) => void;
  onFail: () => void;
  resetRef: React.MutableRefObject<() => void>;
}> = ({ onToken, onFail, resetRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let intervalId: ReturnType<typeof setInterval> | null = null;
    let widgetId: number | null = null;
    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !window.grecaptcha?.render) return;
      // Render into a fresh child node so a remount (form reset / StrictMode)
      // never reuses an element reCAPTCHA has "already rendered" into.
      const node = document.createElement('div');
      container.appendChild(node);
      widgetId = window.grecaptcha.render(node, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: onToken,
        'expired-callback': () => onToken(''),
        'error-callback':   () => { onToken(''); onFail(); },
      });
      resetRef.current = () => {
        if (widgetId !== null && window.grecaptcha) {
          window.grecaptcha.reset(widgetId);
          onToken('');
        }
      };
    };

    if (window.grecaptcha?.render) {
      renderWidget();
    } else {
      if (!document.getElementById('recaptcha-js')) {
        const script = document.createElement('script');
        script.id = 'recaptcha-js';
        script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
        script.async = true;
        document.head.appendChild(script);
      }
      // Poll until the reCAPTCHA script loads (max 10 s)
      let attempts = 0;
      intervalId = setInterval(() => {
        if (window.grecaptcha?.render) {
          clearInterval(intervalId!);
          intervalId = null;
          renderWidget();
        } else if (++attempts >= 50) {
          clearInterval(intervalId!);
          intervalId = null;
          onFail();
        }
      }, 200);
    }

    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
      container.innerHTML = '';   // grecaptcha has no remove(); drop the node
      resetRef.current = () => {};
    };
  }, []); // both callbacks only call state setters, so the first ones stay valid

  return <div ref={containerRef} />;
};

const Contact: React.FC = () => {
  const [form, setForm]               = useState<FormData>({ name: '', email: '', phone: '', subject: '', message: '' });
  const [recaptchaToken, setRecaptchaToken] = useState('');
  const recaptchaResetRef             = useRef<() => void>(() => {});
  const [status, setStatus]           = useState<FormStatus>('idle');
  const [errors, setErrors]           = useState<Partial<FormData>>({});
  const [newsletter, setNewsletter]   = useState(false);
  const [captchaMsg, setCaptchaMsg]   = useState<'' | 'needed' | 'failed'>('');

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!form.name.trim())    errs.name    = 'Enter your name.';
    if (!form.email.trim())   errs.email   = 'Enter your email address.';
    else if (!isValidEmail(form.email)) errs.email = 'Enter a full email address, like name@example.com.';
    if (!form.subject)        errs.subject = 'Choose a subject.';
    if (!form.message.trim()) errs.message = 'Write a short message.';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) document.getElementById(`c-${first}`)?.focus();
    return !first;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!recaptchaToken) {
      setCaptchaMsg(m => m || 'needed');
      return;
    }

    setStatus('loading');

    try {
      // form.phone is an E.164 value that always carries the dial code (e.g. "+1").
      // Treat a value with no national digits as "not provided".
      const phoneValue = form.phone.replace(/\D/g, '').length >= 7 ? form.phone : 'Not provided';

      const templateParams = {
        from_name:  form.name,
        from_email: form.email,
        phone:      phoneValue,
        subject:    form.subject,
        message:    form.message,
        newsletter: newsletter ? 'Yes — please add to list' : 'No',
        // EmailJS verifies this token server-side when reCAPTCHA is enabled on the template.
        'g-recaptcha-response': recaptchaToken,
      };

      // Owner notification is the critical send — if it fails, show an error.
      // blockHeadless rejects bot/headless traffic; limitRate throttles repeat submits.
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_NOTIFICATION_TPL, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY,
        blockHeadless: true,
        limitRate: { id: 'contact', throttle: 10000 },
      });

      // Auto-reply and newsletter opt-in are best-effort: a failure here must
      // not make an already-delivered message look like it failed. No limitRate
      // here — it runs right after the notification and shares its throttle window.
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TPL, templateParams, {
          publicKey: EMAILJS_PUBLIC_KEY,
          blockHeadless: true,
        });
      } catch (err) {
        console.error('Auto-reply send failed:', err);
      }

      if (newsletter) {
        await subscribe({ email: form.email, name: form.name });
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setNewsletter(false);
      setRecaptchaToken('');
      recaptchaResetRef.current();
    } catch {
      setStatus('error');
    }
  };

  // Shared attributes that tie each field to its label and error.
  const field = (name: keyof FormData) => ({
    id: `c-${name}`,
    name,
    value: form[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `c-${name}-err` : undefined,
  });
  const err = (name: keyof FormData) =>
    errors[name] && <p className="form-err" id={`c-${name}-err`}>{errors[name]}</p>;

  return (
    <div className="contact-page">
      <section className="contact-words">
        <h1>Book Medha</h1>
        <p className="lede">Tell her about your event, workshop or idea. Press and general questions are welcome too.</p>
        <dl>
          <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          <div><dt>Based in</dt><dd>United States and India</dd></div>
          <div><dt>Available for</dt><dd>Solo performances, lecture demonstrations, workshops and masterclasses, choreography, collaborations and events, press and interviews</dd></div>
        </dl>
      </section>

      <section className="contact-form" aria-label="Contact form">
        {status === 'success' ? (
          <div role="status">
            <h2>Message sent</h2>
            <p>Thank you. Medha will reply by email.</p>
            <button className="btn btn-red" onClick={() => setStatus('idle')}>Send another message</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="field"><label htmlFor="c-name">Name</label><input type="text" autoComplete="name" required {...field('name')} />{err('name')}</div>
            <div className="field"><label htmlFor="c-email">Email</label><input type="email" autoComplete="email" required {...field('email')} />{err('email')}</div>
            <div className="field">
              <label htmlFor="c-phone">Phone (optional)</label>
              <PhoneInput
                defaultCountry="us" value={form.phone} forceDialCode className="phone-input"
                onChange={phone => setForm(prev => ({ ...prev, phone }))}
                inputProps={{ id: 'c-phone', name: 'phone', autoComplete: 'tel' }}
              />
            </div>
            <div className="field">
              <label htmlFor="c-subject">Subject</label>
              <select required {...field('subject')}>
                <option value="">Choose a subject</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {err('subject')}
            </div>
            <div className="field field-wide"><label htmlFor="c-message">Message</label><textarea rows={6} required {...field('message')} />{err('message')}</div>
            <label className="check field-wide">
              <input type="checkbox" checked={newsletter} onChange={e => setNewsletter(e.target.checked)} />
              Email me when new shows are announced
            </label>
            <div className="captcha field-wide">
              <RecaptchaWidget
                onToken={t => { setRecaptchaToken(t); if (t) setCaptchaMsg(''); }}
                onFail={() => setCaptchaMsg('failed')}
                resetRef={recaptchaResetRef}
              />
              {captchaMsg && (
                <p className="form-err" role="alert">
                  {captchaMsg === 'needed' ? 'Tick “I’m not a robot” before sending.' : <>The security check didn’t load. Reload the page, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
                </p>
              )}
            </div>
            <div className="field-wide">
              <button className="btn btn-red" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Send message'}</button>
              {status === 'error' && <p className="form-err" role="alert">Your message wasn’t sent, and it’s still here. Try again, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
              <p className="fine">Protected by reCAPTCHA. Google’s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms</a> apply. Your information is never shared with third parties.</p>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};

export default Contact;

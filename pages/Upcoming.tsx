
import React from 'react';
import type { UpcomingShow } from '../types';
import { subscribe } from '../lib/subscribe';

// Source: https://her-stories-tour.pages.dev/
const UPCOMING: UpcomingShow[] = [
  { dateLabel: 'Sat, Dec 26, 2026 · 6:00 PM IST', title: 'Her Stories', venue: 'Madhura Kala Niketan', location: 'Kodambakkam, Chennai', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Free entry.' },
  { dateLabel: 'Mon, Dec 28, 2026 · 6:00 PM IST', title: 'Her Stories', venue: 'Medai', location: 'Alwarpet, Chennai', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Free entry.' },
  { dateLabel: 'Wed, Dec 30, 2026 · 6:00 PM IST', title: 'Her Stories', venue: 'Ananya Saketam', location: 'Kottivakkam, Chennai', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Nritya Saketam festival. Free entry.' },
  { dateLabel: 'Mon, Jan 4, 2027 · 8:00 PM IST', title: 'Her Stories', venue: 'Great KV Kathakali Centre', location: 'Fort Kochi, Kochi', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Free entry.' },
  { dateLabel: 'Wed, Jan 6, 2027 · 6:30 PM IST', title: 'Her Stories', venue: 'Isha Utsavam', location: 'Coimbatore', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Free entry.' },
  { dateLabel: 'Thu, Jan 7, 2027 · 7:00 PM IST', title: 'Her Stories', venue: 'Natyachakra', location: 'Pondicherry', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Free entry.' },
  { dateLabel: 'Fri, Jan 8, 2027 · 6:30 PM IST', title: 'Her Stories', venue: 'Kalasindhu', location: 'Banashankari, Bangalore', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Tickets ₹350.', ticketLink: 'https://allevents.in/bangalore/her-stories-by-medha-srigiri-and-swathi-krishnakumar-tickets/80003181958126' },
  { dateLabel: 'Sat, Jan 9, 2027 · 7:30 PM IST', title: 'Her Stories', venue: 'Shoonya', location: 'Lalbagh Road, Bangalore', description: 'A one-hour Kuchipudi–Bharatanatyam duet with Swathi Krishnakumar. Early Bird ₹375, Regular ₹500, Student ₹300.', ticketLink: 'https://urbanaut.app/booking/her-stories-margazhi-india-tour' },
];

// A show stays listed until the end of its day in India.
const isStillOn = (show: UpcomingShow) =>
  Date.now() < Date.parse(`${show.dateLabel.split(' · ')[0].replace(/^\w+, /, '')} 23:59:59 GMT+0530`);

const UpcomingPage: React.FC = () => {
  const shows = UPCOMING.filter(isStillOn);
  const hasShows = shows.length > 0;

  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-3">Calendar</p>
          <h1 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-white">
            Upcoming <span className="italic text-gold-500">Performances</span>
          </h1>
          <p className="mt-4 text-gray-500 dark:text-gray-400 text-base max-w-lg mx-auto">
            Stay updated with Medha's schedule across India and the U.S. Sign up for the newsletter below to be notified of new shows.
          </p>
        </div>

        {hasShows ? (
          <div className="max-w-3xl mx-auto space-y-6">
            {shows.map((show, i) => (
              <div
                key={i}
                className="group flex gap-6 bg-white dark:bg-gray-900 rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-800 hover:border-gold-400 dark:hover:border-gold-600 transition-all duration-300 animate-slide-in-up"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {/* Date badge */}
                <div className="flex-shrink-0 flex flex-col items-center justify-start pt-1">
                  <div className="w-14 h-14 rounded-xl bg-gold-50 dark:bg-gold-900/20 border border-gold-200 dark:border-gold-800 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-gold-500 font-medium mb-1">{show.dateLabel}</p>
                      <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
                        {show.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                        {show.venue} · {show.location}
                      </p>
                    </div>
                    {show.ticketLink && (
                      <a
                        href={show.ticketLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-white text-xs font-medium tracking-widest uppercase rounded-full transition-colors duration-300"
                      >
                        Tickets
                      </a>
                    )}
                  </div>
                  {show.description && (
                    <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm leading-relaxed">
                      {show.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-50 dark:bg-gold-900/20 border border-gold-200 dark:border-gold-800 flex items-center justify-center">
              <svg className="w-7 h-7 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-light text-gray-900 dark:text-white mb-3">
              Stay Tuned
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-base max-w-sm mx-auto leading-relaxed">
              New performances are being planned. Subscribe below to be the first to know when dates are announced.
            </p>
          </div>
        )}

        {/* Newsletter signup strip */}
        <div className="mt-20 max-w-2xl mx-auto bg-gray-950 dark:bg-black rounded-2xl p-8 md:p-10 text-center animate-slide-in-up">
          <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-3">Stay in the Loop</p>
          <h2 className="font-display text-2xl md:text-3xl font-light text-white mb-2">
            Never miss a performance.
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Subscribe to receive show announcements, behind-the-scenes updates, and more.
          </p>
          <NewsletterForm />
        </div>

      </div>
    </div>
  );
};

const NewsletterForm: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [hp, setHp] = React.useState(''); // honeypot
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    const ok = await subscribe({ email, hp });
    setStatus(ok ? 'success' : 'error');
  };

  if (status === 'success') {
    return (
      <div className="text-center py-4">
        <svg className="w-10 h-10 text-gold-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-white font-light">You're subscribed — thank you!</p>
        <p className="text-gray-400 text-sm mt-1">You'll hear from us when new shows are announced.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      {/* Honeypot — hidden from real users; bots that fill it are dropped server-side */}
      <input
        type="text"
        name="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={hp}
        onChange={e => setHp(e.target.value)}
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        placeholder="your@email.com"
        className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-400 transition-colors"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-6 py-3 bg-gold-500 hover:bg-gold-400 disabled:opacity-60 text-white text-sm font-medium tracking-widest uppercase rounded-full transition-colors duration-300 flex-shrink-0"
      >
        {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </button>
    </form>
  );
};

export default UpcomingPage;

import React, { useEffect, useState } from 'react';
import { SHOWS, calendarUrl, isOn, isOver, mapUrl, nextShow, showDay, showTime, showWeekday } from '../data/tour';

export const useNow = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  return now;
};

const Ext: React.FC<{ href: string; label: string; venue: string; className?: string }> = ({ href, label, venue, className }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">{label}<span className="vh"> for {venue}</span></a>
);

const ShowList: React.FC = () => {
  const now = useNow();
  const next = nextShow(now);
  return (
    <ol className="shows">
      {SHOWS.map(s => {
        const over = isOver(s, now);
        const state = isOn(s, now) ? 'On now' : s === next ? 'Next show' : over ? 'Past' : '';
        return (
          <li key={s.start} className={over ? 'show is-over' : s === next ? 'show is-next' : 'show'}>
            <time dateTime={s.start}><strong>{showDay(s)}</strong>{showWeekday(s)}, {showTime(s)}</time>
            <div className="show-place">
              <h3>{s.venue}, {s.city}</h3>
              <p>{[s.area, s.entry].filter(Boolean).join('. ')}</p>
            </div>
            <div className="show-do">
              {state && <span className="show-state">{state}</span>}
              {!over && s.tickets && <Ext className="btn btn-light" href={s.tickets} label="Get tickets" venue={s.venue} />}
              {!over && <Ext href={mapUrl(s)} label="Directions" venue={s.venue} />}
              {!over && <Ext href={calendarUrl(s)} label="Add to calendar" venue={s.venue} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
};
export default ShowList;

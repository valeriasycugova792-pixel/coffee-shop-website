import { useEffect, useState } from 'react';
import { settings } from '../content/index.js';
import './OpenStatus.css';

// Время работы берётся из settings.hours («9:30 – 22:00»), текущий статус считается автоматически
// по времени в Астане (UTC+5), независимо от того, где находится посетитель.
const TIME_ZONE = 'Asia/Almaty';

function parseHours(text) {
  const m = String(text).match(/(\d{1,2}):(\d{2})\D+(\d{1,2}):(\d{2})/);
  if (!m) return null;
  return {
    open: Number(m[1]) * 60 + Number(m[2]),
    close: Number(m[3]) * 60 + Number(m[4]),
    openLabel: `${m[1]}:${m[2]}`,
    closeLabel: `${m[3]}:${m[4]}`,
  };
}

function minutesNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (type) => Number(parts.find((p) => p.type === type)?.value || 0);
  return (get('hour') % 24) * 60 + get('minute');
}

export function getOpenStatus(hoursText = settings.hours, now = minutesNow()) {
  const h = parseHours(hoursText);
  if (!h) return null;
  const isOpen = h.open <= h.close ? now >= h.open && now < h.close : now >= h.open || now < h.close;
  if (!isOpen) return { state: 'closed', text: `Закрыто · откроемся в ${h.openLabel}` };
  const left = h.close - now;
  if (left > 0 && left <= 60) return { state: 'soon', text: `Скоро закроемся · до ${h.closeLabel}` };
  return { state: 'open', text: `Открыто · до ${h.closeLabel}` };
}

// Текущий статус, обновляется раз в полминуты
export function useOpenStatus() {
  const [status, setStatus] = useState(() => getOpenStatus());
  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return status;
}

// Значок «Открыто · до 22:00»: зелёная точка, если открыто; тёплая, если закрыто или скоро закроемся
export default function OpenStatus({ className = '' }) {
  const status = useOpenStatus();
  if (!status) return null;
  return (
    <span className={`open-status open-status--${status.state} ${className}`} role="status">
      <i className="open-status__dot" aria-hidden="true" />
      {status.text}
    </span>
  );
}

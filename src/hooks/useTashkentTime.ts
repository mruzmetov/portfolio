import { useSyncExternalStore } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tashkent',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

/** Toshkent vaqti, 24 soatlik "HH:MM:SS" */
function formatTashkent(date: Date): string {
  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '00';
  return `${get('hour')}:${get('minute')}:${get('second')}`;
}

// Bitta umumiy taymer: sahifadagi barcha soatlar (header, mobil menyu) bir vaqtda yangilanadi.
let current = formatTashkent(new Date());
const listeners = new Set<() => void>();
let timeout: number | undefined;
let interval: number | undefined;

function tick() {
  current = formatTashkent(new Date());
  listeners.forEach((listener) => listener());
}

function start() {
  tick();
  // Soniya chegarasiga moslab boshlaymiz, keyin har soniyada yangilaymiz
  timeout = window.setTimeout(() => {
    tick();
    interval = window.setInterval(tick, 1000);
  }, 1000 - (Date.now() % 1000));
}

function stop() {
  window.clearTimeout(timeout);
  window.clearInterval(interval);
  timeout = undefined;
  interval = undefined;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) start();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
}

const getSnapshot = () => current;
/** Tayyor HTML'da soat noma'lum: brauzer ulangach haqiqiy vaqt chiqadi */
const getServerSnapshot = () => '--:--:--';

/** Asia/Tashkent vaqt zonasidagi joriy vaqt ("14:32:07"), har soniyada yangilanadi. */
export function useTashkentTime(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

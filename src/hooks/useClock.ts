import { useState, useEffect } from 'react';

export function useClock(): string {
  const [clockText, setClockText] = useState<string>('');

  useEffect(() => {
    const tick = () => {
      setClockText(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    tick();
    const intervalId = setInterval(tick, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return clockText;
}

import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export function TimeDisplay() {
  const [time, setTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTime = async () => {
    try {
      const response = await fetch('/api/time');
      if (response.ok) {
        const data = await response.json();
        // WorldTimeAPI returns datetime like "2026-03-12T05:55:20.123456+00:00"
        if (data.datetime) {
          const date = new Date(data.datetime);
          const hours = date.getUTCHours().toString().padStart(2, '0');
          const minutes = date.getUTCMinutes().toString().padStart(2, '0');
          setTime(`${hours}:${minutes}`);
        }
      }
    } catch (error) {
      console.error('Error fetching time:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTime();
    const interval = setInterval(fetchTime, 60000); // Aggiorna ogni minuto
    return () => clearInterval(interval);
  }, []);

  if (loading && !time) return <div className="animate-pulse w-20 h-7 bg-stone-200 rounded-full" />;

  return (
    <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
      <Clock size={14} />
      <span className="text-sm font-bold">{time || '--:--'} UTC</span>
    </div>
  );
}

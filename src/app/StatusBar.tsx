import React, { useState, useEffect } from 'react';
import { View, Text } from '../components/rn';

export const StatusBar: React.FC = () => {
  const [time, setTime] = useState('11:30');

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    }
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '28px',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: '20px',
        paddingRight: '20px',
        zIndex: 50,
        pointerEvents: 'none',
        userSelect: 'none',
      }}
      accessibilityLabel="Android system status bar"
    >
      {/* Time on left of punch-hole */}
      <Text
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '13px',
          fontWeight: 600,
          color: 'var(--color-on-surface)',
          letterSpacing: '-0.02em',
        }}
      >
        {time}
      </Text>

      {/* Signal, Wi-Fi, and Battery Icons on right */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '6px' }}>
        {/* Cellular 4 bars */}
        <svg width="15" height="13" viewBox="0 0 15 13" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0.5" y="9.5" width="2" height="3" rx="0.5" fill="currentColor" />
          <rect x="4" y="7" width="2" height="5.5" rx="0.5" fill="currentColor" />
          <rect x="7.5" y="4.5" width="2" height="8" rx="0.5" fill="currentColor" />
          <rect x="11" y="2" width="2" height="10.5" rx="0.5" fill="currentColor" />
        </svg>

        {/* Wi-Fi Icon */}
        <svg width="15" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" fill="currentColor"/>
          <path d="M4.5 7.5a4.95 4.95 0 017 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M2 5a8.48 8.48 0 0112 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>

        {/* Battery Icon with 95% charge */}
        <svg width="18" height="10" viewBox="0 0 20 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0.75" y="0.75" width="16" height="9.5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2.5" y="2.5" width="12" height="6" rx="1.5" fill="currentColor" />
          <path d="M18.5 3.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </View>
    </View>
  );
};

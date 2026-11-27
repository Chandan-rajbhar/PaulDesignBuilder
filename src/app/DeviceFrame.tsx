import React, { useRef } from 'react';
import { useViewportMode } from '../hooks/useViewportMode';
import { useFrameScale } from '../hooks/useFrameScale';
import { deviceConfig } from '../config/device';
import { GestureBar } from './GestureBar';

interface DeviceFrameProps {
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  const { mode } = useViewportMode();
  const frameContainerRef = useRef<HTMLDivElement>(null);
  const scale = useFrameScale(frameContainerRef);

  // MOBILE (<600px): True full-screen, no outer margins, 100dvh
  if (mode === 'mobile') {
    return (
      <div
        style={{
          width: '100%',
          height: '100dvh',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-surface)',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        {children}
      </div>
    );
  }

  // TABLET (600-1023px): No frame, centered container max-width 560px
  if (mode === 'tablet') {
    return (
      <div
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#e8ebf0',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '560px',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: 'var(--color-surface)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  // DESKTOP (>= 1024px): Redmi 12 5G frame scaled to fit viewport
  const { logicalWidth, logicalHeight, bezel, deviceCornerRadius, screenCornerRadius, frameColors } = deviceConfig;

  const totalFrameWidth = logicalWidth + bezel.side * 2;
  const totalFrameHeight = logicalHeight + bezel.top + bezel.bottom;

  return (
    <div
      ref={frameContainerRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#e6e9ee',
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
      }}
      role="region"
      aria-label="Redmi 12 5G Device Mockup"
    >
      {/* Outer Scaled Wrapper */}
      <div
        style={{
          width: `${totalFrameWidth}px`,
          height: `${totalFrameHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {/* Right-edge Hardware Buttons (Volume & Power) */}
        {/* Volume Rocker */}
        <div
          style={{
            position: 'absolute',
            right: '-3.5px',
            top: '190px',
            width: '4px',
            height: '84px',
            backgroundColor: frameColors.bezelHighlight,
            borderTopRightRadius: '3px',
            borderBottomRightRadius: '3px',
            boxShadow: 'inset -1px 0 1px rgba(255,255,255,0.15)',
            zIndex: 1,
          }}
          aria-hidden="true"
        />

        {/* Power / Fingerprint Button */}
        <div
          style={{
            position: 'absolute',
            right: '-3.5px',
            top: '300px',
            width: '4px',
            height: '52px',
            backgroundColor: frameColors.bezelHighlight,
            borderTopRightRadius: '3px',
            borderBottomRightRadius: '3px',
            boxShadow: 'inset -1px 0 1px rgba(255,255,255,0.15)',
            zIndex: 1,
          }}
          aria-hidden="true"
        />

        {/* Phone Physical Body (Redmi 12 5G chassis) */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: frameColors.body,
            borderRadius: `${deviceCornerRadius}px`,
            padding: `${bezel.top}px ${bezel.side}px ${bezel.bottom}px ${bezel.side}px`,
            boxShadow: frameColors.shadow,
            border: `1.5px solid ${frameColors.bezelHighlight}`,
            position: 'relative',
            display: 'flex',
            boxSizing: 'border-box',
          }}
        >
          {/* Active Screen Container (Strict Containment Rules) */}
          <div
            id="mobile-screen-container"
            style={{
              width: `${logicalWidth}px`,
              height: `${logicalHeight}px`,
              borderRadius: `${screenCornerRadius}px`,
              overflow: 'hidden',
              position: 'relative',
              backgroundColor: 'var(--color-surface)',
              isolation: 'isolate',
              transform: 'translateZ(0)',
              contain: 'layout paint',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
            }}
          >
            {/* App Viewport / Screen Content */}
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {children}
            </div>

            {/* Android System Bottom Gesture Pill */}
            <GestureBar />
          </div>
        </div>
      </div>
    </div>
  );
};

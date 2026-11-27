import React, { useState, useRef } from 'react';
import { View, Text, Pressable } from '../rn';
import { ChevronsLeftRight, MapPin } from 'lucide-react';

export interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title?: string;
  subtitle?: string;
  location?: string;
  onDetailsPress?: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  title,
  subtitle,
  location,
  onDetailsPress,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(prev - 5, 0));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(prev + 5, 100));
    }
  };

  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        padding: '16px',
        gap: '12px',
        overflow: 'hidden',
      }}
    >
      {(title || location || onDetailsPress) && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <View style={{ gap: '2px', flex: 1, minWidth: 0 }}>
            {location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} color="var(--color-secondary, #7b5733)" />
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-secondary, #7b5733)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {location}
                </span>
              </div>
            )}
            {title && (
              <Text
                as="h3"
                numberOfLines={1}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '17px',
                  lineHeight: '22px',
                  fontWeight: 600,
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                {title}
              </Text>
            )}
          </View>

          {onDetailsPress && (
            <Pressable
              onPress={onDetailsPress}
              accessibilityRole="button"
              accessibilityLabel={`View full details for ${title || 'project'}`}
              style={({ hovered, pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 12px',
                borderRadius: '9999px',
                backgroundColor: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
                color: '#ffffff',
                cursor: 'pointer',
                flexShrink: 0,
                transform: pressed ? 'scale(0.96)' : 'none',
                transition: 'all 0.15s ease',
              })}
            >
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                Details
              </Text>
            </Pressable>
          )}
        </View>
      )}

      {subtitle && (
        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            color: 'var(--color-on-surface-variant, #414944)',
          }}
        >
          {subtitle}
        </Text>
      )}

      {/* Interactive Comparison Window */}
      <div
        ref={containerRef}
        role="slider"
        aria-label="Before and after comparison"
        aria-valuenow={Math.round(sliderPosition)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onClick={(e) => handleMove(e.clientX)}
        style={{
          position: 'relative',
          width: '100%',
          height: '240px',
          borderRadius: '12px',
          overflow: 'hidden',
          cursor: 'ew-resize',
          userSelect: 'none',
          boxSizing: 'border-box',
          backgroundColor: '#dae3f4',
          touchAction: 'none',
        }}
      >
        {/* After Image (Background layer) */}
        <img
          src={afterImage}
          alt="After renovation completion"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
          }}
        />

        {/* After Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            padding: '3px 9px',
            borderRadius: '9999px',
            backgroundColor: 'rgba(38, 83, 67, 0.85)',
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            backdropFilter: 'blur(4px)',
            pointerEvents: 'none',
          }}
        >
          AFTER
        </div>

        {/* Before Image (Clipped layer) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: `${sliderPosition}%`,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          <img
            src={beforeImage}
            alt="Before renovation state"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: containerRef.current ? `${containerRef.current.clientWidth}px` : '360px',
              height: '100%',
              maxWidth: 'none',
              objectFit: 'cover',
            }}
          />

          {/* Before Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '10px',
              padding: '3px 9px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(40, 49, 61, 0.85)',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              backdropFilter: 'blur(4px)',
            }}
          >
            BEFORE
          </div>
        </div>

        {/* Center Vertical Divider Line & Handle */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPosition}%`,
            width: '2px',
            backgroundColor: '#ffffff',
            boxShadow: '0 0 6px rgba(0, 0, 0, 0.4)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary, #3F6B5A)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
              border: '2px solid #ffffff',
            }}
          >
            <ChevronsLeftRight size={16} />
          </div>
        </div>
      </div>
    </View>
  );
};

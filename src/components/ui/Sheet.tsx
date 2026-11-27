import React, { useEffect, useRef } from 'react';
import { View, Pressable, Text } from '../rn';
import { X } from 'lucide-react';

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
  maxHeight?: string;
}

export const Sheet: React.FC<SheetProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  badge,
  children,
  maxHeight = '88%',
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    /* Strict containment: Positioned absolute inside the mobile screen container */
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(19, 28, 40, 0.45)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        animation: 'sheet-fade-in 0.2s ease-out',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Bottom sheet dialog'}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <style>{`
        @keyframes sheet-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes sheet-slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>

      {/* Sheet Container */}
      <div
        ref={sheetRef}
        style={{
          width: '100%',
          maxHeight,
          backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
          borderTopLeftRadius: 'var(--radius-sheet, 28px)',
          borderTopRightRadius: 'var(--radius-sheet, 28px)',
          boxShadow: 'var(--shadow-modal)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'sheet-slide-up 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
          boxSizing: 'border-box',
          paddingBottom: 'calc(var(--safe-bottom, 24px) + 8px)',
        }}
      >
        {/* Grab Handle */}
        <div
          style={{
            width: '44px',
            height: '5px',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-outline-variant, #c0c8c3)',
            margin: '12px auto 6px auto',
            flexShrink: 0,
          }}
        />

        {/* Sheet Header */}
        <div
          style={{
            padding: '10px 20px 14px 20px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--color-border-delicate, #e2e0d8)',
            flexShrink: 0,
          }}
        >
          <View style={{ minWidth: 0, flex: 1, paddingRight: '12px' }}>
            {badge && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-primary, #3F6B5A)',
                  letterSpacing: '0.06em',
                  marginBottom: '2px',
                  display: 'inline-block',
                }}
              >
                {badge}
              </span>
            )}
            {title && (
              <Text
                as="h2"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '22px',
                  lineHeight: '28px',
                  fontWeight: 600,
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                {title}
              </Text>
            )}
            {subtitle && (
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  color: 'var(--color-on-surface-variant, #414944)',
                  marginTop: '2px',
                }}
              >
                {subtitle}
              </Text>
            )}
          </View>

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close dialog"
            style={({ pressed, hovered }) => ({
              width: '36px',
              height: '36px',
              borderRadius: '9999px',
              backgroundColor: hovered ? 'var(--color-surface-container, #e5eeff)' : 'var(--color-surface-container-low, #eff4ff)',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-on-surface-variant, #414944)',
              transform: pressed ? 'scale(0.92)' : 'none',
              cursor: 'pointer',
              flexShrink: 0,
            })}
          >
            <X size={18} />
          </Pressable>
        </div>

        {/* Scrollable Sheet Content Area */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px 20px',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect } from 'react';
import { View, Text } from '../rn';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose?: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  onClose,
  duration = 4000,
}) => {
  useEffect(() => {
    if (duration > 0 && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const getStyle = () => {
    switch (type) {
      case 'success':
        return {
          bg: '#1e382b',
          text: '#ffffff',
          icon: <CheckCircle2 size={18} color="#a2d1bc" />,
        };
      case 'error':
        return {
          bg: '#541212',
          text: '#ffffff',
          icon: <AlertCircle size={18} color="#ffdad6" />,
        };
      case 'info':
      default:
        return {
          bg: 'var(--color-inverse-surface, #28313d)',
          text: 'var(--color-inverse-on-surface, #eaf1ff)',
          icon: <Info size={18} color="#a2d1bc" />,
        };
    }
  };

  const style = getStyle();

  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(var(--safe-top, 44px) + 8px)',
        left: '16px',
        right: '16px',
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        backgroundColor: style.bg,
        color: style.text,
        padding: '12px 16px',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-lg)',
        animation: 'toast-slide-down 0.25s ease-out',
        boxSizing: 'border-box',
      }}
      role="alert"
    >
      <style>{`
        @keyframes toast-slide-down {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
        {style.icon}
        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            lineHeight: '18px',
            color: 'inherit',
            fontWeight: 500,
          }}
        >
          {message}
        </Text>
      </View>

      {onClose && (
        <button
          onClick={onClose}
          aria-label="Close notification"
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            padding: '2px',
            opacity: 0.8,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

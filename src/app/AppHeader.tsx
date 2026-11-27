import React from 'react';
import { View, Text, Pressable } from '../components/rn';
import { useNavigate, useLocation } from 'react-router-dom';
import { brandConfig } from '../config/brand';
import { Compass, PhoneCall, User } from 'lucide-react';

export const AppHeader: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isProfileActive = location.pathname === '/profile';

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        left: 0,
        right: 0,
        height: '56px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backgroundColor: 'rgba(248, 249, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--color-border-delicate, #e2e0d8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 30,
        flexShrink: 0,
        boxSizing: 'border-box',
      }}
    >
      {/* Brand Monogram & Logo Mark */}
      <Pressable
        onPress={() => navigate('/')}
        accessibilityRole="link"
        accessibilityLabel="Paul Design Builders Home"
        style={{ flexDirection: 'row', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
      >
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            backgroundColor: 'var(--color-primary, #3F6B5A)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            flexShrink: 0,
          }}
        >
          <Compass size={20} />
        </div>
        <View>
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              fontWeight: 700,
              color: 'var(--color-on-surface, #131c28)',
              lineHeight: '18px',
            }}
          >
            {brandConfig.name}
          </Text>
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--color-secondary, #7b5733)',
            }}
          >
            Chicagoland
          </Text>
        </View>
      </Pressable>

      {/* Action Controls: Phone Button & Profile Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {brandConfig.phone && (
          <a
            href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
            aria-label="Direct phone line"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-primary, #3F6B5A)',
              textDecoration: 'none',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxSizing: 'border-box',
            }}
          >
            <PhoneCall size={17} />
          </a>
        )}

        <Pressable
          onPress={() => navigate('/profile')}
          accessibilityRole="button"
          accessibilityLabel="Client profile"
          style={({ pressed, hovered }) => ({
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: isProfileActive
              ? 'var(--color-primary, #3F6B5A)'
              : hovered
              ? 'var(--color-surface-container, #e2eaf8)'
              : 'var(--color-surface-container-low, #eff4ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isProfileActive
              ? '#ffffff'
              : 'var(--color-primary, #3F6B5A)',
            border: isProfileActive
              ? '1px solid var(--color-primary, #3F6B5A)'
              : '1px solid var(--color-border-delicate, #e2e0d8)',
            transform: pressed ? 'scale(0.95)' : 'none',
            transition: 'all 0.15s ease',
            cursor: 'pointer',
            boxSizing: 'border-box',
          })}
        >
          <User size={18} />
        </Pressable>
      </div>
    </header>
  );
};

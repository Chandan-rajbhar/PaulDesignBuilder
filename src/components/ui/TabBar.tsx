import React from 'react';
import { Text, Pressable } from '../rn';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, Layers, MoreHorizontal, Plus } from 'lucide-react';

export interface TabBarProps {
  onRequestConsultation: () => void;
}

export const TabBar: React.FC<TabBarProps> = ({ onRequestConsultation }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;

  const tabs = [
    {
      id: 'home',
      label: 'Home',
      path: '/',
      icon: Home,
      isActive: currentPath === '/',
    },
    {
      id: 'services',
      label: 'Services',
      path: '/services',
      icon: Compass,
      isActive: currentPath.startsWith('/services'),
    },
    {
      id: 'center-action',
      label: 'Request',
      isCenter: true,
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      path: '/portfolio',
      icon: Layers,
      isActive: currentPath.startsWith('/portfolio'),
    },
    {
      id: 'more',
      label: 'More',
      path: '/more',
      icon: MoreHorizontal,
      isActive: currentPath === '/more' || currentPath === '/about' || currentPath === '/contact' || currentPath === '/profile',
    },
  ];

  return (
    /* Strict Containment: Positioned absolute inside the mobile screen container */
    <nav
      aria-label="App Navigation Dock"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 'var(--tab-bar-height, 68px)',
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid var(--color-border-delicate, #e2e0d8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingLeft: '12px',
        paddingRight: '12px',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        boxShadow: 'var(--shadow-dock)',
        zIndex: 40,
        boxSizing: 'border-box',
      }}
    >
      {tabs.map((tab) => {
        if (tab.isCenter) {
          return (
            <div
              key="center-action"
              style={{
                position: 'relative',
                top: '-14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 5,
              }}
            >
              <Pressable
                onPress={onRequestConsultation}
                accessibilityRole="button"
                accessibilityLabel="Request a consultation"
                style={({ pressed, hovered }) => ({
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary, #3F6B5A)',
                  color: '#ffffff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: hovered
                    ? '0 6px 18px rgba(63, 107, 90, 0.45)'
                    : '0 4px 14px rgba(63, 107, 90, 0.35)',
                  transform: pressed ? 'scale(0.92)' : 'none',
                  transition: 'all 0.18s ease',
                  border: '3px solid #ffffff',
                })}
              >
                <Plus size={26} strokeWidth={2.5} />
              </Pressable>
            </div>
          );
        }

        const Icon = tab.icon!;
        const active = tab.isActive;

        return (
          <Pressable
            key={tab.id}
            onPress={() => navigate(tab.path!)}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            aria-current={active ? 'page' : undefined}
            style={({ pressed, hovered }) => ({
              flex: 1,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              color: active
                ? 'var(--color-primary, #3F6B5A)'
                : hovered
                ? 'var(--color-on-surface, #131c28)'
                : 'var(--color-outline, #717974)',
              transform: pressed ? 'scale(0.94)' : 'none',
              transition: 'color 0.15s ease',
              cursor: 'pointer',
            })}
          >
            <Icon
              size={22}
              strokeWidth={active ? 2.3 : 1.75}
              fill={active && tab.id === 'home' ? 'var(--color-primary, #3F6B5A)' : 'none'}
            />
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: active ? 600 : 500,
                color: 'inherit',
                letterSpacing: '-0.01em',
              }}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </nav>
  );
};

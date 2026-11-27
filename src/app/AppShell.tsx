import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DeviceFrame } from './DeviceFrame';
import { TabBar } from '../components/ui';
import { QuickActionsSheet } from './QuickActionsSheet';

export const AppShell: React.FC = () => {
  const location = useLocation();
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

  // Top-level routes where the floating bottom tab bar is visible per prompt:
  // "the tab bar shows on top-level routes only"
  const isTopLevelRoute =
    location.pathname === '/' ||
    location.pathname === '/services' ||
    location.pathname === '/portfolio' ||
    location.pathname === '/more' ||
    location.pathname === '/about' ||
    location.pathname === '/contact';

  // Do not show tab bar on Welcome, 404, or deep detail routes
  const hideTabBar =
    location.pathname === '/welcome' ||
    location.pathname.startsWith('/services/') ||
    location.pathname.startsWith('/portfolio/') ||
    location.pathname === '/404';

  const showTabBar = isTopLevelRoute && !hideTabBar;

  return (
    <DeviceFrame>
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: 'var(--color-surface, #f8f9ff)',
        }}
      >
        {/* Active Screen Outlet */}
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <Outlet />
        </div>

        {/* Floating Bottom Tab Bar with Center Action Button (Module 1) */}
        {showTabBar && (
          <TabBar onRequestConsultation={() => setIsQuickActionsOpen(true)} />
        )}

        {/* In-Frame Quick Actions Bottom Sheet (Positioned absolute inside screen container) */}
        <QuickActionsSheet
          isOpen={isQuickActionsOpen}
          onClose={() => setIsQuickActionsOpen(false)}
        />
      </div>
    </DeviceFrame>
  );
};

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { DeviceFrame } from './DeviceFrame';
import { TabBar } from '../components/ui';
import { QuickActionsSheet } from './QuickActionsSheet';
import { AppHeader } from './AppHeader';

export const AppShell: React.FC = () => {
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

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
        {/* Global App Header on Every Screen */}
        <AppHeader />

        {/* Active Screen Outlet */}
        <div
          style={{
            width: '100%',
            flex: 1,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <Outlet />
        </div>

        {/* Floating Bottom Tab Bar on Every Screen */}
        <TabBar onRequestConsultation={() => setIsQuickActionsOpen(true)} />

        {/* In-Frame Quick Actions Bottom Sheet */}
        <QuickActionsSheet
          isOpen={isQuickActionsOpen}
          onClose={() => setIsQuickActionsOpen(false)}
        />
      </div>
    </DeviceFrame>
  );
};

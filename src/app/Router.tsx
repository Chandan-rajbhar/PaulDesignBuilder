import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './AppShell';
import { Skeleton } from '../components/ui';

// Lazy-loaded route screens per prompt technical requirements
const WelcomeScreen = lazy(() => import('../screens/WelcomeScreen').then(m => ({ default: m.WelcomeScreen })));
const HomeScreen = lazy(() => import('../screens/HomeScreen').then(m => ({ default: m.HomeScreen })));
const AboutScreen = lazy(() => import('../screens/AboutScreen').then(m => ({ default: m.AboutScreen })));
const TeamScreen = lazy(() => import('../screens/TeamScreen').then(m => ({ default: m.TeamScreen })));
const ServicesScreen = lazy(() => import('../screens/ServicesScreen').then(m => ({ default: m.ServicesScreen })));
const ServiceDetailScreen = lazy(() => import('../screens/ServiceDetailScreen').then(m => ({ default: m.ServiceDetailScreen })));
const PortfolioScreen = lazy(() => import('../screens/PortfolioScreen').then(m => ({ default: m.PortfolioScreen })));
const ProjectDetailScreen = lazy(() => import('../screens/ProjectDetailScreen').then(m => ({ default: m.ProjectDetailScreen })));
const ContactScreen = lazy(() => import('../screens/ContactScreen').then(m => ({ default: m.ContactScreen })));
const MoreScreen = lazy(() => import('../screens/MoreScreen').then(m => ({ default: m.MoreScreen })));
const ProfileScreen = lazy(() => import('../screens/ProfileScreen').then(m => ({ default: m.ProfileScreen })));
const FaqsScreen = lazy(() => import('../screens/FaqsScreen').then(m => ({ default: m.FaqsScreen })));
const NotFoundScreen = lazy(() => import('../screens/NotFoundScreen').then(m => ({ default: m.NotFoundScreen })));

// Loading Suspense Fallback
const ScreenFallback = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      padding: '20px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      boxSizing: 'border-box',
    }}
  >
    <Skeleton height="36px" width="60%" radius="12px" />
    <Skeleton height="200px" radius="16px" />
    <Skeleton height="24px" width="85%" radius="8px" />
    <Skeleton height="80px" radius="12px" />
    <Skeleton height="80px" radius="12px" />
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <HomeScreen />
          </Suspense>
        ),
      },
      {
        path: 'welcome',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <WelcomeScreen />
          </Suspense>
        ),
      },
      {
        path: 'about',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <AboutScreen />
          </Suspense>
        ),
      },
      {
        path: 'team',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <TeamScreen />
          </Suspense>
        ),
      },
      {
        path: 'services',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <ServicesScreen />
          </Suspense>
        ),
      },
      {
        path: 'services/:slug',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <ServiceDetailScreen />
          </Suspense>
        ),
      },
      {
        path: 'portfolio',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <PortfolioScreen />
          </Suspense>
        ),
      },
      {
        path: 'portfolio/:projectSlug',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <ProjectDetailScreen />
          </Suspense>
        ),
      },
      {
        path: 'contact',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <ContactScreen />
          </Suspense>
        ),
      },
      {
        path: 'more',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <MoreScreen />
          </Suspense>
        ),
      },
      {
        path: 'profile',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <ProfileScreen />
          </Suspense>
        ),
      },
      {
        path: 'faqs',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <FaqsScreen />
          </Suspense>
        ),
      },
      {
        path: '404',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <NotFoundScreen />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<ScreenFallback />}>
            <NotFoundScreen />
          </Suspense>
        ),
      },
    ],
  },
]);

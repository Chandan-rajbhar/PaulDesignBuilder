import React, { useState } from 'react';
import { Text } from '../components/rn';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { servicesData } from '../data/services';
import { ServiceCard, Chip } from '../components/ui';

export const ServicesScreen: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'design' | 'build' | 'renovate' | 'real-estate'>('all');

  useDocumentHead({
    title: "Services",
    description: "Explore custom home building, architectural drafting, historic renovations, and construction consulting across Chicagoland.",
    canonicalPath: "/services",
  });

  const enabledServices = servicesData.filter((s) => s.enabled);

  const filteredServices = enabledServices.filter((s) => {
    if (filter === 'all') return true;
    if (filter === 'design') {
      return (
        s.slug.includes('architectural') ||
        s.slug.includes('consulting') ||
        s.slug.includes('accessible')
      );
    }
    if (filter === 'build') {
      return s.slug.includes('custom-home') || s.slug.includes('custom-built');
    }
    if (filter === 'renovate') {
      return s.slug.includes('renovation') || s.slug.includes('remodeling');
    }
    if (filter === 'real-estate') {
      return s.slug.includes('real-estate');
    }
    return true;
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-surface, #f8f9ff)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Main Scroll Content */}
      <main
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingTop: '16px',
          paddingBottom: 'calc(var(--tab-bar-height, 68px) + 16px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {/* Section Heading */}
        <section style={{ padding: '0 16px' }}>
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--color-secondary, #7b5733)',
              letterSpacing: '0.05em',
            }}
          >
            EXPERTISE & CRAFT
          </Text>
        </section>

        {/* Filter Chips */}
        <section
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingLeft: '16px',
            paddingRight: '16px',
            scrollbarWidth: 'none',
          }}
        >
          <Chip
            label={`All Services (${enabledServices.length})`}
            active={filter === 'all'}
            onPress={() => setFilter('all')}
          />
          <Chip
            label="Design & Advisory"
            active={filter === 'design'}
            onPress={() => setFilter('design')}
          />
          <Chip
            label="Ground-Up Builds"
            active={filter === 'build'}
            onPress={() => setFilter('build')}
          />
          <Chip
            label="Renovations & Remodels"
            active={filter === 'renovate'}
            onPress={() => setFilter('renovate')}
          />
          <Chip
            label="Real Estate"
            active={filter === 'real-estate'}
            onPress={() => setFilter('real-estate')}
          />
        </section>

        {/* Two Cards In A Line (2-Column Grid) */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
            }}
          >
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                title={service.title}
                badge={service.badge}
                tagline={service.tagline}
                image={service.heroImage}
                variant="grid"
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

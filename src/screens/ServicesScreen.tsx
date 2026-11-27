import React, { useState } from 'react';
import { Text } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { servicesData } from '../data/services';
import { brandConfig } from '../config/brand';
import { ServiceCard, Chip, Button } from '../components/ui';
import { PhoneCall, Calendar } from 'lucide-react';

export const ServicesScreen: React.FC = () => {
  const navigate = useNavigate();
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
      {/* Top Header */}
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
        }}
      >
        <div>
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            Our Services
          </Text>
        </div>

        {brandConfig.phone && (
          <a
            href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '9999px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              color: 'var(--color-primary, #3F6B5A)',
              fontSize: '12px',
              fontWeight: 600,
              textDecoration: 'none',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
            }}
          >
            <PhoneCall size={14} />
            <span>Speak to Builder</span>
          </a>
        )}
      </header>

      {/* Main Scroll Content */}
      <main
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingTop: '16px',
          paddingBottom: 'calc(var(--tab-bar-height, 68px) + var(--safe-bottom, 24px) + 32px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {/* Section Heading */}
        <section style={{ padding: '0 16px' }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--color-secondary, #7b5733)',
              letterSpacing: '0.06em',
            }}
          >
            Expertise & Craft
          </span>
          <Text
            as="h2"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '22px',
              lineHeight: '28px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
              marginTop: '4px',
            }}
          >
            Architectural Design & Custom Building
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

        {/* Two Cards In A Line (2-Column Grid) without unnecessary content */}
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

        {/* BOTTOM CONSULTATION CTA */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '20px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--color-secondary, #7b5733)',
                letterSpacing: '0.06em',
              }}
            >
              Not sure which discipline fits your property?
            </span>
            <Text
              as="h3"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
              }}
            >
              Let's Discuss Feasibility
            </Text>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: '19px',
                color: 'var(--color-on-surface-variant, #414944)',
                maxWidth: '320px',
              }}
            >
              Schedule a site review or studio meeting with our builder team to review property zoning and scopes.
            </Text>
            <Button
              variant="primary"
              fullWidth
              onPress={() => navigate('/contact')}
              icon={<Calendar size={18} />}
            >
              Request a Free Consultation
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

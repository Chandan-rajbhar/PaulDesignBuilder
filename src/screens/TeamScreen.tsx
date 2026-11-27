import React from 'react';
import { Text } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { IconButton, TeamCard, Button } from '../components/ui';
import { teamMembers } from '../data/team';
import { ArrowLeft, Users, ArrowRight } from 'lucide-react';

export const TeamScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "Meet the Team",
    description: "Meet the trusted builders, architectural designers, and home specialists behind Paul Design Builders.",
    canonicalPath: "/team",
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
      {/* Sub-Navigation Bar */}
      <div
        style={{
          height: '48px',
          paddingLeft: '12px',
          paddingRight: '12px',
          backgroundColor: 'var(--color-surface, #f8f9ff)',
          borderBottom: '1px solid var(--color-border-delicate, #e2e0d8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconButton
            icon={<ArrowLeft size={18} />}
            accessibilityLabel="Back to previous screen"
            onPress={() => navigate(-1)}
            size={36}
          />
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            Meet the Team
          </Text>
        </div>
      </div>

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
          gap: '20px',
        }}
      >
        {/* Intro Header */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Users size={16} color="var(--color-primary, #3F6B5A)" />
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-secondary, #7b5733)',
                  letterSpacing: '0.06em',
                }}
              >
                Our Trusted Home Builders
              </span>
            </div>

            <Text
              as="h2"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 700,
                color: 'var(--color-on-surface, #131c28)',
                lineHeight: '26px',
              }}
            >
              Dedicated Craftsmanship & Personalized Guidance
            </Text>

            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: '20px',
                color: 'var(--color-on-surface-variant, #414944)',
                marginTop: '4px',
              }}
            >
              Our reputation is built on a commitment to listening closely to our clients' needs and providing personalized solutions that reflect their unique style and lifestyle.
            </Text>
          </div>
        </section>

        {/* Team Members List */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--color-secondary, #7b5733)',
              letterSpacing: '0.06em',
              paddingLeft: '2px',
            }}
          >
            Leadership & Specialists
          </span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
              }}
            >
              Ready to work with our team?
            </Text>
            <Button
              variant="primary"
              fullWidth
              onPress={() => navigate('/contact')}
              trailingIcon={<ArrowRight size={16} />}
            >
              Contact Us Today
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

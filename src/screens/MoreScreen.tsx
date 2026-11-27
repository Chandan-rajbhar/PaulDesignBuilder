import React from 'react';
import { Text } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { ListItem } from '../components/ui';
import {
  Compass,
  Building2,
  Users,
  HelpCircle,
  MapPin,
  Calendar,
  Mail,
  PhoneCall,
  CheckCircle,
} from 'lucide-react';

export const MoreScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "More",
    description: "Explore company background, leadership, frequently asked questions, service areas, and direct contact options for Paul Design Builders.",
    canonicalPath: "/more",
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
      {/* Top Header Bar */}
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
        <Text
          as="h1"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
          }}
        >
          More Menu
        </Text>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary, #3F6B5A)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
          }}
        >
          <Compass size={18} />
        </div>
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
          gap: '20px',
        }}
      >
        {/* 1. Builder Profile Card */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '16px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                backgroundColor: 'var(--color-primary, #3F6B5A)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <Compass size={28} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Text
                  as="h2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--color-on-surface, #131c28)',
                  }}
                >
                  {brandConfig.name}
                </Text>
                <CheckCircle size={16} color="var(--color-primary, #3F6B5A)" />
              </div>
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  color: 'var(--color-on-surface-variant, #414944)',
                  marginTop: '1px',
                }}
              >
                {brandConfig.shortTagline}
              </Text>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  color: 'var(--color-primary, #3F6B5A)',
                  fontSize: '11px',
                  fontWeight: 600,
                  marginTop: '8px',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary, #3F6B5A)',
                  }}
                />
                <span>Consultations Open</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Main Navigation List */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--color-outline, #717974)',
              letterSpacing: '0.06em',
              paddingLeft: '4px',
            }}
          >
            Explore & Connect
          </span>

          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <ListItem
              icon={<Building2 size={20} />}
              title="About Us"
              onPress={() => navigate('/about')}
            />
            <div style={{ height: '1px', backgroundColor: 'var(--color-border-delicate, #e2e0d8)' }} />
            <ListItem
              icon={<Users size={20} />}
              title="Meet the Team"
              onPress={() => navigate('/about#team')}
            />
            <div style={{ height: '1px', backgroundColor: 'var(--color-border-delicate, #e2e0d8)' }} />
            <ListItem
              icon={<HelpCircle size={20} />}
              title="Frequently Asked Questions"
              onPress={() => navigate('/faqs')}
            />
            <div style={{ height: '1px', backgroundColor: 'var(--color-border-delicate, #e2e0d8)' }} />
            <ListItem
              icon={<MapPin size={20} />}
              title="Chicagoland Service Areas"
              onPress={() => navigate('/contact')}
            />
            <div style={{ height: '1px', backgroundColor: 'var(--color-border-delicate, #e2e0d8)' }} />
            <ListItem
              icon={<Calendar size={20} />}
              title="Contact & Consultation"
              onPress={() => navigate('/contact')}
            />
          </div>
        </section>

        {/* 3. Quick Contact Action Buttons */}
        <section
          style={{
            padding: '0 16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
          }}
        >
          {brandConfig.phone && (
            <a
              href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
              style={{
                backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                borderRadius: 'var(--radius-card, 16px)',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
                padding: '16px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-fixed, #bdedd7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-on-primary-fixed, #002116)',
                }}
              >
                <PhoneCall size={20} />
              </div>
              <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                Call Us
              </Text>
              <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-outline, #717974)' }}>
                {brandConfig.phone}
              </Text>
            </a>
          )}

          {brandConfig.email && (
            <a
              href={`mailto:${brandConfig.email}`}
              style={{
                backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                borderRadius: 'var(--radius-card, 16px)',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
                padding: '16px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-secondary-container, #fecea1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-on-secondary-container, #795632)',
                }}
              >
                <Mail size={20} />
              </div>
              <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                Email Studio
              </Text>
              <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-outline, #717974)' }}>
                Inquiries & Plans
              </Text>
            </a>
          )}
        </section>

        {/* 4. Comprehensive App Footer Equivalent */}
        <footer style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: 'var(--radius-card, 16px)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div>
              <Text
                as="h3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                {brandConfig.name}
              </Text>
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  lineHeight: '18px',
                  color: 'var(--color-on-surface-variant, #414944)',
                  marginTop: '4px',
                }}
              >
                Architecture & custom homes across Chicagoland.
              </Text>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--color-border-delicate, #e2e0d8)',
                paddingTop: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-outline, #717974)' }}>
                © {new Date().getFullYear()} {brandConfig.name}
              </Text>
              <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-primary, #3F6B5A)', fontWeight: 600 }}>
                Licensed & Insured
              </Text>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

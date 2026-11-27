import React from 'react';
import { Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { ListItem } from '../components/ui';
import {
  User,
  LogOut,
  Building2,
  Users,
  HelpCircle,
  MapPin,
  Calendar,
  Mail,
  PhoneCall,
  CheckCircle,
  ChevronRight,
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
        {/* 1. User Profile Card */}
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
              gap: '14px',
            }}
          >
            {/* Profile Info Row - Clickable to open Profile */}
            <Pressable
              onPress={() => navigate('/profile')}
              accessibilityRole="button"
              accessibilityLabel="Open client profile"
              style={({ pressed }) => ({
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '14px',
                cursor: 'pointer',
                opacity: pressed ? 0.85 : 1,
                transition: 'opacity 0.15s ease',
              })}
            >
              {/* User Avatar */}
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary, #3F6B5A)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  flexShrink: 0,
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <User size={26} />
              </div>

              {/* User Name & Details */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Text
                    as="h2"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '17px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Alexander Wright
                  </Text>
                  <CheckCircle size={15} color="var(--color-primary, #3F6B5A)" />
                </div>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    color: 'var(--color-on-surface-variant, #414944)',
                    marginTop: '2px',
                  }}
                >
                  client@pauldesignbuilders.com
                </Text>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                    color: 'var(--color-primary, #3F6B5A)',
                    fontSize: '10.5px',
                    fontWeight: 600,
                    marginTop: '6px',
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
                  <span>Active Client Portal</span>
                </div>
              </div>

              <ChevronRight size={18} color="var(--color-outline, #717974)" />
            </Pressable>

            {/* Card Action Row with View Profile and Logout Button */}
            <div
              style={{
                borderTop: '1px solid var(--color-border-delicate, #e2e0d8)',
                paddingTop: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Pressable
                onPress={() => navigate('/profile')}
                accessibilityRole="button"
                accessibilityLabel="View full profile"
                style={({ hovered }) => ({
                  cursor: 'pointer',
                  color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
                })}
              >
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'inherit',
                  }}
                >
                  View Profile →
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  navigate('/');
                }}
                accessibilityRole="button"
                accessibilityLabel="Log out of account"
                style={({ pressed, hovered }) => ({
                  display: 'inline-flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  backgroundColor: hovered ? '#fef2f2' : 'var(--color-surface-container-low, #eff4ff)',
                  color: hovered ? '#dc2626' : 'var(--color-on-surface-variant, #414944)',
                  border: hovered ? '1px solid #fecaca' : '1px solid var(--color-border-delicate, #e2e0d8)',
                  cursor: 'pointer',
                  transform: pressed ? 'scale(0.96)' : 'none',
                  transition: 'all 0.15s ease',
                })}
              >
                <LogOut size={14} color="inherit" />
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'inherit',
                  }}
                >
                  Log Out
                </Text>
              </Pressable>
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
              onPress={() => navigate('/team')}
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

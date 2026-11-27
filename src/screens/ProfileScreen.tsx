import React from 'react';
import { Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { IconButton } from '../components/ui';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  LogOut,
} from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "Client Profile",
    description: "Client profile for Paul Design Builders.",
    canonicalPath: "/profile",
  });

  const handleLogout = () => {
    navigate('/');
  };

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
            Client Profile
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
        {/* 1. Client Identity Card */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '24px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '12px',
            }}
          >
            {/* Avatar Circle */}
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary, #3F6B5A)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 4px 14px rgba(63, 107, 90, 0.25)',
              }}
            >
              <User size={38} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <Text
                  as="h2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px',
                    fontWeight: 700,
                    color: 'var(--color-on-surface, #131c28)',
                  }}
                >
                  Alexander Wright
                </Text>
                <CheckCircle2 size={18} color="var(--color-primary, #3F6B5A)" />
              </div>
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  color: 'var(--color-on-surface-variant, #414944)',
                  marginTop: '4px',
                }}
              >
                client@pauldesignbuilders.com
              </Text>
            </div>

            {/* Badges Row */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '4px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  color: 'var(--color-primary, #3F6B5A)',
                  fontSize: '11px',
                  fontWeight: 600,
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

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  backgroundColor: '#f6f1ea',
                  color: 'var(--color-secondary, #7b5733)',
                  fontSize: '11px',
                  fontWeight: 600,
                }}
              >
                <ShieldCheck size={13} color="var(--color-secondary, #7b5733)" />
                <span>Verified Homeowner</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Contact Details */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
            Contact Details
          </span>

          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              overflow: 'hidden',
            }}
          >
            {/* Phone Row */}
            <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Phone size={18} color="var(--color-primary, #3F6B5A)" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-outline, #717974)' }}>
                  Phone Number
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                  (708) 555-0182
                </span>
              </div>
            </div>

            <div style={{ height: '1px', backgroundColor: 'var(--color-border-delicate, #e2e0d8)' }} />

            {/* Email Row */}
            <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Mail size={18} color="var(--color-primary, #3F6B5A)" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-outline, #717974)' }}>
                  Email Address
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                  client@pauldesignbuilders.com
                </span>
              </div>
            </div>

            <div style={{ height: '1px', backgroundColor: 'var(--color-border-delicate, #e2e0d8)' }} />

            {/* Location Row */}
            <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: '#f6f1ea',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <MapPin size={18} color="var(--color-secondary, #7b5733)" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-outline, #717974)' }}>
                  Location
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                  Palos Park, IL
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Log Out Button */}
        <section style={{ padding: '0 16px', marginTop: '4px' }}>
          <Pressable
            onPress={handleLogout}
            accessibilityRole="button"
            accessibilityLabel="Log out of client portal"
            style={({ pressed, hovered }) => ({
              width: '100%',
              padding: '12px',
              borderRadius: '12px',
              backgroundColor: hovered ? '#fee2e2' : 'var(--color-surface-container-lowest, #ffffff)',
              border: '1px solid #fca5a5',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              color: '#dc2626',
              boxShadow: 'var(--shadow-sm)',
              transform: pressed ? 'scale(0.98)' : 'none',
              transition: 'all 0.15s ease',
            })}
          >
            <LogOut size={16} color="#dc2626" />
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                fontWeight: 700,
                color: '#dc2626',
              }}
            >
              Log Out
            </Text>
          </Pressable>
        </section>
      </main>
    </div>
  );
};

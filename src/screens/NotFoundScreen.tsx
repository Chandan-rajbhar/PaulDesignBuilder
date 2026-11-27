import React from 'react';
import { Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { Button } from '../components/ui';
import { Home, Layers, ArrowRight, PhoneCall } from 'lucide-react';

export const NotFoundScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "Page Not Found",
    description: "The requested architectural blueprint or project page could not be located.",
    canonicalPath: "/404",
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-surface, #f8f9ff)',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
        position: 'relative',
        boxSizing: 'border-box',
        alignItems: 'center',
        padding: '32px 20px calc(var(--tab-bar-height, 68px) + 16px) 20px',
        textAlign: 'center',
      }}
    >
      {/* Blueprint Drafting Draft Card */}
      <div
        style={{
          width: '100%',
          maxWidth: '340px',
          borderRadius: 'var(--radius-card, 16px)',
          backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
          border: '1px solid var(--color-border-delicate, #e2e0d8)',
          padding: '16px',
          boxShadow: 'var(--shadow-sm)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '16px',
        }}
      >
        {/* Architectural SVG Graphic */}
        <div style={{ width: '100%', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="100%" height="100%" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#c0c8c3" strokeWidth="0.75" strokeDasharray="2 2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" rx="12" fill="rgba(38, 83, 67, 0.05)" />
            <rect width="100%" height="100%" rx="12" fill="url(#grid)" />

            {/* Elevation line */}
            <line x1="30" y1="160" x2="290" y2="160" stroke="#717974" strokeWidth="1" strokeDasharray="4 3" />
            <circle cx="30" cy="160" r="2.5" fill="#265343" />
            <circle cx="290" cy="160" r="2.5" fill="#265343" />
            <text x="160" y="176" fill="#414944" fontSize="9" fontFamily="Plus Jakarta Sans" letterSpacing="0.08em" textAnchor="middle">
              ELEVATION 04 : REVISION OMITTED
            </text>

            {/* Gable structure */}
            <g stroke="#265343" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M160 36 L240 98 L240 155 L80 155 L80 98 Z" fill="#ffffff" fillOpacity="0.85" />
              <path d="M160 36 L160 155" stroke="#717974" strokeWidth="1.2" strokeDasharray="3 3" />
              <path d="M160 28 L248 96" stroke="#7b5733" strokeWidth="2.2" />
              <path d="M160 28 L72 96" stroke="#7b5733" strokeWidth="2.2" />
            </g>

            {/* Unarchived Stamp */}
            <g transform="translate(40, 36) rotate(-8)">
              <rect width="72" height="22" rx="4" fill="#ffffff" fillOpacity="0.95" />
              <text x="36" y="15" fill="#ba1a1a" fontSize="9" fontWeight="700" letterSpacing="0.05em" textAnchor="middle" fontFamily="Plus Jakarta Sans">
                UNARCHIVED
              </text>
            </g>
          </svg>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-secondary, #7b5733)' }} />
          <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)' }}>
            Architectural Registry Sheet #04
          </Text>
        </div>
      </div>

      {/* Status Chip */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 12px',
          borderRadius: '9999px',
          backgroundColor: 'var(--color-surface-container-high, #e0e9f9)',
          color: 'var(--color-primary, #3F6B5A)',
          fontSize: '12px',
          fontWeight: 600,
          marginBottom: '8px',
        }}
      >
        <span>Error 404 • Missing Blueprint</span>
      </div>

      {/* Headline */}
      <Text
        as="h2"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '24px',
          fontWeight: 600,
          color: 'var(--color-on-surface, #131c28)',
          marginBottom: '6px',
        }}
      >
        Page not found
      </Text>

      <Text
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '13px',
          lineHeight: '20px',
          color: 'var(--color-on-surface-variant, #414944)',
          maxWidth: '290px',
          marginBottom: '24px',
        }}
      >
        The page or project plan you are looking for has been relocated, renamed, or is currently under architectural revision.
      </Text>

      {/* Navigation Buttons */}
      <div style={{ width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <Button
          variant="primary"
          fullWidth
          onPress={() => navigate('/')}
          icon={<Home size={18} />}
        >
          Back to Home
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onPress={() => navigate('/portfolio')}
          icon={<Layers size={18} />}
        >
          Browse Our Portfolio
        </Button>
        <Pressable
          onPress={() => navigate('/contact')}
          accessibilityRole="button"
          accessibilityLabel="Request consultation"
          style={({ hovered }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
            paddingTop: '6px',
            cursor: 'pointer',
          })}
        >
          <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600, color: 'inherit' }}>
            Request a Free Consultation
          </Text>
          <ArrowRight size={15} />
        </Pressable>
      </div>

      {/* Direct Contact Card */}
      {brandConfig.phone && (
        <div
          style={{
            width: '100%',
            maxWidth: '300px',
            marginTop: '24px',
            padding: '14px',
            borderRadius: '12px',
            backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
            border: '1px solid var(--color-border-delicate, #e2e0d8)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-secondary-container, #fecea1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-on-secondary-container, #795632)',
              flexShrink: 0,
            }}
          >
            <PhoneCall size={18} />
          </div>
          <div>
            <Text style={{ fontSize: '12px', color: 'var(--color-on-surface-variant, #414944)', display: 'block' }}>
              Looking for a specific plan?
            </Text>
            <a
              href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--color-secondary, #7b5733)',
                textDecoration: 'none',
              }}
            >
              Call {brandConfig.phone}
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

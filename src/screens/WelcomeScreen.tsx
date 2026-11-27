import React from 'react';
import { View, Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { ArrowRight, Calendar, Compass, ShieldCheck } from 'lucide-react';

export const WelcomeScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "Welcome",
    description: "Paul Design Builders - Bespoke custom homes and residential architecture across Chicagoland.",
    canonicalPath: "/welcome",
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
      }}
    >
      {/* Immersive Architectural Hero Canvas */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '520px',
          overflow: 'hidden',
          borderBottomLeftRadius: '36px',
          borderBottomRightRadius: '36px',
          boxShadow: 'var(--shadow-lg)',
          backgroundColor: '#1b2430',
          flexShrink: 0,
        }}
      >
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFR7o8I30qC3vIEC4iscwuQM0DcwxIostdxoIGMjnDjuPt0YLS3qTIRO83ad99dT_MR6TuSaMCG4EFv4upd9pUiQIw6P5aO0ze--saAjUsG3pRkEe8TvBVGqlEBfQUoEPPW_lAT3JULw--FeLwFbfQ5tVeLFDF0g8R2eivH5QuXmPu-ALmjIHO884bm0Jn_OD_Srszs51ZFhd0egX67vHnyJHaCfzexyyGlxXb22bj"
          alt="Exquisite modern craftsman luxury custom home exterior in Chicagoland"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Dual Gradient Scrims for readability and tactility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(27, 36, 48, 0.95) 0%, rgba(27, 36, 48, 0.4) 40%, transparent 80%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '120px',
            background: 'linear-gradient(to bottom, rgba(19, 28, 40, 0.7) 0%, transparent 100%)',
          }}
        />

        {/* Top Monogram Mark & Brand Header */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color: '#ffffff',
            }}
          >
            <Compass size={18} />
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#ffffff',
              }}
            >
              {brandConfig.name}
            </Text>
          </div>

          <div
            style={{
              padding: '5px 12px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.18)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-fixed-dim, #a2d1bc)',
              }}
            />
            <span>Chicagoland Custom</span>
          </div>
        </div>

        {/* Bottom Floating Location Pill */}
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '16px',
            right: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(27, 36, 48, 0.85)',
              backdropFilter: 'blur(8px)',
              color: '#eff4ff',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            <ShieldCheck size={16} color="var(--color-secondary-fixed, #ffdcbe)" />
            <span>Chicago • North Shore • Hinsdale</span>
          </div>
        </div>
      </div>

      {/* Narrative & Action Suite */}
      <View style={{ padding: '24px 20px calc(var(--tab-bar-height, 68px) + 16px) 20px', gap: '20px', flex: 1, justifyContent: 'space-between' }}>
        <View style={{ gap: '8px' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '16px', height: '2px', backgroundColor: 'var(--color-secondary, #7b5733)' }} />
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-secondary, #7b5733)',
              }}
            >
              Residential Architecture
            </Text>
          </View>

          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '26px',
              lineHeight: '34px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
              letterSpacing: '-0.015em',
            }}
          >
            Custom homes and renovations across Chicagoland
          </Text>

          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              lineHeight: '21px',
              color: 'var(--color-on-surface-variant, #414944)',
            }}
          >
            Personalized architectural design and quality craftsmanship tailored to your family's vision.
          </Text>
        </View>

        {/* Craftsmanship Micro-Highlights */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '12px',
              padding: '12px 10px',
              textAlign: 'center',
            }}
          >
            <Text style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--color-primary, #3F6B5A)' }}>
              26
            </Text>
            <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block', marginTop: '2px' }}>
              Years of craft
            </Text>
          </div>

          <div
            style={{
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '12px',
              padding: '12px 10px',
              textAlign: 'center',
            }}
          >
            <Text style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--color-primary, #3F6B5A)' }}>
              180+
            </Text>
            <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block', marginTop: '2px' }}>
              Residences
            </Text>
          </div>

          <div
            style={{
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '12px',
              padding: '12px 10px',
              textAlign: 'center',
            }}
          >
            <Text style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--color-primary, #3F6B5A)' }}>
              100%
            </Text>
            <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block', marginTop: '2px' }}>
              Architect-led
            </Text>
          </div>
        </div>

        {/* Buttons Suite */}
        <View style={{ gap: '10px' }}>
          {/* Primary CTA: Get Started */}
          <Pressable
            onPress={() => navigate('/')}
            accessibilityRole="button"
            accessibilityLabel="Get started and explore the dashboard"
            style={({ pressed, hovered }) => ({
              width: '100%',
              height: '50px',
              borderRadius: '9999px',
              backgroundColor: 'var(--color-primary, #3F6B5A)',
              color: '#ffffff',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: '24px',
              paddingRight: '16px',
              boxShadow: hovered ? '0 6px 18px rgba(63, 107, 90, 0.35)' : 'var(--shadow-md)',
              transform: pressed ? 'scale(0.98)' : 'none',
              transition: 'all 0.18s ease',
              cursor: 'pointer',
            })}
          >
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 600,
                color: '#ffffff',
                letterSpacing: '0.02em',
              }}
            >
              Get started
            </Text>
            <View
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowRight size={18} color="#ffffff" />
            </View>
          </Pressable>

          {/* Secondary CTA: Request a Free Consultation */}
          <Pressable
            onPress={() => navigate('/contact')}
            accessibilityRole="button"
            accessibilityLabel="Request a free consultation"
            style={({ pressed, hovered }) => ({
              width: '100%',
              height: '48px',
              borderRadius: '9999px',
              backgroundColor: hovered ? 'var(--color-surface-container, #e5eeff)' : 'var(--color-surface-container-low, #eff4ff)',
              color: 'var(--color-on-surface, #131c28)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transform: pressed ? 'scale(0.98)' : 'none',
              transition: 'all 0.18s ease',
              cursor: 'pointer',
            })}
          >
            <Calendar size={18} color="var(--color-secondary, #7b5733)" />
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
              }}
            >
              Request a free consultation
            </Text>
          </Pressable>
        </View>

        {/* Trust Indicator Footer */}
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              color: 'var(--color-on-surface-variant, #414944)',
              textAlign: 'center',
            }}
          >
            Licensed General Contractor & AIA Allied Member
          </Text>
        </View>
      </View>
    </div>
  );
};

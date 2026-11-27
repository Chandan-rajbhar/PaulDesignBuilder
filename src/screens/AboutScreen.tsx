import React from 'react';
import { Text } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { teamMembers } from '../data/team';
import { differentiatorsData } from '../data/differentiators';
import { TeamCard, SectionHeader, Button } from '../components/ui';
import { ShieldCheck, History, ArrowRight, DraftingCompass, Wallet, Users, Leaf, MessageCircle, MapPin } from 'lucide-react';

export const AboutScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "About Us",
    description: "Learn about Paul Design Builders, our architectural heritage, craftsmanship guild, and custom home building philosophy across Chicagoland.",
    canonicalPath: "/about",
  });

  const getDifferentiatorIcon = (iconName: string) => {
    switch (iconName) {
      case 'drafting-compass':
        return <DraftingCompass size={20} />;
      case 'wallet':
        return <Wallet size={20} />;
      case 'users':
        return <Users size={20} />;
      case 'leaf':
        return <Leaf size={20} />;
      case 'message-circle':
        return <MessageCircle size={20} />;
      default:
        return <ShieldCheck size={20} />;
    }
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
        <Text
          as="h1"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
          }}
        >
          About Us
        </Text>
        <div
          style={{
            padding: '4px 10px',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
            color: 'var(--color-primary, #3F6B5A)',
            fontSize: '11px',
            fontWeight: 600,
          }}
        >
          Chicagoland Studio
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
          gap: '24px',
        }}
      >
        {/* MODULE 5: HERO PHOTOGRAPHIC VIGNETTE */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '240px',
              borderRadius: 'var(--radius-card, 16px)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              backgroundColor: '#1b2430',
            }}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCbiONZ0i-vJaCFSWSystrT-oL1dJpYIEEHDv7af-APClV94K3HtUSvYaKjjnD0S-OBrSrRlcw8hSGfHPJniQZERxdPER2xJ9Zg2MXbKl9qCN_yJxFHC_p8ovlIjmf_c5kgMtMawzSEDUpt24YyNa2QY0OsfcCQ3KDolknw9yviqy_JxUjQOCQBC03MVoBA1wWeK6E2kMt0KBKRz_r7ufKr5YHnv1WYKXM1658Kj58"
              alt="Drafting table and architectural timber"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            {/* Scrim */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(27, 36, 48, 0.92) 0%, rgba(27, 36, 48, 0.35) 50%, transparent 100%)',
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(8px)',
                  color: 'var(--color-primary, #3F6B5A)',
                  fontSize: '11px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <ShieldCheck size={14} />
                <span>Chicagoland Master Builders</span>
              </div>

              <div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-secondary-fixed, #ffdcbe)',
                    letterSpacing: '0.06em',
                  }}
                >
                  Heritage • Precision • Permanence
                </span>
                <Text
                  as="h2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px',
                    lineHeight: '28px',
                    fontWeight: 600,
                    color: '#ffffff',
                    marginTop: '2px',
                  }}
                >
                  Bespoke Living, Crafted for Generations
                </Text>
              </div>
            </div>
          </div>
        </section>

        {/* Narrative: Our Story & Work Approach */}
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
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <History size={18} color="var(--color-primary, #3F6B5A)" />
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-primary, #3F6B5A)',
                  letterSpacing: '0.06em',
                }}
              >
                Our Heritage
              </span>
            </div>

            <Text
              as="h3"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                lineHeight: '26px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
              }}
            >
              Rooted in Midwestern Craftsmanship
            </Text>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  lineHeight: '22px',
                  color: 'var(--color-on-surface-variant, #414944)',
                }}
              >
                We operate as an integrated architectural and master builder practice across Chicagoland. From initial concept drawings to custom timber joinery, every residence is designed and crafted under a single standard of excellence.
              </Text>
            </div>

            {/* Editable Experience Statement (RENDERED ONLY IF FILLED PER PROMPT RULES) */}
            {brandConfig.experienceStatement && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  borderLeft: '3px solid var(--color-secondary, #7b5733)',
                }}
              >
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontStyle: 'italic',
                    color: 'var(--color-on-surface, #131c28)',
                    lineHeight: '20px',
                  }}
                >
                  "{brandConfig.experienceStatement}"
                </Text>
              </div>
            )}

            {/* CTA Button */}
            <Button
              variant="primary"
              fullWidth
              onPress={() => navigate('/contact')}
              trailingIcon={<ArrowRight size={17} />}
            >
              Discuss Your Project
            </Button>
          </div>
        </section>

        {/* MODULE 6: TEAM SECTION */}
        <section id="team" style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <SectionHeader
            title="Architectural Leadership"
            badge="Leadership"
          />

          {/* If team array is empty, show neutral placeholder per prompt rule */}
          {teamMembers.length === 0 ? (
            <TeamCard isPlaceholderNotice />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-secondary-container, #fecea1)',
                  color: 'var(--color-on-secondary-container, #795632)',
                  fontSize: '11px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span>Team profiles coming soon</span>
              </div>

              {teamMembers.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </section>

        {/* MODULE 7: WHY CHOOSE US / THE PAUL DESIGN STANDARD */}
        <section style={{ padding: '0 16px' }}>
          <SectionHeader
            title="The Paul Design Standard"
            badge="Our Benchmark"
          />

          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {differentiatorsData.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-primary, #3F6B5A)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                    flexShrink: 0,
                  }}
                >
                  {getDifferentiatorIcon(item.icon)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      lineHeight: '17px',
                      color: 'var(--color-on-surface-variant, #414944)',
                    }}
                  >
                    {item.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Service Locations Summary */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-card, 16px)',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={18} color="var(--color-primary, #3F6B5A)" />
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                Serving Greater Chicagoland
              </Text>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {brandConfig.serviceAreas.map((area, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                    fontSize: '12px',
                    color: 'var(--color-on-surface-variant, #414944)',
                    border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  }}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

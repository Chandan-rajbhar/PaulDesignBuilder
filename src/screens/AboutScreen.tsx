import React from 'react';
import { Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { TeamCard, Button, IconButton } from '../components/ui';
import { teamMembers } from '../data/team';
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  ShieldCheck,
  Leaf,
  Sparkles,
  Zap,
  MapPin,
  Users,
} from 'lucide-react';

export const AboutScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "About Us",
    description: "Learn about Paul Design Builders, our family building legacy, and custom home building excellence across Chicagoland.",
    canonicalPath: "/about",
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
            About Us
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
          gap: '24px',
        }}
      >
        {/* 1. Custom Home Hero Showcase */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '220px',
              borderRadius: 'var(--radius-card, 16px)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
            }}
          >
            <img
              src="/images/about/custom-home.jpg"
              alt="Paul Design Builders Custom Residence"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            {/* Scrim Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(19, 28, 40, 0.85) 0%, rgba(19, 28, 40, 0.2) 60%, transparent 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '3px 8px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  color: 'var(--color-primary, #3F6B5A)',
                  fontSize: '11px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <ShieldCheck size={13} />
                <span>Custom Home Building & Renovations</span>
              </div>
              <Text
                as="h2"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                Turning Visions Into Reality
              </Text>
            </div>
          </div>
        </section>

        {/* 2. About Paul Design Builders Narrative */}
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
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--color-secondary, #7b5733)',
                letterSpacing: '0.06em',
              }}
            >
              About Paul Design Builders
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13.5px',
                  lineHeight: '22px',
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                Paul Design Builders is a quality custom home building company, proudly serving the Chicagoland and suburban Chicagoland communities for the past few decades. We have provided many families with quality new homes and room additions that they will enjoy for many years to come.
              </Text>

              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13.5px',
                  lineHeight: '22px',
                  color: 'var(--color-on-surface-variant, #414944)',
                }}
              >
                Paul started his company in the 1970s, primarily doing exterior renovations as an extension of his family's business, started in the 1950s, which was a masonry and tuck-pointing company. Paul progressed to include interior renovations, kitchens, bathrooms, room additions, and then onto new home construction.
              </Text>

              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13.5px',
                  lineHeight: '22px',
                  color: 'var(--color-on-surface-variant, #414944)',
                }}
              >
                We've been turning visions into reality. We specialize in custom home building, room additions, interior & exterior renovations, and design services. Our reputation is built on a commitment to listening closely to our clients' needs and providing personalized solutions that reflect their unique style and lifestyle.
              </Text>
            </div>

            {/* Link to Meet the Team */}
            <Pressable
              onPress={() => navigate('/team')}
              accessibilityRole="button"
              accessibilityLabel="Meet Our Team"
              style={({ pressed, hovered }) => ({
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                alignSelf: 'flex-start',
                gap: '8px',
                marginTop: '6px',
                padding: '8px 14px',
                borderRadius: '8px',
                backgroundColor: hovered ? '#f6f1ea' : 'var(--color-surface-container-low, #eff4ff)',
                color: 'var(--color-secondary, #7b5733)',
                cursor: 'pointer',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
                transform: pressed ? 'scale(0.98)' : 'none',
                transition: 'all 0.15s ease',
              })}
            >
              <Users size={16} color="inherit" />
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'inherit',
                }}
              >
                Meet Our Team →
              </Text>
            </Pressable>
          </div>
        </section>

        {/* 3. What Sets Paul Design Builders Apart? */}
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
              gap: '16px',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-secondary, #7b5733)',
                  letterSpacing: '0.06em',
                }}
              >
                Our Distinction
              </span>
              <Text
                as="h3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--color-on-surface, #131c28)',
                  marginTop: '2px',
                }}
              >
                What Sets Paul Design Builders Apart?
              </Text>
            </div>

            {/* Victorian Home Image */}
            <div
              style={{
                width: '100%',
                height: '180px',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
              }}
            >
              <img
                src="/images/about/victorian-home.jpg"
                alt="Victorian Craftsmanship"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* 3 Value Pillars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Eco-Friendly Practices */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  display: 'flex',
                  gap: '12px',
                }}
              >
                <Leaf size={20} color="var(--color-primary, #3F6B5A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Eco-Friendly Practices
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12.5px',
                      lineHeight: '18px',
                      color: 'var(--color-on-surface-variant, #414944)',
                      marginTop: '2px',
                    }}
                  >
                    We are proud to be at the forefront of sustainable construction, incorporating energy-efficient designs and using 100% recyclable materials like Step Protect PLUS for temporary floor protection.
                  </Text>
                </div>
              </div>

              {/* Customizable Designs */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  display: 'flex',
                  gap: '12px',
                }}
              >
                <Sparkles size={20} color="var(--color-secondary, #7b5733)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Customizable Designs
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12.5px',
                      lineHeight: '18px',
                      color: 'var(--color-on-surface-variant, #414944)',
                      marginTop: '2px',
                    }}
                  >
                    We offer tailored solutions that reflect your style and preferences, delivering a home or space that's uniquely yours.
                  </Text>
                </div>
              </div>

              {/* Energy Efficiency */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  display: 'flex',
                  gap: '12px',
                }}
              >
                <Zap size={20} color="var(--color-primary, #3F6B5A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Energy Efficiency
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12.5px',
                      lineHeight: '18px',
                      color: 'var(--color-on-surface-variant, #414944)',
                      marginTop: '2px',
                    }}
                  >
                    Our designs not only prioritize aesthetics but also energy efficiency. We incorporate sustainable practices and materials that help reduce your energy bills and environmental impact.
                  </Text>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Team Showcase Section (Our Trusted Home Builders) */}
        <section id="team" style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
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
              <Text
                as="h3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--color-on-surface, #131c28)',
                  marginTop: '2px',
                }}
              >
                Leadership & Craft Specialists
              </Text>
            </div>
            <Pressable
              onPress={() => navigate('/team')}
              accessibilityRole="button"
              accessibilityLabel="View all team members"
              style={({ hovered }) => ({
                cursor: 'pointer',
                color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
                fontSize: '12px',
                fontWeight: 600,
              })}
            >
              <Text style={{ color: 'inherit', fontWeight: 600, fontSize: '12px' }}>View All →</Text>
            </Pressable>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* 5. Chicagoland Service Area & Direct Contact */}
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
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={16} color="var(--color-primary, #3F6B5A)" />
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-secondary, #7b5733)',
                    letterSpacing: '0.06em',
                  }}
                >
                  Service Area
                </span>
              </div>
              <Text
                as="h3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--color-on-surface, #131c28)',
                  marginTop: '2px',
                }}
              >
                We Proudly Serve Chicagoland & Surrounding Areas
              </Text>
            </div>

            {/* Map Image */}
            <div
              style={{
                width: '100%',
                height: '160px',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
              }}
            >
              <img
                src="/images/about/chicagoland-map.jpg"
                alt="Chicagoland Service Area"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: '20px',
                color: 'var(--color-on-surface-variant, #414944)',
              }}
            >
              Proudly serving Chicagoland and surrounding areas, building and renovating beautiful homes for all of our satisfied clients. Contact us today to get started with yours!
            </Text>

            {/* Action Buttons: Contact Us & Call Now */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              <Button
                variant="primary"
                onPress={() => navigate('/contact')}
                trailingIcon={<ArrowRight size={16} />}
              >
                Contact Us
              </Button>

              <a
                href="tel:6304407467"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  color: 'var(--color-primary, #3F6B5A)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
              >
                <Phone size={15} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

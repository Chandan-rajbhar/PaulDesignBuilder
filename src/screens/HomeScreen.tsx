import React from 'react';
import { View, Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { videosData } from '../data/videos';
import { testimonialsData } from '../data/testimonials';
import {
  ServiceCard,
  ProjectCard,
  SectionHeader,
  VideoCard,
} from '../components/ui';
import { PhoneCall, Compass, ArrowRight } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "Home",
    description: "Custom homes, architectural design, renovation and remodeling throughout Chicagoland, Western Suburbs, and the North Shore.",
    canonicalPath: "/",
  });

  const enabledServices = servicesData.filter((s) => s.enabled);
  const featuredProjects = projectsData.slice(0, 4);
  const approvedTestimonials = testimonialsData.filter((t) => t.approved);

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
      {/* Top Header - Sticky at the top */}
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
        {/* Brand Monogram & Logo Mark */}
        <Pressable
          onPress={() => navigate('/')}
          accessibilityRole="link"
          accessibilityLabel="Paul Design Builders Home"
          style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}
        >
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-primary, #3F6B5A)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <Compass size={20} />
          </div>
          <View>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--color-on-surface, #131c28)',
                lineHeight: '18px',
              }}
            >
              {brandConfig.name}
            </Text>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--color-secondary, #7b5733)',
              }}
            >
              Chicagoland
            </Text>
          </View>
        </Pressable>

        {/* Action Controls: Phone Button & Consultation Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {brandConfig.phone && (
            <a
              href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
              aria-label="Direct phone line"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-primary, #3F6B5A)',
                textDecoration: 'none',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
              }}
            >
              <PhoneCall size={17} />
            </a>
          )}

          <Pressable
            onPress={() => navigate('/contact')}
            accessibilityRole="button"
            accessibilityLabel="Request consultation"
            style={({ pressed, hovered }) => ({
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
              color: '#ffffff',
              transform: pressed ? 'scale(0.96)' : 'none',
              transition: 'all 0.15s ease',
              cursor: 'pointer',
            })}
          >
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 600,
                color: '#ffffff',
              }}
            >
              Consultation
            </Text>
          </Pressable>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingTop: '16px',
          paddingBottom: 'calc(var(--tab-bar-height, 68px) + var(--safe-bottom, 24px) + 32px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
        }}
      >
        {/* MODULE 2: HERO CARD */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-card, 16px)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              backgroundColor: '#1b2430',
              height: '280px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            {/* Hero Image */}
            <img
              src="/assets/hero-home.jpg"
              alt="Paul Design Builders luxury custom home"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />

            {/* Gradient Overlay for Readability */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(12, 18, 26, 0.9) 0%, rgba(12, 18, 26, 0.45) 55%, rgba(12, 18, 26, 0.1) 100%)',
              }}
            />

            {/* Top Badge */}
            <div
              style={{
                position: 'absolute',
                top: '14px',
                left: '14px',
                padding: '5px 12px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                color: 'var(--color-primary, #3F6B5A)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.04em',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
              }}
            >
              Chicagoland Custom Architecture
            </div>

            {/* Content Overlaid Directly on Card Image */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'flex-start',
              }}
            >
              <div>
                <h1
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '26px',
                    lineHeight: '32px',
                    fontWeight: 700,
                    color: '#ffffff',
                    margin: 0,
                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  Paul Design Builders
                </h1>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'rgba(255, 255, 255, 0.88)',
                    margin: '4px 0 0 0',
                    textShadow: '0 1px 4px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  Custom Homes & Luxury Renovations
                </p>
              </div>

              {/* Explore Services Button */}
              <Pressable
                onPress={() => navigate('/services')}
                accessibilityRole="button"
                accessibilityLabel="Explore Services"
                style={({ pressed, hovered }) => ({
                  display: 'inline-flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  borderRadius: '9999px',
                  backgroundColor: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
                  color: '#ffffff',
                  transform: pressed ? 'scale(0.96)' : 'none',
                  transition: 'all 0.15s ease',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
                })}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#ffffff',
                  }}
                >
                  Explore Services
                </span>
                <ArrowRight size={15} color="#ffffff" />
              </Pressable>
            </div>
          </div>
        </section>

        {/* MODULE 3: OUR SERVICES (2x2 Grid) */}
        <section style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              padding: '0 16px',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--color-secondary, #7b5733)',
                letterSpacing: '0.05em',
              }}
            >
              Our Services
            </span>

            {/* View Button parallel to heading on right side */}
            <Pressable
              onPress={() => navigate('/services')}
              accessibilityRole="button"
              accessibilityLabel="View All Services"
              style={({ pressed, hovered }) => ({
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 12px',
                borderRadius: '9999px',
                backgroundColor: hovered
                  ? 'var(--color-primary-dark, #265343)'
                  : 'var(--color-primary, #3F6B5A)',
                color: '#ffffff',
                transform: pressed ? 'scale(0.96)' : 'none',
                transition: 'all 0.15s ease',
                cursor: 'pointer',
              })}
            >
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                View All
              </span>
              <ArrowRight size={13} color="#ffffff" />
            </Pressable>
          </div>

          {/* 2 cards in a line, and another 2 cards in another line just below it */}
          <div
            style={{
              padding: '0 16px',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
            }}
          >
            {enabledServices.slice(0, 4).map((service) => (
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

        {/* MODULE 9: PORTFOLIO PREVIEW */}
        <section style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              padding: '0 16px',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--color-secondary, #7b5733)',
                letterSpacing: '0.05em',
              }}
            >
              Portfolio
            </span>

            {/* View Button parallel to heading on right side */}
            <Pressable
              onPress={() => navigate('/portfolio')}
              accessibilityRole="button"
              accessibilityLabel="View All Projects"
              style={({ pressed, hovered }) => ({
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 12px',
                borderRadius: '9999px',
                backgroundColor: hovered
                  ? 'var(--color-primary-dark, #265343)'
                  : 'var(--color-primary, #3F6B5A)',
                color: '#ffffff',
                transform: pressed ? 'scale(0.96)' : 'none',
                transition: 'all 0.15s ease',
                cursor: 'pointer',
              })}
            >
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                View All
              </span>
              <ArrowRight size={13} color="#ffffff" />
            </Pressable>
          </div>

          {/* Show one card in a line and 2nd one in 2nd line */}
          <div
            style={{
              padding: '0 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            {featuredProjects.slice(0, 2).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* MODULE 11: VIDEO PREVIEW (Render only if videos exist in data) */}
        {videosData.length > 0 && (
          <section style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '0 16px' }}>
              <SectionHeader
                title="Jobsite & Architectural Films"
                subtitle="Inside our custom builds and restoration details"
                badge="Video Gallery"
              />
            </div>
            <div
              style={{
                display: 'flex',
                gap: '14px',
                overflowX: 'auto',
                paddingLeft: '16px',
                paddingRight: '16px',
                paddingBottom: '8px',
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'none',
              }}
            >
              {videosData.map((video) => (
                <VideoCard
                  key={video.id}
                  title={video.title}
                  url={video.url}
                  thumbnail={video.thumbnail}
                  captionOrTranscript={video.captionOrTranscript}
                  duration={video.duration}
                />
              ))}
            </div>
          </section>
        )}

        {/* MODULE 12: TESTIMONIALS PREVIEW (Render only if approved exist) */}
        {approvedTestimonials.length > 0 && (
          <section style={{ padding: '0 16px' }}>
            <SectionHeader
              title="Homeowner Experiences"
              subtitle="Reflections on our design and construction stewardship"
              badge="Client Voices"
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {approvedTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  style={{
                    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                    borderRadius: 'var(--radius-card, 16px)',
                    border: '1px solid var(--color-border-delicate, #e2e0d8)',
                    boxShadow: 'var(--shadow-sm)',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      lineHeight: '20px',
                      color: 'var(--color-on-surface, #131c28)',
                      fontStyle: 'italic',
                    }}
                  >
                    "{testimonial.quote}"
                  </Text>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '4px' }}>
                    <Text
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: 'var(--color-primary, #3F6B5A)',
                      }}
                    >
                      {testimonial.name}
                    </Text>
                    <Text
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '11px',
                        color: 'var(--color-outline, #717974)',
                      }}
                    >
                      {testimonial.attribution}
                    </Text>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

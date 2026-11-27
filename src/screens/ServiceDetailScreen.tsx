import React from 'react';
import { Text } from '../components/rn';
import { useParams, useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { brandConfig } from '../config/brand';
import {
  Chip,
  AccordionItem,
  ProjectCard,
  Button,
  IconButton,
  SectionHeader,
} from '../components/ui';
import {
  ArrowLeft,
  CheckCircle,
  PhoneCall,
  Calendar,
  Layers,
  Compass,
  FileText,
  Shield,
  Hammer,
  Clock,
  Award,
  Zap,
  Sparkles,
  Check,
} from 'lucide-react';

export const ServiceDetailScreen: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const enabledServices = servicesData.filter((s) => s.enabled);
  // Match by exact slug or alias
  const currentService = enabledServices.find(
    (s) => s.slug === slug || (s.aliases && s.aliases.includes(slug || ''))
  );

  useDocumentHead({
    title: currentService ? currentService.title : "Service Details",
    description: currentService ? currentService.shortDescription : "Paul Design Builders service details",
    canonicalPath: `/services/${slug}`,
  });

  // Friendly not-found state if service does not exist or is disabled
  if (!currentService) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--color-surface, #f8f9ff)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-surface-container, #e5eeff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary, #3F6B5A)',
            marginBottom: '16px',
          }}
        >
          <Compass size={28} />
        </div>
        <Text
          as="h2"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
            marginBottom: '8px',
          }}
        >
          Service not found
        </Text>
        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            color: 'var(--color-on-surface-variant, #414944)',
            maxWidth: '300px',
            marginBottom: '20px',
          }}
        >
          The requested service discipline is currently unavailable or under revision.
        </Text>
        <Button variant="primary" onPress={() => navigate('/services')}>
          Browse All Services
        </Button>
      </div>
    );
  }

  // Filter related projects based on matching service type
  const relatedProjects = projectsData.filter((p) => {
    if (currentService.slug.includes('custom-home')) return p.category === 'Custom Homes';
    if (currentService.slug.includes('renovation') || currentService.slug.includes('accessible')) {
      return p.category === 'Whole-Home Renovations' || p.category === 'Additions';
    }
    if (currentService.slug.includes('remodeling')) {
      return p.category === 'Kitchens' || p.category === 'Bathrooms' || p.category === 'Basements';
    }
    return true;
  }).slice(0, 3);

  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'award':
        return <Award size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'shield':
      case 'shield-check':
        return <Shield size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'hammer':
        return <Hammer size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'clock':
      case 'calendar':
        return <Clock size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'compass':
        return <Compass size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'layers':
        return <Layers size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'zap':
        return <Zap size={20} color="var(--color-primary, #3F6B5A)" />;
      case 'file-text':
      case 'file-check':
        return <FileText size={20} color="var(--color-primary, #3F6B5A)" />;
      default:
        return <CheckCircle size={20} color="var(--color-primary, #3F6B5A)" />;
    }
  };

  // Split overview text into paragraphs
  const overviewParagraphs = currentService.overview.split('\n\n').filter(Boolean);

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
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconButton
            icon={<ArrowLeft size={20} />}
            accessibilityLabel="Back to services"
            onPress={() => navigate('/services')}
            size={40}
          />
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
              maxWidth: '190px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {currentService.title}
          </Text>
        </div>

        {brandConfig.phone && (
          <a
            href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
            aria-label="Call builder"
            style={{
              width: '40px',
              height: '40px',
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
            <PhoneCall size={18} />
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
          gap: '20px',
        }}
      >
        {/* Service Hero Banner with clean photo right of black card */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '220px',
              borderRadius: 'var(--radius-card, 16px)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              backgroundColor: '#1b2430',
            }}
          >
            <img
              src={currentService.heroImage}
              alt={currentService.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            {/* Scrim overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(19, 28, 40, 0.95) 0%, rgba(19, 28, 40, 0.45) 50%, rgba(19, 28, 40, 0.2) 100%)',
              }}
            />

            {/* Overlaid Badges and Title */}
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
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(8px)',
                    color: 'var(--color-primary, #3F6B5A)',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  {currentService.badge}
                </span>
                <span
                  style={{
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    color: '#ffffff',
                    fontSize: '11px',
                    fontWeight: 500,
                  }}
                >
                  Chicagoland
                </span>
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
                  Paul Design Builders
                </span>
                <Text
                  as="h2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '23px',
                    lineHeight: '29px',
                    fontWeight: 600,
                    color: '#ffffff',
                    marginTop: '2px',
                  }}
                >
                  {currentService.title}
                </Text>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Chip Row to Jump Between All Services */}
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
          {enabledServices.map((service) => (
            <Chip
              key={service.slug}
              label={service.title}
              active={service.slug === currentService.slug}
              onPress={() => navigate(`/services/${service.slug}`)}
            />
          ))}
        </section>

        {/* SECTION 1: Service Overview Card (Content from screenshot) */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-fixed, #bdedd7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-primary, #3F6B5A)',
                }}
              >
                <Sparkles size={16} />
              </div>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-primary, #3F6B5A)',
                  letterSpacing: '0.05em',
                }}
              >
                Service Overview
              </span>
            </div>

            {overviewParagraphs.map((para, idx) => (
              <Text
                key={idx}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  lineHeight: '22px',
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                {para}
              </Text>
            ))}
          </div>
        </section>

        {/* SECTION 2: Feature Section (From Detail Screenshot) */}
        <section style={{ padding: '0 16px' }}>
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
            {/* Detail Photo from Screenshot 2 */}
            {currentService.detailImage && (
              <div
                style={{
                  width: '100%',
                  height: '180px',
                  backgroundColor: '#eaedf3',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={currentService.detailImage}
                  alt={currentService.detailSectionTitle}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
            )}

            <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Text
                as="h3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '19px',
                  lineHeight: '25px',
                  fontWeight: 600,
                  color: 'var(--color-on-surface, #131c28)',
                }}
              >
                {currentService.detailSectionTitle}
              </Text>

              {currentService.detailSectionText && (
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13.5px',
                    lineHeight: '21px',
                    color: 'var(--color-on-surface-variant, #414944)',
                  }}
                >
                  {currentService.detailSectionText}
                </Text>
              )}

              {/* Bullet points for services like Custom Home Builders and Real Estate Services */}
              {currentService.detailPoints && currentService.detailPoints.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '4px' }}>
                  {currentService.detailPoints.map((pt, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--color-primary-fixed, #bdedd7)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        <Check size={12} color="var(--color-primary, #3F6B5A)" strokeWidth={3} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '13.5px',
                            lineHeight: '19px',
                            color: 'var(--color-on-surface, #131c28)',
                          }}
                        >
                          <strong style={{ fontWeight: 600 }}>{pt.title}:</strong> {pt.description}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 3: Key Advantages & Discipline Details */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <SectionHeader
            title="How This Service Helps"
            badge="Capabilities"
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
              gap: '14px',
            }}
          >
            {currentService.benefits.map((benefit, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary-fixed, #bdedd7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  {getBenefitIcon(benefit.icon)}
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
                    {benefit.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      lineHeight: '19px',
                      color: 'var(--color-on-surface-variant, #414944)',
                      marginTop: '2px',
                    }}
                  >
                    {benefit.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: Example Project Types */}
        {currentService.exampleProjectTypes.length > 0 && (
          <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <SectionHeader
              title="Example Project Types"
              badge="Scope Examples"
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {currentService.exampleProjectTypes.map((type, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-surface-container-high, #e0e9f9)',
                    color: 'var(--color-on-surface, #131c28)',
                    fontSize: '12px',
                    fontWeight: 500,
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  {type}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 5: "What makes this different" Note Card */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-card, 16px)',
              backgroundColor: 'rgba(63, 107, 90, 0.12)',
              border: '1px solid rgba(63, 107, 90, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary, #3F6B5A)' }}>
              <Layers size={18} />
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--color-primary, #3F6B5A)',
                }}
              >
                What makes this different from other services
              </Text>
            </div>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: '19px',
                color: 'var(--color-on-surface, #131c28)',
              }}
            >
              {currentService.differenceNote}
            </Text>
          </div>
        </section>

        {/* SECTION 6: Related Portfolio Items */}
        {relatedProjects.length > 0 && (
          <section style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '0 16px' }}>
              <SectionHeader
                title="Related Residences"
                badge="Portfolio"
                actionText="Explore All"
                onAction={() => navigate('/portfolio')}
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
              {relatedProjects.map((proj) => (
                <ProjectCard key={proj.slug} project={proj} compact />
              ))}
            </div>
          </section>
        )}

        {/* SECTION 7: Service-Specific FAQs */}
        {currentService.faqs.length > 0 && (
          <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <SectionHeader
              title={`${currentService.title} FAQs`}
              badge="Clarifications"
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {currentService.faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  id={`svc-faq-${idx}`}
                  number={`0${idx + 1}`}
                  title={faq.question}
                  content={<Text>{faq.answer}</Text>}
                  defaultExpanded={idx === 0}
                />
              ))}
            </div>
          </section>
        )}

        {/* SECTION 8: Bottom Consultation CTA */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              borderRadius: 'var(--radius-card, 16px)',
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '20px',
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
              Discuss Your {currentService.title} Project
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
              Request a Free Initial Consultation
            </Text>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: '19px',
                color: 'var(--color-on-surface-variant, #414944)',
                maxWidth: '300px',
              }}
            >
              We assess property feasibility, architectural options, and preliminary budget considerations.
            </Text>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '4px' }}>
              <Button
                variant="primary"
                fullWidth
                onPress={() => navigate('/contact')}
                icon={<Calendar size={18} />}
              >
                Schedule Consultation
              </Button>
              {brandConfig.phone && (
                <a
                  href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    height: '46px',
                    borderRadius: '14px',
                    backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                    color: 'var(--color-on-surface, #131c28)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '14px',
                    fontFamily: 'var(--font-sans)',
                    border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  }}
                >
                  <PhoneCall size={16} />
                  <span>Call {brandConfig.phone}</span>
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

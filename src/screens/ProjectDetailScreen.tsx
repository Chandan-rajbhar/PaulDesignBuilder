import React, { useState } from 'react';
import { Text } from '../components/rn';
import { useParams, useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { projectsData } from '../data/projects';
import {
  IconButton,
  Button,
  BeforeAfterSlider,
  SectionHeader,
} from '../components/ui';
import {
  ArrowLeft,
  Share2,
  MapPin,
  Bed,
  Bath,
  Clock,
  Home,
  Calendar,
  Layers,
  ExternalLink,
  X,
  Compass,
} from 'lucide-react';

export const ProjectDetailScreen: React.FC = () => {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'gallery' | 'details'>('overview');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const project = projectsData.find((p) => p.slug === projectSlug);

  useDocumentHead({
    title: project ? project.name : "Project Detail",
    description: project ? project.scope : "Paul Design Builders project details",
    canonicalPath: `/portfolio/${projectSlug}`,
  });

  // Friendly not-found state if project does not exist
  if (!project) {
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
          Project not found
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
          The requested custom residence or restoration plan could not be located in our portfolio registry.
        </Text>
        <Button variant="primary" onPress={() => navigate('/portfolio')}>
          Browse All Projects
        </Button>
      </div>
    );
  }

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
            accessibilityLabel="Back to portfolio"
            onPress={() => navigate('/portfolio')}
            size={40}
          />
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
              maxWidth: '200px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {project.name}
          </Text>
        </div>

        <IconButton
          icon={<Share2 size={18} />}
          accessibilityLabel="Share project"
          onPress={() => {
            if (navigator.share) {
              navigator.share({
                title: project.name,
                text: project.scope,
                url: window.location.href,
              }).catch(() => {});
            }
          }}
          size={40}
        />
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
        {/* Project Hero Banner with Overlaid Title & Location */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '260px',
              borderRadius: 'var(--radius-card, 16px)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              backgroundColor: '#1b2430',
            }}
          >
            <img
              src={project.coverImage}
              alt={project.name}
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
                background: 'linear-gradient(to top, rgba(19, 28, 40, 0.95) 0%, rgba(19, 28, 40, 0.3) 50%, transparent 100%)',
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
                  {project.category}
                </span>

                {project.isPlaceholder && (
                  <span
                    style={{
                      padding: '3px 8px',
                      borderRadius: '9999px',
                      backgroundColor: 'var(--color-secondary-container, #fecea1)',
                      color: 'var(--color-on-secondary-container, #795632)',
                      fontSize: '10px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                    }}
                  >
                    Sample Project
                  </span>
                )}
              </div>

              <div>
                <Text
                  as="h2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '24px',
                    lineHeight: '30px',
                    fontWeight: 600,
                    color: '#ffffff',
                  }}
                >
                  {project.name}
                </Text>
                {project.location && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <MapPin size={14} color="var(--color-secondary-fixed, #ffdcbe)" />
                    <Text
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        color: 'var(--color-surface-container-low, #eff4ff)',
                      }}
                    >
                      {project.location} • {project.specs.sqft}
                    </Text>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Segmented Tabs (Overview, Gallery, Details) */}
        <section style={{ padding: '0 16px' }}>
          <div
            role="tablist"
            aria-label="Project detail sections"
            style={{
              width: '100%',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '9999px',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {(['overview', 'gallery', 'details'] as const).map((tab) => {
              const active = activeTab === tab;
              const label = tab.charAt(0).toUpperCase() + tab.slice(1);
              return (
                <button
                  key={tab}
                  role="tab"
                  id={`tab-${tab}`}
                  aria-selected={active}
                  aria-controls={`panel-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    flex: 1,
                    padding: '8px 0',
                    borderRadius: '9999px',
                    border: 'none',
                    backgroundColor: active ? 'var(--color-primary, #3F6B5A)' : 'transparent',
                    color: active ? '#ffffff' : 'var(--color-on-surface-variant, #414944)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: active ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        {/* TABPANEL CONTENT */}
        <section style={{ padding: '0 16px' }}>
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div
              id="panel-overview"
              role="tabpanel"
              aria-labelledby="tab-overview"
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              {/* Scope Card */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                  borderRadius: 'var(--radius-card, 16px)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  boxShadow: 'var(--shadow-sm)',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Layers size={16} color="var(--color-primary, #3F6B5A)" />
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: 'var(--color-primary, #3F6B5A)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Architectural Vision & Scope
                  </span>
                </div>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    lineHeight: '22px',
                    color: 'var(--color-on-surface, #131c28)',
                  }}
                >
                  {project.scope}
                </Text>
              </div>

              {/* Quick Specs Matrix Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '10px',
                }}
              >
                {project.specs.beds && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                      borderRadius: '12px',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-primary, #3F6B5A)',
                      }}
                    >
                      <Bed size={18} />
                    </div>
                    <div>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block' }}>
                        Bedrooms
                      </Text>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                        {project.specs.beds}
                      </Text>
                    </div>
                  </div>
                )}

                {project.specs.baths && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                      borderRadius: '12px',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-primary, #3F6B5A)',
                      }}
                    >
                      <Bath size={18} />
                    </div>
                    <div>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block' }}>
                        Bathrooms
                      </Text>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                        {project.specs.baths}
                      </Text>
                    </div>
                  </div>
                )}

                {project.specs.duration && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                      borderRadius: '12px',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-secondary, #7b5733)',
                      }}
                    >
                      <Clock size={18} />
                    </div>
                    <div>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block' }}>
                        Build Duration
                      </Text>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                        {project.specs.duration}
                      </Text>
                    </div>
                  </div>
                )}

                {project.specs.style && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                      borderRadius: '12px',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-secondary, #7b5733)',
                      }}
                    >
                      <Home size={18} />
                    </div>
                    <div>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--color-on-surface-variant, #414944)', display: 'block' }}>
                        Style
                      </Text>
                      <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600, color: 'var(--color-on-surface, #131c28)' }}>
                        {project.specs.style}
                      </Text>
                    </div>
                  </div>
                )}
              </div>

              {/* 3D Walkthrough Button ONLY WHEN REAL TOUR URL EXISTS PER PROMPT */}
              {project.tourUrl && (
                <div
                  style={{
                    backgroundColor: 'var(--color-primary, #3F6B5A)',
                    color: '#ffffff',
                    borderRadius: '16px',
                    padding: '16px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: 'var(--color-on-primary-container, #baead4)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      Interactive Experience
                    </span>
                    <Text
                      as="h3"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '18px',
                        fontWeight: 600,
                        color: '#ffffff',
                        marginTop: '2px',
                      }}
                    >
                      Virtual 3D Tour
                    </Text>
                    <Text
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        color: 'var(--color-on-primary-container, #baead4)',
                        marginTop: '2px',
                      }}
                    >
                      Explore the rooms in full 360° space
                    </Text>
                  </div>

                  <a
                    href={project.tourUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      color: 'var(--color-primary, #3F6B5A)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textDecoration: 'none',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    }}
                    aria-label="Open 3D tour in new tab"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: GALLERY WITH IN-FRAME LIGHTBOX */}
          {activeTab === 'gallery' && (
            <div
              id="panel-gallery"
              role="tabpanel"
              aria-labelledby="tab-gallery"
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  color: 'var(--color-on-surface-variant, #414944)',
                }}
              >
                Tap any photo to view in high-resolution detail.
              </Text>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '10px',
                }}
              >
                {project.gallery.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    onClick={() => setLightboxImage(imgUrl)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setLightboxImage(imgUrl);
                      }
                    }}
                    aria-label={`View photo ${idx + 1} of ${project.name}`}
                    style={{
                      position: 'relative',
                      height: '130px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      backgroundColor: '#dae3f4',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.name} photo ${idx + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: DETAILS (4 Structured Cards) */}
          {activeTab === 'details' && (
            <div
              id="panel-details"
              role="tabpanel"
              aria-labelledby="tab-details"
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              {/* 01 Design Goals */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                  borderRadius: 'var(--radius-card, 16px)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  boxShadow: 'var(--shadow-sm)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-primary, #3F6B5A)',
                    letterSpacing: '0.04em',
                  }}
                >
                  01 • Design Goals
                </span>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    lineHeight: '20px',
                    color: 'var(--color-on-surface-variant, #414944)',
                  }}
                >
                  {project.designGoals}
                </Text>
              </div>

              {/* 02 Challenge */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                  borderRadius: 'var(--radius-card, 16px)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  boxShadow: 'var(--shadow-sm)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-secondary, #7b5733)',
                    letterSpacing: '0.04em',
                  }}
                >
                  02 • Challenge
                </span>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    lineHeight: '20px',
                    color: 'var(--color-on-surface-variant, #414944)',
                  }}
                >
                  {project.challenge}
                </Text>
              </div>

              {/* 03 Solution */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                  borderRadius: 'var(--radius-card, 16px)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  boxShadow: 'var(--shadow-sm)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-primary, #3F6B5A)',
                    letterSpacing: '0.04em',
                  }}
                >
                  03 • Engineering Solution
                </span>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    lineHeight: '20px',
                    color: 'var(--color-on-surface-variant, #414944)',
                  }}
                >
                  {project.solution}
                </Text>
              </div>

              {/* 04 Outcome */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                  borderRadius: 'var(--radius-card, 16px)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  boxShadow: 'var(--shadow-sm)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-primary, #3F6B5A)',
                    letterSpacing: '0.04em',
                  }}
                >
                  04 • Turnkey Outcome
                </span>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    lineHeight: '20px',
                    color: 'var(--color-on-surface-variant, #414944)',
                  }}
                >
                  {project.outcome}
                </Text>
              </div>
            </div>
          )}
        </section>

        {/* MODULE 10: BEFORE / AFTER SLIDER WHEN PAIRED IMAGES EXIST */}
        {project.beforeImage && project.afterImage && (
          <section style={{ padding: '0 16px' }}>
            <SectionHeader
              title="Restoration Comparison"
              badge="Before & After"
            />
            <BeforeAfterSlider
              beforeImage={project.beforeImage}
              afterImage={project.afterImage}
              title="Historic Facade Transformation"
              subtitle="Drag slider to compare"
            />
          </section>
        )}

        {/* MODULE 14: CONSULTATION CTA */}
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
              Inspired by {project.name}?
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
              Discuss a Similar Project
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
              Connect with our master builders to review spatial requirements, homesite zoning, and design concepts.
            </Text>
            <Button
              variant="primary"
              fullWidth
              onPress={() => navigate('/contact')}
              icon={<Calendar size={18} />}
            >
              Request a Free Consultation
            </Button>
          </div>
        </section>
      </main>

      {/* In-Frame Lightbox Modal (Strict Containment: Positioned absolute inside the screen container) */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="High-resolution image viewer"
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 150,
            backgroundColor: 'rgba(19, 28, 40, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'lightbox-fade 0.2s ease-out',
          }}
        >
          <style>{`
            @keyframes lightbox-fade {
              from { opacity: 0; transform: scale(0.96); }
              to { opacity: 1; transform: scale(1); }
            }
          `}</style>
          <button
            onClick={() => setLightboxImage(null)}
            aria-label="Close photo viewer"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>

          <img
            src={lightboxImage}
            alt="High-resolution architectural photograph"
            style={{
              maxWidth: '100%',
              maxHeight: '75%',
              borderRadius: '12px',
              objectFit: 'contain',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
            }}
          />
        </div>
      )}
    </div>
  );
};

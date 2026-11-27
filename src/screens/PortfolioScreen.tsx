import React, { useState, useMemo } from 'react';
import { Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { projectsData, galleryPhotos, GalleryPhoto } from '../data/projects';
import {
  Chip,
  ProjectCard,
  BeforeAfterSlider,
  Button,
} from '../components/ui';
import { Inbox, X, Maximize2 } from 'lucide-react';

type CategoryFilter = 'All' | 'Custom Homes' | 'Kitchens' | 'Bathrooms' | 'Additions' | 'Whole-Home Renovations' | 'Basements';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Custom Homes',
  'Whole-Home Renovations',
  'Kitchens',
  'Additions',
  'Basements',
  'Bathrooms',
];

export const PortfolioScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Exterior' | 'Kitchens' | 'Bathrooms'>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  useDocumentHead({
    title: "Portfolio",
    description: "Explore custom home estates, historic restorations, artisanal kitchens, and additions across Chicagoland.",
    canonicalPath: "/portfolio",
  });

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      return matchesCategory;
    });
  }, [selectedCategory]);

  // Before & After projects from screenshot
  const beforeAfterProjects = useMemo(() => {
    return projectsData.filter((p) => p.beforeImage && p.afterImage);
  }, []);

  // Filtered gallery photos for "More of Our Work"
  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return galleryPhotos;
    return galleryPhotos.filter((p) => p.category === galleryFilter);
  }, [galleryFilter]);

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
        <div>
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            Portfolio
          </Text>
        </div>

        <Pressable
          onPress={() => navigate('/contact')}
          accessibilityRole="button"
          accessibilityLabel="Consultation"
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
          <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', fontWeight: 600, color: '#ffffff' }}>
            Consultation
          </Text>
        </Pressable>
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
        {/* SECTION 1: 3D Model Projects */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ padding: '0 16px' }}>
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
              Our 3D Models
            </span>
          </div>

          {/* Horizontal Scrolling Filter Chips */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingLeft: '16px',
              paddingRight: '16px',
              scrollbarWidth: 'none',
            }}
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                active={selectedCategory === cat}
                onPress={() => setSelectedCategory(cat)}
              />
            ))}
          </div>

          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredProjects.length === 0 ? (
              <div
                style={{
                  padding: '36px 20px',
                  borderRadius: 'var(--radius-card, 16px)',
                  backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-outline, #717974)',
                  }}
                >
                  <Inbox size={26} />
                </div>
                <Text
                  as="h3"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--color-on-surface, #131c28)',
                  }}
                >
                  No projects in this category
                </Text>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'var(--color-on-surface-variant, #414944)',
                    maxWidth: '280px',
                  }}
                >
                  Try selecting another category or resetting filters.
                </Text>
                <Button
                  variant="secondary"
                  size="sm"
                  onPress={() => setSelectedCategory('All')}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))
            )}
          </div>
        </section>

        {/* SECTION 2: Before & After Transformation Cards */}
        {beforeAfterProjects.length > 0 && (
          <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
              Transformations
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {beforeAfterProjects.map((proj) => (
                <BeforeAfterSlider
                  key={proj.slug}
                  beforeImage={proj.beforeImage!}
                  afterImage={proj.afterImage!}
                  title={proj.name}
                  location={proj.location}
                  onDetailsPress={() => navigate(`/portfolio/${proj.slug}`)}
                />
              ))}
            </div>
          </section>
        )}

        {/* SECTION 3: Photo Gallery */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ padding: '0 16px' }}>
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
              Gallery
            </span>
          </div>

          {/* Subcategory Chips for Gallery */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingLeft: '16px',
              paddingRight: '16px',
              scrollbarWidth: 'none',
            }}
          >
            {(['All', 'Exterior', 'Kitchens', 'Bathrooms'] as const).map((cat) => (
              <Chip
                key={cat}
                label={cat}
                active={galleryFilter === cat}
                onPress={() => setGalleryFilter(cat)}
              />
            ))}
          </div>

          {/* 2-Column Photo Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              padding: '0 16px',
            }}
          >
            {filteredGallery.map((photo) => (
              <Pressable
                key={photo.id}
                onPress={() => setLightboxPhoto(photo)}
                accessibilityRole="button"
                accessibilityLabel={`View ${photo.title}`}
                style={({ pressed, hovered }) => ({
                  position: 'relative',
                  height: '140px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  backgroundColor: '#dae3f4',
                  border: '1px solid var(--color-border-delicate, #e2e0d8)',
                  boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  transform: pressed ? 'scale(0.97)' : hovered ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                })}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(19, 28, 40, 0.75) 0%, transparent 60%)',
                  }}
                />

                {/* Enlarge icon */}
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                  }}
                >
                  <Maximize2 size={13} />
                </div>

                {/* Photo Title Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    right: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#ffffff',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {photo.title}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '10px',
                      color: 'var(--color-secondary-fixed, #ffdcbe)',
                    }}
                  >
                    {photo.location}
                  </span>
                </div>
              </Pressable>
            ))}
          </div>
        </section>
      </main>

      {/* Lightbox Modal (Contained within frame) */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(10, 15, 22, 0.95)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '16px 16px calc(var(--safe-bottom, 24px) + 16px) 16px',
            animation: 'fadeIn 0.2s ease-out',
          }}
        >
          {/* Lightbox Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--color-secondary-fixed, #ffdcbe)',
                  letterSpacing: '0.05em',
                }}
              >
                {lightboxPhoto.category} • {lightboxPhoto.location}
              </span>
              <Text
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '17px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                {lightboxPhoto.title}
              </Text>
            </div>

            <button
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close enlarged photo"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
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
          </div>

          {/* Large Image Preview */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px 0',
              overflow: 'hidden',
            }}
          >
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.title}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: '12px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }}
            />
          </div>

          {/* Lightbox Footer */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              variant="secondary"
              fullWidth
              onPress={() => setLightboxPhoto(null)}
            >
              Close
            </Button>
            <Button
              variant="primary"
              fullWidth
              onPress={() => {
                setLightboxPhoto(null);
                navigate('/contact');
              }}
            >
              Consult On This Style
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

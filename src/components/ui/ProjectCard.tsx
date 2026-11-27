import React from 'react';
import { View, Text, Pressable } from '../rn';
import { useNavigate } from 'react-router-dom';
import { MapPin, Box, Home } from 'lucide-react';
import { ProjectItem } from '../../data/projects';

export interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  variant?: 'grid' | 'compact' | 'full';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  compact = false,
  variant,
}) => {
  const navigate = useNavigate();
  const isGrid = variant === 'grid';

  const handleImageClick = () => {
    if (project.tourUrl) {
      window.open(project.tourUrl, '_blank', 'noopener,noreferrer');
    } else {
      navigate(`/portfolio/${project.slug}`);
    }
  };

  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        width: isGrid ? '100%' : compact ? '260px' : '100%',
        flexShrink: (!isGrid && compact) ? 0 : undefined,
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      {/* Project Cover Photo - Click to view 3D Model or Details */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleImageClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleImageClick();
          }
        }}
        aria-label={project.tourUrl ? `Click to open 3D model for ${project.name}` : `View details for ${project.name}`}
        style={{
          position: 'relative',
          width: '100%',
          height: isGrid ? '115px' : compact ? '145px' : '205px',
          overflow: 'hidden',
          backgroundColor: '#dae3f4',
          cursor: 'pointer',
        }}
      >
        <img
          src={project.coverImage}
          alt={project.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
          }}
        />

        {/* Gradient Scrim */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(19, 28, 40, 0.6) 0%, transparent 60%)',
          }}
        />

        {/* 3D Model Badge Overlay */}
        {project.tourUrl && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              window.open(project.tourUrl, '_blank', 'noopener,noreferrer');
            }}
            style={{
              position: 'absolute',
              top: isGrid ? '6px' : '12px',
              right: isGrid ? '6px' : '12px',
              padding: isGrid ? '3px 8px' : '6px 14px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(31, 74, 56, 0.92)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: '#ffffff',
              fontSize: isGrid ? '10px' : '12px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: isGrid ? '3px' : '6px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
              cursor: 'pointer',
            }}
          >
            <Box size={isGrid ? 11 : 14} color="#ffffff" />
            <span>3D Model</span>
          </div>
        )}

        {/* Category Pill Tag */}
        <div
          style={{
            position: 'absolute',
            bottom: isGrid ? '6px' : '12px',
            left: isGrid ? '6px' : '12px',
            padding: isGrid ? '3px 8px' : '6px 14px',
            borderRadius: '9999px',
            backgroundColor: '#ffffff',
            color: 'var(--color-on-surface, #131c28)',
            fontSize: isGrid ? '10px' : '12px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: isGrid ? '3px' : '6px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.16)',
            maxWidth: isGrid ? '85%' : undefined,
            overflow: 'hidden',
          }}
        >
          <Home size={isGrid ? 11 : 15} color="var(--color-primary, #3F6B5A)" style={{ flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {project.category}
          </span>
        </div>
      </div>

      {/* Project Details Below Photo */}
      <View
        style={{
          padding: isGrid ? '10px 12px 12px 12px' : '14px 16px 16px 16px',
          gap: isGrid ? '4px' : '6px',
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <View style={{ gap: isGrid ? '2px' : '4px' }}>
          {/* Line 1: Title */}
          <Pressable
            onPress={() => navigate(`/portfolio/${project.slug}`)}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${project.name}`}
            style={{ cursor: 'pointer' }}
          >
            <Text
              as="h3"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: isGrid ? '14px' : '18px',
                lineHeight: isGrid ? '18px' : '24px',
                fontWeight: isGrid ? 600 : 700,
                color: 'var(--color-on-surface, #131c28)',
                display: isGrid ? '-webkit-box' : undefined,
                WebkitLineClamp: isGrid ? 2 : undefined,
                WebkitBoxOrient: isGrid ? 'vertical' : undefined,
                overflow: isGrid ? 'hidden' : undefined,
                textOverflow: isGrid ? 'ellipsis' : undefined,
              }}
            >
              {project.name}
            </Text>
          </Pressable>

          {/* Line 2: Specs */}
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: isGrid ? '11px' : '13px',
              lineHeight: isGrid ? '15px' : '18px',
              color: 'var(--color-on-surface-variant, #414944)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {project.specs.sqft} {project.specs.beds ? `• ${project.specs.beds}` : ''}
          </Text>
        </View>

        {/* Line 3: Bottom Row - Location on Left, Details on Right */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: isGrid ? '4px' : '6px',
          }}
        >
          {project.location ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', minWidth: 0, overflow: 'hidden' }}>
              <MapPin size={isGrid ? 12 : 15} color="var(--color-secondary, #7b5733)" style={{ flexShrink: 0 }} />
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: isGrid ? '11px' : '13px',
                  fontWeight: 500,
                  color: 'var(--color-on-surface, #131c28)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {project.location}
              </Text>
            </div>
          ) : <div />}

          <Pressable
            onPress={() => navigate(`/portfolio/${project.slug}`)}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${project.name}`}
            style={({ hovered }) => ({
              color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
              cursor: 'pointer',
              flexShrink: 0,
            })}
          >
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: isGrid ? '11.5px' : '14px',
                fontWeight: 700,
                color: 'inherit',
              }}
            >
              Details
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

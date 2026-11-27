import React from 'react';
import { View, Text, Pressable } from '../rn';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface ServiceCardProps {
  slug: string;
  title: string;
  badge?: string;
  tagline?: string;
  shortDescription?: string;
  image: string;
  variant?: 'grid' | 'compact' | 'full';
  compact?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  slug,
  title,
  badge,
  tagline,
  shortDescription,
  image,
  variant,
  compact = false,
}) => {
  const navigate = useNavigate();
  const isGrid = variant === 'grid' || (!compact && !variant);

  if (isGrid) {
    return (
      <Pressable
        onPress={() => navigate(`/services/${slug}`)}
        accessibilityRole="button"
        accessibilityLabel={`View ${title} details`}
        style={({ pressed, hovered }) => ({
          borderRadius: 'var(--radius-card, 16px)',
          backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
          border: '1px solid var(--color-border-delicate, #e2e0d8)',
          boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          transform: pressed ? 'scale(0.97)' : hovered ? 'translateY(-2px)' : 'none',
          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          cursor: 'pointer',
          textDecoration: 'none',
        })}
      >
        {/* Photo Container */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '115px',
            overflow: 'hidden',
            backgroundColor: '#dae3f4',
          }}
        >
          <img
            src={image}
            alt={title}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transition: 'transform 0.4s ease',
            }}
          />
          {/* Subtle bottom gradient */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(19, 28, 40, 0.45) 0%, transparent 60%)',
            }}
          />
          {badge && (
            <div
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                padding: '2px 8px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(6px)',
                color: 'var(--color-primary, #3F6B5A)',
                fontSize: '9.5px',
                fontWeight: 700,
                letterSpacing: '0.03em',
                maxWidth: '90%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
              }}
            >
              {badge}
            </div>
          )}
        </div>

        {/* Clean Content Area (No unnecessary descriptions) */}
        <View
          style={{
            padding: '10px 12px 12px 12px',
            flex: 1,
            justifyContent: 'space-between',
            gap: '6px',
          }}
        >
          <View style={{ gap: '2px' }}>
            <Text
              as="h3"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                lineHeight: '18px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </Text>

            {tagline && (
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  lineHeight: '15px',
                  color: 'var(--color-on-surface-variant, #414944)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {tagline}
              </Text>
            )}
          </View>

          {/* Action indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '4px',
              borderTop: '1px solid var(--color-surface-container, #eff4ff)',
              color: 'var(--color-primary, #3F6B5A)',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            <span>Learn more</span>
            <ArrowRight size={13} />
          </div>
        </View>
      </Pressable>
    );
  }

  // Horizontal Compact Card (for HomeScreen horizontal scroll)
  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        width: '260px',
        flexShrink: 0,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '140px',
          overflow: 'hidden',
          backgroundColor: '#dae3f4',
        }}
      >
        <img
          src={image}
          alt={title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(27, 36, 48, 0.6) 0%, transparent 60%)',
          }}
        />
        {badge && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              padding: '3px 10px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(8px)',
              color: 'var(--color-primary, #3F6B5A)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}
          >
            {badge}
          </div>
        )}
      </div>

      <View style={{ padding: '14px', gap: '6px', flex: 1, justifyContent: 'space-between' }}>
        <View style={{ gap: '3px' }}>
          <Text
            as="h3"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '16px',
              lineHeight: '22px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            {title}
          </Text>
          {shortDescription && (
            <Text
              numberOfLines={2}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                lineHeight: '17px',
                color: 'var(--color-on-surface-variant, #414944)',
              }}
            >
              {shortDescription}
            </Text>
          )}
        </View>

        <Pressable
          onPress={() => navigate(`/services/${slug}`)}
          accessibilityRole="button"
          accessibilityLabel={`Learn more about ${title}`}
          style={({ hovered }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '6px',
            color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
            cursor: 'pointer',
          })}
        >
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 600,
              color: 'inherit',
            }}
          >
            Learn More
          </Text>
          <ArrowRight size={15} />
        </Pressable>
      </View>
    </View>
  );
};

import React, { useState } from 'react';
import { View, Text, Pressable } from '../rn';
import { Play, ChevronDown, ChevronUp } from 'lucide-react';

export interface VideoCardProps {
  title: string;
  url: string;
  thumbnail: string;
  captionOrTranscript?: string;
  duration?: string;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  title,
  url,
  thumbnail,
  captionOrTranscript,
  duration,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        width: '280px',
        flexShrink: 0,
      }}
    >
      {/* Video Window / Facade */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '160px',
          backgroundColor: '#1b2430',
          overflow: 'hidden',
        }}
      >
        {isPlaying ? (
          <iframe
            src={`${url}?autoplay=1&mute=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          />
        ) : (
          <div
            onClick={() => setIsPlaying(true)}
            role="button"
            tabIndex={0}
            aria-label={`Play video: ${title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setIsPlaying(true);
              }
            }}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              backgroundImage: `url(${thumbnail})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Dark gradient scrim */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(19, 28, 40, 0.4)',
              }}
            />

            {/* Play Button Icon */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-primary, #3F6B5A)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                transition: 'transform 0.15s ease',
              }}
            >
              <Play size={22} fill="currentColor" style={{ marginLeft: '3px' }} />
            </div>

            {duration && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  right: '8px',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(0, 0, 0, 0.75)',
                  color: '#ffffff',
                  fontSize: '11px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                  zIndex: 2,
                }}
              >
                {duration}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Card Info */}
      <View style={{ padding: '14px', gap: '8px' }}>
        <Text
          as="h4"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            lineHeight: '20px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
          }}
        >
          {title}
        </Text>

        {captionOrTranscript && (
          <View style={{ gap: '6px' }}>
            <Pressable
              onPress={() => setShowTranscript(!showTranscript)}
              style={({ hovered }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: '4px',
                color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
                cursor: 'pointer',
              })}
              accessibilityRole="button"
              accessibilityLabel="Toggle video summary"
            >
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'inherit',
                }}
              >
                {showTranscript ? "Hide Transcript" : "View Transcript"}
              </Text>
              {showTranscript ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </Pressable>

            {showTranscript && (
              <View
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  marginTop: '2px',
                }}
              >
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    lineHeight: '17px',
                    color: 'var(--color-on-surface-variant, #414944)',
                  }}
                >
                  {captionOrTranscript}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

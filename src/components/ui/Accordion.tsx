import React, { useState } from 'react';
import { View, Text, Pressable } from '../rn';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemProps {
  id: string;
  number?: string;
  title: string;
  content: React.ReactNode;
  defaultExpanded?: boolean;
  badge?: string;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  number,
  title,
  content,
  defaultExpanded = false,
  badge,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
      }}
    >
      <Pressable
        onPress={() => setExpanded(!expanded)}
        accessibilityRole="button"
        accessibilityLabel={`${title}, accordion item`}
        id={`faq-btn-${id}`}
        aria-expanded={expanded}
        aria-controls={`faq-panel-${id}`}
        style={({ hovered }) => ({
          width: '100%',
          padding: '16px',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          backgroundColor: hovered ? 'var(--color-surface-container-low, #eff4ff)' : 'transparent',
          cursor: 'pointer',
          boxSizing: 'border-box',
        })}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
          {number && (
            <View
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '9999px',
                backgroundColor: expanded ? 'rgba(63, 107, 90, 0.12)' : 'var(--color-surface-container-low, #eff4ff)',
                alignItems: 'center',
                justifyContent: 'center',
                color: expanded ? 'var(--color-primary, #3F6B5A)' : 'var(--color-tertiary, #444c48)',
                fontSize: '12px',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {number}
            </View>
          )}
          <View style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                lineHeight: '22px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
                textAlign: 'left',
              }}
            >
              {title}
            </Text>
            {badge && (
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '10px',
                  fontWeight: 600,
                  color: 'var(--color-secondary, #7b5733)',
                  marginTop: '2px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                {badge}
              </span>
            )}
          </View>
        </View>

        <View
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
            alignItems: 'center',
            justifyContent: 'center',
            color: expanded ? 'var(--color-primary, #3F6B5A)' : 'var(--color-outline, #717974)',
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.25s ease',
            flexShrink: 0,
          }}
        >
          <ChevronDown size={18} />
        </View>
      </Pressable>

      {expanded && (
        <div
          id={`faq-panel-${id}`}
          role="region"
          aria-labelledby={`faq-btn-${id}`}
          style={{
            padding: '0 16px 16px 16px',
            color: 'var(--color-on-surface-variant, #414944)',
            fontSize: '14px',
            lineHeight: '22px',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <div
            style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '10px',
              borderLeft: '3px solid var(--color-primary, #3F6B5A)',
            }}
          >
            {content}
          </div>
        </div>
      )}
    </View>
  );
};

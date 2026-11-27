import React from 'react';
import { View, Text, Pressable } from '../rn';
import { ChevronRight } from 'lucide-react';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  actionText?: string;
  onAction?: () => void;
  serif?: boolean;
  style?: React.CSSProperties;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  badge,
  actionText,
  onAction,
  serif = true,
  style,
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: '12px',
        ...style,
      }}
    >
      <View style={{ gap: '2px', minWidth: 0, flex: 1 }}>
        {badge && (
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--color-secondary, #7b5733)',
              marginBottom: '2px',
            }}
          >
            {badge}
          </Text>
        )}
        <Text
          as="h2"
          style={{
            fontFamily: serif ? 'var(--font-display)' : 'var(--font-sans)',
            fontSize: '20px',
            lineHeight: '26px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
            letterSpacing: serif ? '-0.015em' : '-0.01em',
          }}
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              color: 'var(--color-on-surface-variant, #414944)',
              lineHeight: '18px',
            }}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {actionText && (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={`${actionText} for ${title}`}
          style={({ hovered }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            gap: '2px',
            paddingLeft: '12px',
            color: hovered ? 'var(--color-primary-dark, #265343)' : 'var(--color-primary, #3F6B5A)',
            flexShrink: 0,
            cursor: 'pointer',
          })}
        >
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              fontWeight: 600,
              color: 'inherit',
            }}
          >
            {actionText}
          </Text>
          <ChevronRight size={16} />
        </Pressable>
      )}
    </View>
  );
};

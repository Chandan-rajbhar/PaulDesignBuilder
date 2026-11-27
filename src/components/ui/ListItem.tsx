import React from 'react';
import { View, Text, Pressable } from '../rn';
import { ChevronRight } from 'lucide-react';

export interface ListItemProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  onPress?: () => void;
  showChevron?: boolean;
  style?: React.CSSProperties;
  badge?: string;
}

export const ListItem: React.FC<ListItemProps> = ({
  icon,
  title,
  subtitle,
  trailing,
  onPress,
  showChevron = true,
  style,
  badge,
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ hovered }) => ({
        width: '100%',
        minHeight: '56px',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        backgroundColor: hovered ? 'var(--color-surface-container-low, #eff4ff)' : 'transparent',
        transition: 'background-color 0.15s ease',
        cursor: 'pointer',
        boxSizing: 'border-box',
        ...style,
      })}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '14px', flex: 1, minWidth: 0, paddingRight: '8px' }}>
        {icon && (
          <View
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-primary, #3F6B5A)',
              flexShrink: 0,
            }}
          >
            {icon}
          </View>
        )}
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: '6px' }}>
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {title}
            </Text>
            {badge && (
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--color-primary-fixed, #bdedd7)',
                  color: 'var(--color-on-primary-fixed, #002116)',
                }}
              >
                {badge}
              </span>
            )}
          </View>
          {subtitle && (
            <Text
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                color: 'var(--color-on-surface-variant, #414944)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                marginTop: '1px',
              }}
            >
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
        {trailing}
        {showChevron && (
          <ChevronRight size={18} color="var(--color-outline, #717974)" />
        )}
      </View>
    </Pressable>
  );
};

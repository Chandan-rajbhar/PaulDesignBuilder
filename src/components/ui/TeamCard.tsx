import React from 'react';
import { View, Text } from '../rn';
import { TeamMember } from '../../data/team';
import { Shield } from 'lucide-react';

export interface TeamCardProps {
  member?: TeamMember;
  isPlaceholderNotice?: boolean;
}

export const TeamCard: React.FC<TeamCardProps> = ({
  member,
  isPlaceholderNotice = false,
}) => {
  if (isPlaceholderNotice || !member) {
    return (
      <View
        style={{
          borderRadius: 'var(--radius-card, 16px)',
          backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
          border: '1px dashed var(--color-border-delicate, #e2e0d8)',
          padding: '20px',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          textAlign: 'center',
        }}
      >
        <View
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-surface-container, #e5eeff)',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary, #3F6B5A)',
          }}
        >
          <Shield size={24} />
        </View>
        <Text
          as="h3"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '17px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
          }}
        >
          Team profiles coming soon
        </Text>
        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            color: 'var(--color-on-surface-variant, #414944)',
            maxWidth: '300px',
            textAlign: 'center',
          }}
        >
          Detailed leadership biographies, architectural credentials, and superintendent profiles will be updated shortly by the owner.
        </Text>
      </View>
    );
  }

  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        padding: '16px',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: '14px',
      }}
    >
      <View
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '9999px',
          backgroundColor: member.initial === 'P' ? 'var(--color-primary, #3F6B5A)' : 'var(--color-secondary-timber, #A47C55)',
          color: '#ffffff',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          fontWeight: 600,
          flexShrink: 0,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        {member.initial}
      </View>

      <View style={{ flex: 1, minWidth: 0, gap: '2px' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text
            as="h4"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            {member.name}
            {member.isPlaceholder && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  color: 'var(--color-outline, #717974)',
                  marginLeft: '4px',
                }}
              >
                [Sample Profile]
              </span>
            )}
          </Text>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              textTransform: 'uppercase',
              padding: '2px 6px',
              borderRadius: '4px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              color: 'var(--color-primary, #3F6B5A)',
            }}
          >
            Leadership
          </span>
        </View>

        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--color-secondary, #7b5733)',
          }}
        >
          {member.role}
        </Text>

        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            lineHeight: '17px',
            color: 'var(--color-on-surface-variant, #414944)',
            marginTop: '4px',
          }}
        >
          {member.bio}
        </Text>
      </View>
    </View>
  );
};

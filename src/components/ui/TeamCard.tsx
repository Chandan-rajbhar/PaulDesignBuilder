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
      {/* Team Member Photo */}
      {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '12px',
            objectFit: 'cover',
            flexShrink: 0,
            border: '1px solid var(--color-border-delicate, #e2e0d8)',
            boxShadow: 'var(--shadow-sm)',
          }}
        />
      ) : (
        <View
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '12px',
            backgroundColor: 'var(--color-primary, #3F6B5A)',
            color: '#ffffff',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontSize: '24px',
            fontWeight: 600,
            flexShrink: 0,
          }}
        >
          {member.initial}
        </View>
      )}

      {/* Member Details */}
      <View style={{ flex: 1, minWidth: 0, gap: '4px' }}>
        <Text
          as="h4"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '16px',
            fontWeight: 700,
            color: 'var(--color-on-surface, #131c28)',
          }}
        >
          {member.name}
        </Text>

        {/* List of titles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '2px' }}>
          {member.titles.map((title, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                lineHeight: '17px',
                color: idx === 0 ? 'var(--color-secondary, #7b5733)' : 'var(--color-on-surface-variant, #414944)',
                fontWeight: idx === 0 ? 600 : 400,
              }}
            >
              {title}
            </span>
          ))}
        </div>
      </View>
    </View>
  );
};

import React from 'react';
import { View, Text } from '../rn';
import { processSteps, processNote } from '../../data/process';
import { MessageSquare, Compass, FileCheck, Hammer, Key } from 'lucide-react';

export const ProgressSteps: React.FC = () => {
  const getIcon = (icon: string) => {
    switch (icon) {
      case 'message-square':
        return <MessageSquare size={18} />;
      case 'compass':
        return <Compass size={18} />;
      case 'file-check':
        return <FileCheck size={18} />;
      case 'hammer':
        return <Hammer size={18} />;
      case 'key':
        return <Key size={18} />;
      default:
        return <Compass size={18} />;
    }
  };

  return (
    <View
      style={{
        borderRadius: 'var(--radius-card, 16px)',
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: 'var(--shadow-sm)',
        padding: '20px 16px',
        gap: '16px',
      }}
      accessibilityRole="region"
      aria-label="5-Step Project Process"
    >
      <View style={{ gap: '16px' }}>
        {processSteps.map((step, idx) => {
          const isLast = idx === processSteps.length - 1;
          return (
            <View key={step.step} style={{ flexDirection: 'row', gap: '14px', position: 'relative' }}>
              {/* Vertical connector line */}
              {!isLast && (
                <div
                  style={{
                    position: 'absolute',
                    top: '32px',
                    left: '17px',
                    bottom: '-16px',
                    width: '2px',
                    backgroundColor: 'var(--color-primary-fixed-dim, #a2d1bc)',
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Step indicator circle */}
              <View
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-primary, #3F6B5A)',
                  color: '#ffffff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 6px rgba(63, 107, 90, 0.25)',
                  zIndex: 2,
                }}
              >
                {getIcon(step.icon)}
              </View>

              {/* Step details */}
              <View style={{ flex: 1, minWidth: 0, paddingTop: '2px' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: 'var(--color-secondary, #7b5733)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Step 0{step.step}
                  </span>
                  <Text
                    as="h3"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    {step.title}
                  </Text>
                </View>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--color-primary, #3F6B5A)',
                    marginTop: '1px',
                  }}
                >
                  {step.subtitle}
                </Text>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    lineHeight: '18px',
                    color: 'var(--color-on-surface-variant, #414944)',
                    marginTop: '4px',
                  }}
                >
                  {step.description}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Mandatory Timeline Note per prompt */}
      <View
        style={{
          marginTop: '6px',
          padding: '10px 14px',
          borderRadius: '10px',
          backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
          border: '1px dashed var(--color-border-delicate, #e2e0d8)',
        }}
      >
        <Text
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            color: 'var(--color-on-surface-variant, #414944)',
            fontStyle: 'italic',
            textAlign: 'center',
          }}
        >
          * Note: {processNote}
        </Text>
      </View>
    </View>
  );
};

import React from 'react';
import { View, Text, Pressable } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { Sheet } from '../components/ui';
import { brandConfig } from '../config/brand';
import { Calendar, PhoneCall, Mail, ChevronRight, Zap, AlertCircle } from 'lucide-react';

export interface QuickActionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickActionsSheet: React.FC<QuickActionsSheetProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleRequestConsultation = () => {
    onClose();
    navigate('/contact');
  };

  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      title="Quick Actions"
      subtitle="Connect directly with Paul Design Builders"
      badge="Direct Concierge"
    >
      <View style={{ gap: '14px', paddingTop: '4px' }}>
        {/* Action 1: Request Free Consultation (Hero Card) */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleRequestConsultation}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleRequestConsultation();
            }
          }}
          style={{
            position: 'relative',
            backgroundColor: 'var(--color-primary, #3F6B5A)',
            color: '#ffffff',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: 'var(--shadow-md)',
            cursor: 'pointer',
            overflow: 'hidden',
            transition: 'transform 0.15s ease',
          }}
        >
          {/* Subtle background ambient graphic */}
          <div
            style={{
              position: 'absolute',
              right: '-20px',
              bottom: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              pointerEvents: 'none',
            }}
          />

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 8px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-secondary-fixed, #ffdcbe)',
                color: 'var(--color-on-secondary-fixed, #2c1600)',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}
            >
              <Zap size={12} fill="currentColor" />
              Fastest Response
            </span>
            <ChevronRight size={18} color="#baead4" />
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '12px' }}>
            <View
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Calendar size={22} color="#ffffff" />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text
                as="h3"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                Request a Free Consultation
              </Text>
              <Text
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  lineHeight: '18px',
                  color: 'var(--color-on-primary-container, #baead4)',
                  marginTop: '2px',
                }}
              >
                Schedule an on-site property review or architectural studio meeting
              </Text>
            </View>
          </View>
        </div>

        {/* Action 2: Direct Call (Only if phone configured) */}
        {brandConfig.phone && (
          <a
            href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 16px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '16px',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              textDecoration: 'none',
              color: 'var(--color-on-surface, #131c28)',
              boxShadow: 'var(--shadow-sm)',
              transition: 'background-color 0.15s ease',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0, paddingRight: '8px' }}>
              <View
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-fixed, #bdedd7)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-on-primary-fixed, #002116)',
                  flexShrink: 0,
                }}
              >
                <PhoneCall size={20} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: '6px' }}>
                  <Text
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Call Our Master Builder
                  </Text>
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-primary, #3F6B5A)',
                      display: 'inline-block',
                    }}
                    title="Available now"
                  />
                </View>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'var(--color-on-surface-variant, #414944)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    marginTop: '2px',
                  }}
                >
                  {brandConfig.phone} • Direct line
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color="var(--color-outline, #717974)" />
          </a>
        )}

        {/* Action 3: Email Inquiry (Only if email configured) */}
        {brandConfig.email && (
          <a
            href={`mailto:${brandConfig.email}?subject=Project%20Consultation%20Inquiry`}
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 16px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              borderRadius: '16px',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              textDecoration: 'none',
              color: 'var(--color-on-surface, #131c28)',
              boxShadow: 'var(--shadow-sm)',
              transition: 'background-color 0.15s ease',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0, paddingRight: '8px' }}>
              <View
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-secondary-container, #fecea1)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-on-secondary-container, #795632)',
                  flexShrink: 0,
                }}
              >
                <Mail size={20} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: 'var(--color-on-surface, #131c28)',
                  }}
                >
                  Send an Email Inquiry
                </Text>
                <Text
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'var(--color-on-surface-variant, #414944)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    marginTop: '2px',
                  }}
                >
                  {brandConfig.email} • Attach plans or photos
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color="var(--color-outline, #717974)" />
          </a>
        )}

        {/* Priority Notice Callout */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '12px 14px',
            borderRadius: '12px',
            backgroundColor: 'rgba(254, 206, 161, 0.28)',
            color: 'var(--color-secondary, #7b5733)',
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              lineHeight: '17px',
              color: 'var(--color-on-surface-variant, #414944)',
            }}
          >
            <strong style={{ color: 'var(--color-secondary, #7b5733)', fontWeight: 600 }}>
              Active Project Advisory:
            </strong>{' '}
            For urgent jobsite or permit inquiries, direct phone contact is prioritized.
          </Text>
        </View>

        {/* Dismiss / Cancel Button */}
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Dismiss quick actions"
          style={({ pressed, hovered }) => ({
            width: '100%',
            height: '46px',
            borderRadius: '12px',
            backgroundColor: hovered ? 'var(--color-surface-container, #e5eeff)' : 'var(--color-surface-container-low, #eff4ff)',
            alignItems: 'center',
            justifyContent: 'center',
            transform: pressed ? 'scale(0.98)' : 'none',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          })}
        >
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            Cancel / Close
          </Text>
        </Pressable>
      </View>
    </Sheet>
  );
};

import React from 'react';
import { Text } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { faqsData } from '../data/faqs';
import { AccordionItem, IconButton } from '../components/ui';
import { ArrowLeft } from 'lucide-react';

export const FaqsScreen: React.FC = () => {
  const navigate = useNavigate();

  useDocumentHead({
    title: "FAQs",
    description: "Frequently asked questions about custom home building estimates, architectural drawings, project timelines, and permits.",
    canonicalPath: "/faqs",
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-surface, #f8f9ff)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Sub-Navigation Bar with Back */}
      <div
        style={{
          height: '48px',
          paddingLeft: '12px',
          paddingRight: '12px',
          backgroundColor: 'var(--color-surface, #f8f9ff)',
          borderBottom: '1px solid var(--color-border-delicate, #e2e0d8)',
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconButton
            icon={<ArrowLeft size={18} />}
            accessibilityLabel="Back"
            onPress={() => navigate(-1)}
            size={36}
          />
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            Frequently Asked Questions
          </Text>
        </div>
      </div>

      {/* Main Scroll Content */}
      <main
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingTop: '16px',
          paddingBottom: 'calc(var(--tab-bar-height, 68px) + 16px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {/* Accordion List */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {faqsData.map((faq, idx) => (
            <AccordionItem
              key={faq.id}
              id={faq.id}
              number={`0${idx + 1}`}
              title={faq.question}
              content={<Text>{faq.answer}</Text>}
              defaultExpanded={idx === 0}
            />
          ))}
        </section>
      </main>
    </div>
  );
};

import React, { useState } from 'react';
import { Text } from '../components/rn';
import { useNavigate } from 'react-router-dom';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { faqsData } from '../data/faqs';
import { brandConfig } from '../config/brand';
import { AccordionItem, Chip, IconButton } from '../components/ui';
import { Search, ArrowLeft, PhoneCall, Inbox } from 'lucide-react';

export const FaqsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useDocumentHead({
    title: "FAQs",
    description: "Frequently asked questions about custom home building estimates, architectural drawings, project timelines, and permits.",
    canonicalPath: "/faqs",
  });

  const filteredFaqs = faqsData.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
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
      {/* Top Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          right: 0,
          height: '56px',
          paddingLeft: '16px',
          paddingRight: '16px',
          backgroundColor: 'rgba(248, 249, 255, 0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--color-border-delicate, #e2e0d8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 30,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconButton
            icon={<ArrowLeft size={20} />}
            accessibilityLabel="Back"
            onPress={() => navigate(-1)}
            size={40}
          />
          <Text
            as="h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
            }}
          >
            Frequently Asked Questions
          </Text>
        </div>

        {brandConfig.phone && (
          <a
            href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
            aria-label="Direct phone line"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-primary, #3F6B5A)',
              textDecoration: 'none',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
            }}
          >
            <PhoneCall size={17} />
          </a>
        )}
      </header>

      {/* Main Scroll Content */}
      <main
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingTop: '16px',
          paddingBottom: 'calc(var(--tab-bar-height, 68px) + var(--safe-bottom, 24px) + 32px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {/* Search Field */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '14px',
                color: 'var(--color-outline, #717974)',
                display: 'flex',
                alignItems: 'center',
                pointerEvents: 'none',
              }}
            >
              <Search size={18} />
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. permits, costs, timelines)..."
              aria-label="Search questions"
              style={{
                width: '100%',
                height: '46px',
                paddingLeft: '40px',
                paddingRight: '16px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
                color: 'var(--color-on-surface, #131c28)',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                outline: 'none',
              }}
            />
          </div>
        </section>

        {/* Category Filter Chips */}
        <section
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingLeft: '16px',
            paddingRight: '16px',
            scrollbarWidth: 'none',
          }}
        >
          <Chip
            label="All Questions"
            active={selectedCategory === 'all'}
            onPress={() => setSelectedCategory('all')}
          />
          <Chip
            label="Estimates & Budgets"
            active={selectedCategory === 'estimates'}
            onPress={() => setSelectedCategory('estimates')}
          />
          <Chip
            label="Architectural Design"
            active={selectedCategory === 'architectural'}
            onPress={() => setSelectedCategory('architectural')}
          />
          <Chip
            label="Timelines"
            active={selectedCategory === 'timelines'}
            onPress={() => setSelectedCategory('timelines')}
          />
          <Chip
            label="Permits & Zoning"
            active={selectedCategory === 'permits'}
            onPress={() => setSelectedCategory('permits')}
          />
          <Chip
            label="Renovations"
            active={selectedCategory === 'renovations'}
            onPress={() => setSelectedCategory('renovations')}
          />
        </section>

        {/* Counter Row */}
        <section
          style={{
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--color-outline, #717974)',
              letterSpacing: '0.06em',
            }}
          >
            Verified Guidance
          </span>
          <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'var(--color-tertiary, #444c48)' }}>
            Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'answer' : 'answers'}
          </Text>
        </section>

        {/* Accordion List */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredFaqs.length === 0 ? (
            <div
              style={{
                padding: '36px 20px',
                borderRadius: 'var(--radius-card, 16px)',
                backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
                border: '1px solid var(--color-border-delicate, #e2e0d8)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Inbox size={28} color="var(--color-outline, #717974)" />
              <Text style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600 }}>
                No questions matched
              </Text>
              <Text style={{ fontSize: '13px', color: 'var(--color-on-surface-variant, #414944)' }}>
                Try adjusting your search terms or reach out directly for a project briefing.
              </Text>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => (
              <AccordionItem
                key={faq.id}
                id={faq.id}
                number={`0${idx + 1}`}
                title={faq.question}
                content={<Text>{faq.answer}</Text>}
                defaultExpanded={idx === 0}
              />
            ))
          )}
        </section>
      </main>
    </div>
  );
};

import React, { useState } from 'react';
import { Text } from '../components/rn';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { brandConfig } from '../config/brand';
import { servicesData } from '../data/services';
import { Button } from '../components/ui';
import {
  PhoneCall,
  Mail,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Send,
  Building,
} from 'lucide-react';

export const ContactScreen: React.FC = () => {
  useDocumentHead({
    title: "Contact & Consultation",
    description: "Request an exploratory consultation with Paul Design Builders. We review site feasibility, zoning, and project goals across Chicagoland.",
    canonicalPath: "/contact",
  });

  const enabledServices = servicesData.filter((s) => s.enabled);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');
  const [timeframe, setTimeframe] = useState('');
  const [message, setMessage] = useState('');

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [offlineNotice, setOfflineNotice] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Design State Showcase Mode for review


  const validate = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }
    if (!email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address with domain.";
    }
    if (!service) {
      errors.service = "Please select a service of interest.";
    }
    if (!message.trim()) {
      errors.message = "Please tell us briefly about your project goals.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Strict Rule: If no endpoint configured in config, DO NOT claim success!
    // Instead show an honest notice "Online submission is not connected yet" with working mailto: and tel: fallbacks.
    if (!brandConfig.form.endpoint || brandConfig.form.endpoint.trim() === '') {
      setOfflineNotice(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(brandConfig.form.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          service,
          location,
          timeframe,
          message,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormErrors({});
      } else {
        setFormErrors({
          submit: "The server encountered an issue submitting your request. Please call or email us directly.",
        });
      }
    } catch {
      setFormErrors({
        submit: "Network connection error. Please use our direct phone line or email link below.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <Text
          as="h1"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 600,
            color: 'var(--color-on-surface, #131c28)',
          }}
        >
          Contact & Consultation
        </Text>
        {brandConfig.phone && (
          <a
            href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
            aria-label="Direct phone link"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '9999px',
              backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
              color: 'var(--color-primary, #3F6B5A)',
              fontSize: '12px',
              fontWeight: 600,
              textDecoration: 'none',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
            }}
          >
            <PhoneCall size={14} />
            <span>Call Us</span>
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
          gap: '24px',
        }}
      >
        {/* Intro Framing */}
        <section style={{ padding: '0 16px' }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--color-secondary, #7b5733)',
              letterSpacing: '0.06em',
            }}
          >
            Bespoke Residential Feasibility
          </span>
          <Text
            as="h2"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '24px',
              lineHeight: '32px',
              fontWeight: 600,
              color: 'var(--color-on-surface, #131c28)',
              marginTop: '4px',
            }}
          >
            Begin Your Architectural Journey
          </Text>
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              lineHeight: '21px',
              color: 'var(--color-on-surface-variant, #414944)',
              marginTop: '6px',
            }}
          >
            Schedule an exploratory consultation to review site feasibility, zoning, and project goals.
          </Text>
        </section>

        {/* CONSULTATION QUESTIONNAIRE CARD */}
        <section style={{ padding: '0 16px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-primary, #3F6B5A)' }} />
                <Text
                  as="h3"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: 'var(--color-on-surface, #131c28)',
                  }}
                >
                  Consultation Questionnaire
                </Text>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--color-outline, #717974)' }}>* Required fields</span>
            </div>

            {/* Error Summary Alert (Trapped errors announced via role="alert") */}
            {Object.keys(formErrors).length > 0 && (
              <div
                role="alert"
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--color-error-container, #ffdad6)',
                  color: 'var(--color-on-error-container, #93000a)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '13px', lineHeight: '18px' }}>
                  <strong>Please correct the highlighted fields:</strong>
                  <ul style={{ paddingLeft: '16px', marginTop: '4px' }}>
                    {Object.values(formErrors).map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Honest Offline Notice when no endpoint configured */}
            {offlineNotice && (
              <div
                role="status"
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                  border: '1.5px solid var(--color-secondary, #7b5733)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-secondary, #7b5733)' }}>
                  <AlertTriangle size={20} />
                  <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 700, color: 'inherit' }}>
                    Online submission is not connected yet
                  </Text>
                </div>
                <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: '19px', color: 'var(--color-on-surface, #131c28)' }}>
                  To ensure your project request is received directly by our builder team without delay, please call our studio or send an email inquiry:
                </Text>
                <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
                  {brandConfig.phone && (
                    <a
                      href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        height: '42px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--color-primary, #3F6B5A)',
                        color: '#ffffff',
                        textDecoration: 'none',
                        fontSize: '13px',
                        fontWeight: 600,
                      }}
                    >
                      <PhoneCall size={16} />
                      <span>Call {brandConfig.phone}</span>
                    </a>
                  )}
                  {brandConfig.email && (
                    <a
                      href={`mailto:${brandConfig.email}?subject=Project%20Consultation%20Inquiry&body=Name:%20${encodeURIComponent(fullName)}%0D%0AService:%20${encodeURIComponent(service)}%0D%0ALocation:%20${encodeURIComponent(location)}%0D%0AMessage:%20${encodeURIComponent(message)}`}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        height: '42px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--color-secondary-container, #fecea1)',
                        color: 'var(--color-on-secondary-container, #795632)',
                        textDecoration: 'none',
                        fontSize: '13px',
                        fontWeight: 600,
                      }}
                    >
                      <Mail size={16} />
                      <span>Email Studio</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Real Success Notice */}
            {submitSuccess && (
              <div
                role="status"
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(63, 107, 90, 0.15)',
                  border: '1.5px solid var(--color-primary, #3F6B5A)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  color: 'var(--color-primary-dark, #265343)',
                }}
              >
                <CheckCircle2 size={22} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: 700, color: 'inherit' }}>
                    Consultation Request Received
                  </Text>
                  <Text style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: '19px', marginTop: '4px' }}>
                    Thank you, {fullName}. Our master builder and architectural team will review your project details and follow up within one business day.
                  </Text>
                </div>
              </div>
            )}

            {/* The Live Form */}
            {!submitSuccess && (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Full Name */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-name"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: formErrors.fullName ? 'var(--color-error)' : 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Full Name <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (formErrors.fullName) {
                        setFormErrors((prev) => ({ ...prev, fullName: '' }));
                      }
                    }}
                    placeholder="e.g., Eleanor Vance"
                    aria-required="true"
                    aria-invalid={!!formErrors.fullName}
                    aria-describedby={formErrors.fullName ? 'error-name' : undefined}
                    style={{
                      height: '46px',
                      padding: '0 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: formErrors.fullName ? '1.5px solid var(--color-error)' : '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                  {formErrors.fullName && (
                    <span id="error-name" style={{ fontSize: '12px', color: 'var(--color-error)' }}>
                      {formErrors.fullName}
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-email"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: formErrors.email ? 'var(--color-error)' : 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Email Address <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formErrors.email) {
                        setFormErrors((prev) => ({ ...prev, email: '' }));
                      }
                    }}
                    placeholder="eleanor@example.com"
                    aria-required="true"
                    aria-invalid={!!formErrors.email}
                    aria-describedby={formErrors.email ? 'error-email' : undefined}
                    style={{
                      height: '46px',
                      padding: '0 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: formErrors.email ? '1.5px solid var(--color-error)' : '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                  {formErrors.email && (
                    <span id="error-email" style={{ fontSize: '12px', color: 'var(--color-error)' }}>
                      {formErrors.email}
                    </span>
                  )}
                </div>

                {/* Phone Number */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-phone"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(312) 555-0198"
                    style={{
                      height: '46px',
                      padding: '0 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                </div>

                {/* Service of Interest */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-service"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: formErrors.service ? 'var(--color-error)' : 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Service of Interest <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (formErrors.service) {
                        setFormErrors((prev) => ({ ...prev, service: '' }));
                      }
                    }}
                    aria-required="true"
                    aria-invalid={!!formErrors.service}
                    style={{
                      height: '46px',
                      padding: '0 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: formErrors.service ? '1.5px solid var(--color-error)' : '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  >
                    <option value="">Select a primary discipline</option>
                    {enabledServices.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet / Exploratory</option>
                  </select>
                  {formErrors.service && (
                    <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>
                      {formErrors.service}
                    </span>
                  )}
                </div>

                {/* Project Location / Town */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-location"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Project Location / Town
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Hinsdale, Oak Park, Naperville"
                    style={{
                      height: '46px',
                      padding: '0 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                </div>

                {/* Desired Start Timeframe */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-timeframe"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Desired Start Timeframe
                  </label>
                  <select
                    id="contact-timeframe"
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                    style={{
                      height: '46px',
                      padding: '0 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  >
                    <option value="">Select an estimated timeframe</option>
                    <option value="As soon as possible">As soon as possible</option>
                    <option value="Within 3 months">Within 3 months</option>
                    <option value="3-6 months">3-6 months</option>
                    <option value="6+ months">6+ months</option>
                    <option value="Just exploring">Just exploring</option>
                  </select>
                </div>

                {/* Project Vision & Message */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label
                    htmlFor="contact-message"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: formErrors.message ? 'var(--color-error)' : 'var(--color-on-surface, #131c28)',
                    }}
                  >
                    Project Vision & Message <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formErrors.message) {
                        setFormErrors((prev) => ({ ...prev, message: '' }));
                      }
                    }}
                    placeholder="Tell us about your property, square footage goals, or architectural style preferences..."
                    aria-required="true"
                    aria-invalid={!!formErrors.message}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      border: formErrors.message ? '1.5px solid var(--color-error)' : '1px solid var(--color-border-delicate, #e2e0d8)',
                      color: 'var(--color-on-surface, #131c28)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      lineHeight: '20px',
                      outline: 'none',
                      resize: 'none',
                    }}
                  />
                  {formErrors.message && (
                    <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>
                      {formErrors.message}
                    </span>
                  )}
                </div>

                {/* Submit Action */}
                <div style={{ paddingTop: '8px' }}>
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    trailingIcon={<Send size={16} />}
                  >
                    {isSubmitting ? "Sending Request..." : "Send Consultation Request"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* DIRECT STUDIO DETAILS & CONFIRMED SERVICE AREAS */}
        <section style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
              borderRadius: 'var(--radius-card, 16px)',
              border: '1px solid var(--color-border-delicate, #e2e0d8)',
              boxShadow: 'var(--shadow-sm)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <Text
              as="h3"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 600,
                color: 'var(--color-on-surface, #131c28)',
              }}
            >
              Studio & Direct Inquiries
            </Text>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {brandConfig.phone && (
                <a
                  href={`tel:${brandConfig.phoneRaw || brandConfig.phone}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: 'var(--color-on-surface, #131c28)',
                    textDecoration: 'none',
                    fontSize: '14px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-primary, #3F6B5A)',
                    }}
                  >
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <Text style={{ fontSize: '11px', color: 'var(--color-outline, #717974)', display: 'block' }}>Direct Phone</Text>
                    <Text style={{ fontWeight: 600 }}>{brandConfig.phone}</Text>
                  </div>
                </a>
              )}

              {brandConfig.email && (
                <a
                  href={`mailto:${brandConfig.email}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: 'var(--color-on-surface, #131c28)',
                    textDecoration: 'none',
                    fontSize: '14px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-secondary, #7b5733)',
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <div>
                    <Text style={{ fontSize: '11px', color: 'var(--color-outline, #717974)', display: 'block' }}>Email Inquiries</Text>
                    <Text style={{ fontWeight: 600 }}>{brandConfig.email}</Text>
                  </div>
                </a>
              )}

              {brandConfig.address && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-primary, #3F6B5A)',
                    }}
                  >
                    <Building size={18} />
                  </div>
                  <div>
                    <Text style={{ fontSize: '11px', color: 'var(--color-outline, #717974)', display: 'block' }}>Studio Region</Text>
                    <Text style={{ fontWeight: 600 }}>{brandConfig.address}</Text>
                  </div>
                </div>
              )}
            </div>

            {/* Confirmed Service Locations Summary */}
            <div style={{ borderTop: '1px solid var(--color-border-delicate, #e2e0d8)', paddingTop: '12px' }}>
              <Text style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-secondary, #7b5733)', letterSpacing: '0.04em', display: 'block', marginBottom: '8px' }}>
                Confirmed Service Locations
              </Text>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {brandConfig.serviceAreas.map((area, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '3px 9px',
                      borderRadius: '9999px',
                      backgroundColor: 'var(--color-surface-container-low, #eff4ff)',
                      fontSize: '11px',
                      color: 'var(--color-on-surface-variant, #414944)',
                    }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer Equivalent */}
        <footer style={{ padding: '0 16px', textAlign: 'center' }}>
          <Text style={{ fontSize: '12px', color: 'var(--color-outline, #717974)' }}>
            © {new Date().getFullYear()} {brandConfig.name}. All rights reserved.
          </Text>
        </footer>
      </main>
    </div>
  );
};

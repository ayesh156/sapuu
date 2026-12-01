import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { contactService } from '../services/contactService';
import type { ContactInquiry, ContactSubject } from '../types/jewellery';
import { buildWhatsAppUrl } from '../utils/formatters';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';
import {
  SearchableSelect,
  type SelectOption,
} from '../components/ui/searchable-select';

const SUBJECT_OPTIONS: SelectOption[] = (
  [
    'Custom Jewellery Design',
    'Bridal Consultation',
    'Natural Gemstone Inquiry',
    'Order Support',
    'General Inquiry',
  ] as ContactSubject[]
).map((opt) => ({ value: opt, label: opt }));

export const ContactPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+94 ');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<ContactSubject>(
    'Custom Jewellery Design'
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ContactInquiry | null>(null);

  const validatePhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 9 && digits.length <= 13;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!validatePhone(phone)) {
      setError(
        'Please enter a valid Sri Lankan phone number (e.g. +94 77 040 0789).'
      );
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share a brief message regarding your inquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await contactService.submitInquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
      });
      setSubmitted(created);
      setFullName('');
      setPhone('+94 ');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send your inquiry right now. Please reach us via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappChatUrl = buildWhatsAppUrl(
    `Ayubowan ${siteConfig.atelierName} Concierge, I would like to speak with your Makandura, Matara showroom regarding a jewellery inquiry.`
  );

  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#FFFDFB] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A3B]" />
            {siteConfig.legalName} &bull; {siteConfig.showroomHeading}
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#2C221E]">
            Contact Our Atelier
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5E4E47]">
            Speak directly with our gemologists and master goldsmiths in Makandura, Matara for bespoke commissions, bridal appointments, or gemstone dossiers.
          </p>
          <FiligreeDivider compact className="mt-5 mb-0" />
        </div>

        {/* Two-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="p-5 rounded-2xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.24)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FBE9E2] border border-[rgba(184,138,59,0.25)] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#B88A3B]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C7A72] font-medium">
                  Showroom Address
                </p>
                <h2 className="font-serif text-xl font-semibold text-[#2C221E] mt-0.5">
                  {siteConfig.atelierName} ({siteConfig.showroomHeading})
                </h2>
                <p className="text-sm text-[#5E4E47] mt-1">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.24)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FBE9E2] border border-[rgba(184,138,59,0.25)] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#B88A3B]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C7A72] font-medium">
                  Direct Phone / Hotline
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-1 inline-block font-sans text-lg font-semibold text-[#2C221E] hover:text-[#9E7329] transition-colors tabular-nums"
                >
                  {siteConfig.phoneDisplay}
                </a>
                <p className="text-xs text-[#5E4E47] mt-0.5">
                  Tap to call our Matara showroom desk
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.24)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FBE9E2] border border-[rgba(184,138,59,0.25)] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#B88A3B]" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C7A72] font-medium">
                  Email Concierge
                </p>
                <a
                  href={siteConfig.emailHref}
                  className="mt-1 block text-sm sm:text-base font-semibold text-[#2C221E] hover:text-[#9E7329] transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
                <p className="text-xs text-[#5E4E47] mt-0.5">
                  Responses within 1 business day
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.24)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FBE9E2] border border-[rgba(184,138,59,0.25)] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#B88A3B]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C7A72] font-medium">
                  Showroom Hours
                </p>
                <p className="text-sm font-medium text-[#2C221E] mt-1">
                  {siteConfig.hours.weekdays}
                </p>
                <p className="text-xs text-[#5E4E47] mt-0.5">
                  {siteConfig.hours.sunday}
                </p>
              </div>
            </div>

            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#2E6F4E] hover:opacity-95 text-white text-sm font-semibold shadow-luxury transition-opacity"
            >
              <MessageCircle className="w-5 h-5" />
              Chat Directly on WhatsApp ({siteConfig.phoneDisplay})
            </a>
          </motion.div>

          {/* Right Column: Validated Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF3EE]/70 border border-[rgba(184,138,59,0.26)] shadow-luxury">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#2E6F4E]/15 text-[#2E6F4E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E7329] font-semibold">
                    Inquiry Received
                  </span>
                  <h2 className="font-serif text-3xl font-semibold text-[#2C221E]">
                    Thank You, {submitted.fullName}
                  </h2>
                  <p className="text-sm text-[#5E4E47] max-w-md mx-auto">
                    Your inquiry regarding <strong>{submitted.subject}</strong> has been logged for our {siteConfig.showroomHeading} team.
                  </p>
                  <div className="inline-flex flex-col px-5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)]">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#8C7A72]">
                      Reference Number
                    </span>
                    <span className="font-sans text-base font-bold text-[#2C221E] tabular-nums">
                      {submitted.referenceNumber}
                    </span>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="px-6 py-3 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-xs font-semibold transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[rgba(184,138,59,0.18)] pb-3">
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                      Send a Private Inquiry
                    </h2>
                    <p className="text-xs text-[#5E4E47] mt-1">
                      Share your preferred gemstone, ring size, or appointment date and our atelier will respond promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#2C221E] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Nadeesha Perera"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm text-[#2C221E] focus:outline-none focus:border-[#B88A3B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#2C221E] mb-1.5"
                      >
                        Phone Number (+94) *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 77 040 0789"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm text-[#2C221E] focus:outline-none focus:border-[#B88A3B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#2C221E] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm text-[#2C221E] focus:outline-none focus:border-[#B88A3B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-[#2C221E] mb-1.5"
                      >
                        Inquiry Subject *
                      </label>
                      <SearchableSelect
                        id="contact-subject"
                        name="subject"
                        required
                        options={SUBJECT_OPTIONS}
                        value={subject}
                        onValueChange={(val) =>
                          setSubject(val as ContactSubject)
                        }
                        placeholder="Select an inquiry subject..."
                        searchPlaceholder="Search inquiry subject..."
                        emptyMessage="No matching subject found."
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#2C221E] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about the piece, gemstone, or bridal consultation you have in mind..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm text-[#2C221E] focus:outline-none focus:border-[#B88A3B]"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-[#8B2332]/10 border border-[#8B2332]/30 text-xs text-[#8B2332]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-semibold shadow-gold transition-colors disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Interactive Google Map Section */}
        <section className="mt-12 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E7329] font-medium">
                Visit in Person
              </span>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                {siteConfig.showroomHeading} &mdash; {siteConfig.address}
              </h2>
            </div>
            <a
              href={siteConfig.googleMapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.3)] text-xs font-semibold text-[#2C221E] hover:border-[#B88A3B] hover:bg-[#FBE9E2] transition-colors shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#B88A3B]" />
              Get Directions on Google Maps
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[rgba(184,138,59,0.22)] shadow-luxury bg-[#FAF3EE]">
            <iframe
              title="Onelka Jewellery Makandura Matara Showroom Map"
              src={siteConfig.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[320px] sm:h-[400px] border-0"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </div>
  );
};

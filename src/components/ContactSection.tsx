import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { BRAND_INFO, STUDIO_SERVICES, WORKSHOPS } from '../data/studioData';

export type InquiryMode = 'production' | 'workshop' | 'service';

interface ContactSectionProps {
  selectedMode: InquiryMode;
  selectedTopic: string;
  onModeChange: (mode: InquiryMode) => void;
}

const PRODUCTION_OPTIONS = [
  'Line Production',
  'Post-Production Coordination',
  'Executive Production Support',
  'Location Scouting & Permits (Kerala)',
];

const MODE_LABELS: { id: InquiryMode; label: string }[] = [
  { id: 'production', label: 'Production Inquiry' },
  { id: 'workshop', label: 'Workshop Enrollment' },
  { id: 'service', label: 'Studio Service' },
];

export function ContactSection({
  selectedMode,
  selectedTopic,
  onModeChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(selectedTopic || PRODUCTION_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const topicOptions =
    selectedMode === 'production'
      ? PRODUCTION_OPTIONS
      : selectedMode === 'workshop'
        ? WORKSHOPS.map((w) => w.title)
        : STUDIO_SERVICES.map((s) => s.title);

  useEffect(() => {
    if (selectedTopic && topicOptions.includes(selectedTopic)) {
      setTopic(selectedTopic);
    } else if (!topicOptions.includes(topic)) {
      setTopic(topicOptions[0]);
    }
    setSubmitted(false);
    setError(null);
  }, [selectedMode, selectedTopic]);

  const buildMailtoHref = () => {
    const modeTitle =
      selectedMode === 'production'
        ? 'Production Inquiry'
        : selectedMode === 'workshop'
          ? 'Workshop Inquiry'
          : 'Service Inquiry';
    const subject = encodeURIComponent(`[${modeTitle}] ${topic} — ${name || 'New Inquiry'}`);
    const body = encodeURIComponent(
      [
        `Hello ${BRAND_INFO.name} Team,`,
        '',
        `Inquiry Type: ${modeTitle}`,
        `Topic / Discipline: ${topic}`,
        `Name: ${name}`,
        organization ? `Production House / Organization: ${organization}` : '',
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : '',
        '',
        'Details:',
        message || '(Please share availability and next steps.)',
      ]
        .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
        .join('\n'),
    );
    return `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please share a brief note about your project or workshop interest.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#FAFAFA] py-14 sm:py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Copy & Direct Contact */}
          <div className="lg:col-span-5 min-w-0">
            <p className="text-xs font-medium tracking-wide text-[#D62E18] mb-3">
              Start a Conversation
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111113] text-balance">
              Let&apos;s plan your next shoot, finishing schedule, or workshop seat.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Share your script window, production requirements, publishing brief, or preferred media workshop. You can also reach our studio desk directly by phone or email.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-zinc-200 text-sm">
              <a
                href={BRAND_INFO.phoneHref}
                className="flex items-center gap-3 text-[#111113] hover:text-[#D62E18] transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-[#D62E18] shrink-0" />
                <span className="font-mono tabular-nums">{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_INFO.emailHref}
                className="flex items-center gap-3 text-[#111113] hover:text-[#D62E18] transition-colors font-medium break-all"
              >
                <Mail className="w-4 h-4 text-[#D62E18] shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-sm p-5 sm:p-9 min-w-0">
            {/* Segmented Mode Tabs: stacked cleanly on narrow phones */}
            <div
              role="tablist"
              aria-label="Inquiry category"
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1 p-1 bg-zinc-100 rounded-sm mb-6 sm:mb-7"
            >
              {MODE_LABELS.map((item) => {
                const isActive = item.id === selectedMode;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onModeChange(item.id)}
                    className={`flex-1 min-h-[42px] sm:min-h-0 px-3 py-2 text-xs font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D62E18] ${
                      isActive
                        ? 'bg-[#111113] text-white'
                        : 'text-zinc-600 hover:text-[#111113]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <div className="py-6">
                <div className="flex items-start gap-3 text-[#111113]">
                  <CheckCircle2 className="w-6 h-6 text-[#D62E18] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold">
                      Inquiry ready for our team
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                      Thank you, <span className="font-medium text-[#111113]">{name}</span>. Click below to send your prepared brief directly through your email app to{' '}
                      <span className="font-medium text-[#111113]">{BRAND_INFO.email}</span>, or call{' '}
                      <a
                        href={BRAND_INFO.phoneHref}
                        className="font-mono tabular-nums font-medium text-[#D62E18]"
                      >
                        {BRAND_INFO.phoneDisplay}
                      </a>{' '}
                      for urgent scheduling.
                    </p>
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-[#D62E18] hover:bg-[#B32310] transition-colors rounded-sm whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    Send Brief via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="min-h-[46px] px-5 py-3 text-sm font-medium text-zinc-700 border border-zinc-200 hover:border-zinc-400 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Full Name <span className="text-[#D62E18]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-sm text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D62E18] focus:border-[#D62E18]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      {selectedMode === 'workshop'
                        ? 'City / Background'
                        : 'Production House / Organization'}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={
                        selectedMode === 'workshop' ? 'e.g. Kochi, Student' : 'Studio or agency name'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-sm text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D62E18] focus:border-[#D62E18]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Email Address <span className="text-[#D62E18]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-sm text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D62E18] focus:border-[#D62E18]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-zinc-300 rounded-sm text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D62E18] focus:border-[#D62E18]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    {selectedMode === 'production'
                      ? 'Engagement Role'
                      : selectedMode === 'workshop'
                        ? 'Workshop Discipline'
                        : 'Service Required'}
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-sm text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#D62E18] focus:border-[#D62E18]"
                  >
                    {topicOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Project Brief / Message <span className="text-[#D62E18]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      selectedMode === 'production'
                        ? 'Share format (feature, series, ad film), tentative shoot dates, and Kerala locations...'
                        : selectedMode === 'workshop'
                          ? 'Tell us which upcoming batch interests you and your experience level...'
                          : 'Outline your audio, post-production, publishing, or photography requirements...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-sm text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D62E18] focus:border-[#D62E18] resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#B32310]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-zinc-500 break-all">
                    Responds to {BRAND_INFO.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-[#D62E18] hover:bg-[#B32310] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D62E18]"
                  >
                    Prepare Inquiry Brief
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

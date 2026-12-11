'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Handshake, MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/lib/motion';
import { buildWhatsAppUrl, type EnquiryKind } from '@/lib/whatsapp';

/**
 * Corporate enquiry: two clear paths (Explore Projects / Business Enquiry)
 * plus a form that saves the enquiry and offers a WhatsApp follow-up.
 */
export default function Enquiry() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [kind, setKind] = useState<EnquiryKind>('project');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);
  const lastAttempt = useRef<{ details: string; id: string } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || whatsAppUrl) return;
    setError(null);
    if (name.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[+\d][\d\s-]{7,14}$/.test(phone.trim()) || phone.replace(/\D/g, '').length < 8)
      return setError('Please enter a valid phone number.');
    const enquiry = { name: name.trim(), phone: phone.trim(), kind, message: message.trim() };
    const details = JSON.stringify(enquiry);
    setSending(true);
    try {
      if (lastAttempt.current?.details !== details) {
        lastAttempt.current = { details, id: crypto.randomUUID() };
      }
      const response = await fetch('/api/enquiries/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...enquiry, submissionId: lastAttempt.current.id }),
      });
      if (response.status !== 201) {
        const result = await response.json().catch(() => null);
        setError(result?.error || 'We could not save your enquiry. Please try again.');
        return;
      }
      setWhatsAppUrl(buildWhatsAppUrl(enquiry));
    } catch {
      setError('We could not save your enquiry. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#faf8f5] py-20 text-navy md:py-28">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/enquiry-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-12"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/90 via-[#faf8f5]/85 to-[#faf8f5]/95" />

      <div className="wrap relative">
        <SectionHeading
          align="center"
          eyebrow="Enquire"
          title="Let's Build the Future Together."
          copy="Two ways to begin — explore the group's developments, or start a business conversation with SKD Group."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal>
            <Link
              href="/projects"
              className="group flex h-full flex-col rounded-sm border border-mist bg-white/90 p-8 shadow-sm backdrop-blur transition hover:border-gold hover:shadow-md"
            >
              <Building2 className="h-8 w-8 text-gold-deep" />
              <h3 className="mt-5 font-display text-3xl text-navy">Explore Projects</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                For customers — browse the group&apos;s developments, including SKD Anandvan at
                Anandpur, Dholera, and enquire about a plot or a site visit.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-gold-deep uppercase">
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <button
              type="button"
              onClick={() => {
                if (!sending && !whatsAppUrl) setKind('business');
                document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="group flex h-full w-full flex-col rounded-sm border border-mist bg-white/90 p-8 text-left shadow-sm backdrop-blur transition hover:border-gold hover:shadow-md"
            >
              <Handshake className="h-8 w-8 text-gold-deep" />
              <h3 className="mt-5 font-display text-3xl text-navy">Business Enquiry</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                For partners, landowners and collaborators — start a business conversation with
                SKD Group through the form below.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-gold-deep uppercase">
                Start a Conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            id="enquiry-form"
            onSubmit={submit}
            className="mx-auto mt-10 max-w-3xl rounded-sm border border-mist bg-white p-7 text-ink md:p-9"
            noValidate
          >
            <h3 className="font-display text-2xl text-navy">Send an Enquiry</h3>
            <p className="mt-1 text-[14px] text-muted">
              Send your details to SKD Group. You can also continue the conversation on WhatsApp.
            </p>
            <fieldset disabled={sending || Boolean(whatsAppUrl)} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="eq-name" className="text-[12px] font-bold tracking-[0.12em] text-navy uppercase">
                  Full name
                </label>
                <input
                  id="eq-name"
                  maxLength={120}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-sm border border-navy/25 px-4 py-3 text-[15px] outline-none focus:border-gold"
                />
              </div>
              <div>
                <label htmlFor="eq-phone" className="text-[12px] font-bold tracking-[0.12em] text-navy uppercase">
                  Phone number
                </label>
                <input
                  id="eq-phone"
                  maxLength={15}
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 …"
                  inputMode="tel"
                  className="mt-2 w-full rounded-sm border border-navy/25 px-4 py-3 text-[15px] outline-none focus:border-gold"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="eq-kind" className="text-[12px] font-bold tracking-[0.12em] text-navy uppercase">
                  Enquiry type
                </label>
                <select
                  id="eq-kind"
                  value={kind}
                  onChange={(e) => setKind(e.target.value as EnquiryKind)}
                  className="mt-2 w-full rounded-sm border border-navy/25 bg-white px-4 py-3 text-[15px] outline-none focus:border-gold"
                >
                  <option value="project">Project enquiry — explore a development</option>
                  <option value="business">Business enquiry — partnership / collaboration</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="eq-message" className="text-[12px] font-bold tracking-[0.12em] text-navy uppercase">
                  Message <span className="font-medium normal-case text-muted">(optional)</span>
                </label>
                <textarea
                  id="eq-message"
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Tell us what you are looking for…"
                  className="mt-2 w-full resize-none rounded-sm border border-navy/25 px-4 py-3 text-[15px] outline-none focus:border-gold"
                />
              </div>
            </fieldset>
            {error && <p role="alert" className="mt-4 text-[14px] font-medium text-red-700">{error}</p>}
            {whatsAppUrl ? (
              <div className="mt-4">
                <p role="status" className="rounded-sm bg-green-50 px-4 py-3 text-[14px] font-medium text-green-800">
                  Your enquiry was sent to SKD Group.
                </p>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 bg-navy px-8 py-3.5 text-[13px] font-bold text-white uppercase"
                >
                  <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                </a>
              </div>
            ) : (
              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex items-center gap-2 bg-navy px-8 py-3.5 text-[13px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-gold hover:text-navy disabled:opacity-60"
              >
                {sending ? 'Sending…' : 'Send enquiry'}
              </button>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

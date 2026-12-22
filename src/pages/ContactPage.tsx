import { motion } from 'framer-motion';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { GoogleStoreMap } from '../components/GoogleStoreMap';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { LIMITS, STORE_INFO } from '../types';
import { buildDirectWhatsAppInquiryUrl } from '../utils/whatsapp';

interface ContactPageProps {
  mapsQuotaHit: boolean;
  onToast: (msg: string) => void;
}

export function ContactPage({ mapsQuotaHit, onToast }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim().length < LIMITS.fullNameMin) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.trim().length < LIMITS.phoneMin) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (message.trim().length < LIMITS.messageMin) {
      setErrorMsg('Please write a brief message.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'messages'), {
        name: name.trim().slice(0, LIMITS.fullNameMax),
        phone: phone.trim().slice(0, LIMITS.phoneMax),
        email: email.trim().slice(0, LIMITS.emailMax),
        message: message.trim().slice(0, LIMITS.messageMax),
        status: 'New',
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      onToast('Your message has been sent to Ayan Medical Store!');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'messages');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-20 space-y-14">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#063B75]/80 via-[#0878E8]/64 to-[#16B978]/72 backdrop-blur-[2px] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-blue-100 mb-2">
              {STORE_INFO.tagline}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
              Contact {STORE_INFO.displayName}
            </h1>
            <p className="text-blue-50/95 text-sm sm:text-base leading-relaxed">
              Reach out for medicine availability, delivery guidance, or general pharmacy inquiries at {STORE_INFO.location}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Store Details + Quick Action Buttons + Map */}
        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gradient-to-b from-[#EAF5FF] to-white p-6 shadow-md shadow-blue-950/6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0878E8] to-[#063B75] text-white flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500">Phone</p>
              <p className="font-display text-xl font-bold text-[#063B75] tabular-nums mt-0.5 mb-4">
                {STORE_INFO.phoneDisplay}
              </p>
              <a
                href={STORE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0878E8] hover:bg-[#063B75] text-white text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-[#E8FBF3] to-white p-6 shadow-md shadow-blue-950/6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#16B978] to-[#0D915E] text-white flex items-center justify-center mb-4">
                <MessageCircle className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500">WhatsApp</p>
              <p className="font-display text-xl font-bold text-[#063B75] tabular-nums mt-0.5 mb-4">
                {STORE_INFO.whatsappNumber}
              </p>
              <a
                href={buildDirectWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16B978] hover:bg-[#129963] text-white text-sm font-semibold transition-colors animate-whatsapp-pulse"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Chat
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-md shadow-blue-950/6 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] text-[#6D3FE8] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[#063B75]">
                Store Location
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                {STORE_INFO.name} — {STORE_INFO.location}
              </p>
            </div>
          </div>

          {/* Interactive Google Map */}
          <GoogleStoreMap quotaHit={mapsQuotaHit} />
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-white p-7 sm:p-10 shadow-xl shadow-blue-950/8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#063B75] mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-slate-600 mb-7">
              Leave your details and question below, and our team will get back to you promptly.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E8FBF3] text-[#16B978] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#063B75]">
                  Message Sent!
                </h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  Thank you for contacting Ayan Medical Store. For urgent medicine orders, you can also chat with us directly on WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#EAF5FF] text-[#063B75] text-sm font-semibold hover:bg-blue-100 cursor-pointer"
                  >
                    Send Another
                  </button>
                  <a
                    href={buildDirectWhatsAppInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16B978] text-white text-sm font-semibold hover:bg-[#139f67]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Now
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={LIMITS.fullNameMax}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      maxLength={LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03079704182"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      maxLength={LIMITS.emailMax}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about a medicine, delivery area, or store timing..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8] resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#063B75] via-[#0878E8] to-[#16B978] animate-gradient text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

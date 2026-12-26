import {useState, type FormEvent} from 'react';
import {ArrowUpRight, Check, Copy, MessageCircle, Printer} from 'lucide-react';

const WHATSAPP_NUMBER = '919122198318';
const WHATSAPP_DISPLAY = '+91 91221 98318';

interface SubmittedMessage {
  name: string;
  email: string;
  message: string;
  whatsappUrl: string;
  formattedText: string;
}

function buildWhatsAppMessage(name: string, email: string, message: string) {
  const lines = [
    'Hello Reshma,',
    '',
    message,
    '',
    `— ${name}${email ? ` (${email})` : ''}`,
  ];
  return lines.join('\n');
}

function buildWhatsAppUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError('Please enter your name and message.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const formattedText = buildWhatsAppMessage(
      trimmedName,
      trimmedEmail,
      trimmedMessage,
    );
    const whatsappUrl = buildWhatsAppUrl(formattedText);

    setError('');
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
      whatsappUrl,
      formattedText,
    });
    setName('');
    setEmail('');
    setMessage('');

    const redirectLink = document.createElement('a');
    redirectLink.href = whatsappUrl;
    redirectLink.target = '_blank';
    redirectLink.rel = 'noopener noreferrer';
    document.body.appendChild(redirectLink);
    redirectLink.click();
    document.body.removeChild(redirectLink);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.formattedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E5E7EB] bg-[#F5F5F2]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Get in Touch
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#4B5563]">
              Open to academic discussions, speaking opportunities, and Arabic
              calligraphy conversations. Messages are redirected directly to
              WhatsApp for a quick reply.
            </p>

            <div className="mt-8 border-t border-[#E5E7EB] pt-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">WhatsApp</p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#163A5F] underline decoration-[#163A5F]/30 underline-offset-4 transition-colors hover:text-[#0F2944] hover:decoration-[#0F2944] tabular-nums"
                >
                  <span>{WHATSAPP_DISPLAY}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Location</p>
                <p className="mt-1 text-sm font-medium text-[#111827]">
                  Gidhaur · Academic Base
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Focus Areas</p>
                <p className="mt-1 text-sm font-medium text-[#111827]">
                  Physics Honours · Arabic Calligraphy · Public Speaking
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="mt-8 inline-flex items-center gap-2 border border-[#111827]/20 bg-[#FCFCFB] px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#163A5F] hover:text-[#163A5F] whitespace-nowrap cursor-pointer no-print"
            >
              <Printer className="h-4 w-4" strokeWidth={1.75} />
              <span>Print Profile Sheet</span>
            </button>
          </div>

          <div className="lg:col-span-7 no-print">
            {submitted ? (
              <div className="border border-[#E5E7EB] bg-[#FCFCFB] p-6 sm:p-8">
                <p className="text-xs font-medium text-[#163A5F]">
                  Redirecting to WhatsApp
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#111827]">
                  Thank you, {submitted.name}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  Your message is ready to send to{' '}
                  <span className="font-medium text-[#111827] tabular-nums">
                    {WHATSAPP_DISPLAY}
                  </span>{' '}
                  on WhatsApp. If WhatsApp did not open automatically, click the
                  button below.
                </p>

                <div className="mt-6 border-t border-b border-[#EFEFEB] py-4 text-sm text-[#374151] space-y-2">
                  <p>
                    <span className="font-medium text-[#111827]">From: </span>
                    {submitted.name}
                    {submitted.email ? ` (${submitted.email})` : ''}
                  </p>
                  <p className="whitespace-pre-line leading-relaxed">
                    {submitted.message}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#163A5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F2944] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 border border-[#D1D5DB] bg-transparent px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#111827] whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={1.75} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.75} />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="border border-transparent px-3 py-2.5 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827] whitespace-nowrap cursor-pointer"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#E5E7EB] bg-[#FCFCFB] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-2 w-full border border-[#D1D5DB] bg-[#FCFCFB] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#163A5F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Email Address (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border border-[#D1D5DB] bg-[#FCFCFB] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#163A5F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#374151]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your note regarding academics, calligraphy, or speaking..."
                    className="mt-2 w-full border border-[#D1D5DB] bg-[#FCFCFB] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#163A5F] focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#163A5F] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F2944] whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>Send via WhatsApp</span>
                  </button>
                  <p className="text-xs text-[#6B7280] tabular-nums">
                    Opens WhatsApp · {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

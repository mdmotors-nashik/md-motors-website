import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { inventory } from '../utils/productFeed';
import { business, getWhatsAppUrl } from '../utils/links';

interface EnquiryFormProps {
  defaultCarInterest?: string;
  compact?: boolean;
}

export default function EnquiryForm({
  defaultCarInterest = '',
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(defaultCarInterest);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappDirectMsg = `Hello MD Motors Nashik, my name is ${
    name.trim() || 'a customer'
  }. Phone: ${phone.trim() || 'not provided'}. ${
    interest ? `Enquiry about: ${interest}. ` : ''
  }${message.trim() ? `Message: ${message.trim()}` : 'Please share current available cars.'}`;

  if (submitted) {
    return (
      <div className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#126AA2] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-zinc-950">Enquiry Recorded</h3>
            <p className="text-sm text-zinc-600 mt-1">
              Thank you, <span className="font-semibold text-zinc-900">{name}</span>. For the fastest response from our Nashik showroom team, send this enquiry directly to our WhatsApp desk or call{' '}
              <span className="font-semibold text-zinc-900 tabular-nums">
                {business.contact.phoneDisplay}
              </span>
              .
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={getWhatsAppUrl(whatsappDirectMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setMessage('');
            }}
            className="min-h-[44px] px-4 py-2.5 text-sm font-semibold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-zinc-200 rounded-lg ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'} space-y-4`}
    >
      <div>
        <h3 className="text-xl font-bold text-zinc-950">Send an Enquiry</h3>
        <p className="text-sm text-zinc-600 mt-1">
          Share your preferred car segment or budget. Our team in Nashik will assist you personally.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold text-zinc-700 mb-1.5">
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Patil"
            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9] focus:ring-2 focus:ring-[#1B86C9]/20"
          />
        </div>
        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-zinc-700 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md tabular-nums focus:outline-none focus:border-[#1B86C9] focus:ring-2 focus:ring-[#1B86C9]/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-interest" className="block text-xs font-semibold text-zinc-700 mb-1.5">
          Car Category or Reference Model
        </label>
        <select
          id="enquiry-interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9] focus:ring-2 focus:ring-[#1B86C9]/20"
        >
          <option value="">General Car Enquiry (All Segments)</option>
          <option value="Hatchback (₹4L – ₹8L)">Hatchback Segment</option>
          <option value="Sedan (₹7L – ₹15L)">Sedan Segment</option>
          <option value="SUV / MPV (₹10L – ₹25L)">SUV / MPV Segment</option>
          <option value="Luxury Car">Luxury Pre-Owned Segment</option>
          {inventory.vehicles.map((v) => (
            <option
              key={v.id}
              value={`${v.year} ${v.brand} ${v.model}${v.isDemoSample ? ' (Sample Reference)' : ''}`}
            >
              {v.isDemoSample
                ? `Sample Ref: ${v.year} ${v.brand} ${v.model}`
                : `${v.year} ${v.brand} ${v.model} (${v.priceDisplay})`}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-xs font-semibold text-zinc-700 mb-1.5">
          Requirements or Preferred Visit Time
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your preferred fuel type, transmission, or when you'd like to visit Nandur Naka showroom..."
          className="w-full px-3.5 py-2.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9] focus:ring-2 focus:ring-[#1B86C9]/20"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Request Callback</span>
        </button>
        <a
          href={getWhatsAppUrl(whatsappDirectMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
        >
          <MessageCircle className="w-4 h-4 text-[#126AA2]" aria-hidden="true" />
          <span>WhatsApp Directly</span>
        </a>
      </div>
    </form>
  );
}

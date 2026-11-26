import { useState } from 'react';
import { CalendarCheck, Check, Copy, Mail, MessageCircle, PhoneCall, Printer, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';
import type { QuoteCalculation, RentalState } from '../types/rental';
import { buildBookingMessage, buildMailtoUrl, buildWhatsAppUrl } from '../utils/quote';

interface SummarySidebarProps {
  state: RentalState;
  quote: QuoteCalculation;
  onOpenBookingModal: () => void;
  onReset: () => void;
}

export function SummarySidebar({
  state,
  quote,
  onOpenBookingModal,
  onReset,
}: SummarySidebarProps) {
  const [waPreviewOpen, setWaPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);

  const freeDeliveryPct = Math.min(
    100,
    Math.round((quote.equipmentSubtotal / BUSINESS_INFO.freeDeliveryThreshold) * 100)
  );
  const bookingMessage = buildBookingMessage(state, quote);
  const whatsAppUrl = buildWhatsAppUrl(state, quote);
  const mailtoUrl = buildMailtoUrl(state, quote);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setWaPreviewOpen(true);
    }
  };

  const handleResetClick = () => {
    if (!resetArmed) {
      setResetArmed(true);
      setTimeout(() => setResetArmed(false), 3500);
      return;
    }
    setResetArmed(false);
    onReset();
  };

  return (
    <aside className="no-print lg:sticky lg:top-22 space-y-4" aria-label="Σύνοψη κόστους και κράτηση">
      <div className="bg-[#313237] border border-[#45474F] rounded-xl p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#45474F]">
          <div>
            <span className="text-xs font-medium text-[#B4B6BE] block">
              Τελικό Σύνολο (με Εγκατάσταση)
            </span>
            <div className="font-mono text-4xl font-bold text-[#F4F4F5] tracking-tight tabular-nums mt-1">
              {quote.grandTotal}€
            </div>
          </div>
          <div className="text-right">
            <span
              className={`text-xs font-mono font-semibold tabular-nums ${
                quote.isFreeDelivery ? 'text-[#34D399]' : 'text-[#F07B3F]'
              }`}
            >
              {!quote.hasItems
                ? 'Χωρίς επιλογή'
                : quote.isFreeDelivery
                ? 'Δωρεάν Μεταφορά'
                : '+30€ Μεταφορά'}
            </span>
            <span className="block text-[11px] text-[#B4B6BE] mt-0.5">Αθήνα</span>
          </div>
        </div>

        {/* Free Delivery Progress Meter */}
        <div className="my-5 p-4 rounded-lg bg-[#26272B] border border-[#45474F]">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-[#B4B6BE]">Όριο Δωρεάν Μεταφοράς</span>
            <span className="font-bold text-[#F4F4F5] tabular-nums">
              {quote.equipmentSubtotal}€ / {BUSINESS_INFO.freeDeliveryThreshold}€
            </span>
          </div>
          <div className="h-2 bg-[#1A1B1E] rounded-xs overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${
                quote.isFreeDelivery ? 'bg-[#34D399]' : 'bg-[#E86A2C]'
              }`}
              style={{ width: `${freeDeliveryPct}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-[#B4B6BE] leading-relaxed">
            {!quote.hasItems ? (
              <>
                Με εξοπλισμό από <strong className="text-[#F4F4F5]">150€+</strong> έχετε δωρεάν μεταφορά &amp; εγκατάσταση (αξίας 30€).
              </>
            ) : quote.isFreeDelivery ? (
              <>
                <strong className="text-[#34D399]">Ξεκλειδώθηκε:</strong> Δωρεάν μεταφορά &amp; εγκατάσταση σε όλη την Αθήνα.
              </>
            ) : (
              <>
                Προσθέστε <strong className="text-[#F07B3F] tabular-nums">{quote.remainingForFree}€</strong> ακόμα για{' '}
                <strong className="text-[#F4F4F5]">δωρεάν</strong> μεταφορά (εξοικονόμηση 30€).
              </>
            )}
          </p>
        </div>

        {/* 3-Column Acoustic Specs Readout */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="p-2.5 rounded-lg bg-[#26272B] border border-[#45474F]">
            <span className="text-[11px] text-[#B4B6BE] block">Ισχύς</span>
            <span className="font-mono text-sm font-bold text-[#F4F4F5] tabular-nums">
              {quote.totalWattage > 0 ? `${quote.totalWattage}W` : '—'}
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#26272B] border border-[#45474F]">
            <span className="text-[11px] text-[#B4B6BE] block">Κάλυψη</span>
            <span className="font-mono text-sm font-bold text-[#F4F4F5] tabular-nums">
              {quote.totalWattage > 0 ? `~${quote.maxGuests} άτ.` : '—'}
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#26272B] border border-[#45474F]">
            <span className="text-[11px] text-[#B4B6BE] block">Στήσιμο</span>
            <span className="font-mono text-sm font-bold text-[#F4F4F5] tabular-nums">
              {quote.setupMins > 0 ? `~${quote.setupMins}'` : '—'}
            </span>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="mb-6">
          <table className="w-full text-xs border-collapse" aria-label="Αναλυτική κοστολόγηση">
            <thead>
              <tr className="border-b border-[#4D4F58] text-[#B4B6BE]">
                <th className="py-2 text-left font-medium">Εξοπλισμός / Υπηρεσία</th>
                <th className="py-2 text-right font-medium">Κόστος</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3E4047]">
              {!quote.hasItems ? (
                <tr>
                  <td colSpan={2} className="py-4 text-center text-[#B4B6BE]">
                    Επιλέξτε ένα πακέτο ή πρόσθετο από αριστερά.
                  </td>
                </tr>
              ) : (
                <>
                  {quote.items.map((item) => (
                    <tr key={item.label}>
                      <td className="py-2.5 pr-2 text-[#F4F4F5]">{item.label}</td>
                      <td className="py-2.5 text-right font-mono font-semibold text-[#F4F4F5] tabular-nums whitespace-nowrap">
                        {item.amount}€
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#4D4F58] text-[#B4B6BE]">
                    <td className="py-2.5">Υποσύνολο Εξοπλισμού</td>
                    <td className="py-2.5 text-right font-mono font-semibold tabular-nums">
                      {quote.equipmentSubtotal}€
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-[#B4B6BE]">Μεταφορά &amp; Εγκατάσταση</td>
                    <td
                      className={`py-2.5 text-right font-mono font-bold tabular-nums ${
                        quote.isFreeDelivery ? 'text-[#34D399]' : 'text-[#F4F4F5]'
                      }`}
                    >
                      {quote.isFreeDelivery ? 'Δωρεάν (0€)' : `${quote.deliveryFee}€`}
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Primary & Secondary Actions */}
        <div className="space-y-2.5">
          <button
            type="button"
            disabled={!quote.hasItems}
            onClick={onOpenBookingModal}
            className="w-full py-3 px-4 min-h-[46px] bg-[#C95218] text-white text-sm font-semibold rounded-md hover:bg-[#DF5E20] disabled:opacity-40 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
            <span>Υποβολή Κράτησης Online</span>
          </button>

          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 min-h-[44px] bg-[#222327] border border-[#4D4F58] text-[#F4F4F5] text-xs font-semibold rounded-md hover:border-[#F4F4F5] transition-colors inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
            <span>Άμεση Αποστολή σε WhatsApp ({BUSINESS_INFO.phone})</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneInternational}`}
              className="py-2.5 px-3 min-h-[40px] bg-[#26272B] border border-[#45474F] text-[#F4F4F5] text-xs font-semibold rounded-md hover:border-[#B4B6BE] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Κλήση</span>
            </a>
            <a
              href={mailtoUrl}
              className="py-2.5 px-3 min-h-[40px] bg-[#26272B] border border-[#45474F] text-[#F4F4F5] text-xs font-semibold rounded-md hover:border-[#B4B6BE] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setWaPreviewOpen((prev) => !prev)}
              className="py-2 px-3 min-h-[38px] text-xs font-medium text-[#B4B6BE] hover:text-[#F4F4F5] border border-[#45474F] bg-[#26272B] rounded-md transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{waPreviewOpen ? 'Απόκρυψη Κειμένου' : 'Προεπισκόπηση'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="py-2 px-3 min-h-[38px] text-xs font-medium text-[#B4B6BE] hover:text-[#F4F4F5] border border-[#45474F] bg-[#26272B] rounded-md transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Εκτύπωση Προσφοράς</span>
            </button>
          </div>
        </div>

        {waPreviewOpen && (
          <div className="mt-4 p-3.5 rounded-lg bg-[#26272B] border border-[#45474F] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-semibold text-[#B4B6BE]">
                Σύνοψη για WhatsApp / Email
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F07B3F] hover:underline cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Αντιγράφηκε' : 'Αντιγραφή'}</span>
              </button>
            </div>
            <pre className="text-[11px] font-mono text-[#E4E4E7] whitespace-pre-wrap leading-relaxed bg-[#1E1F23] p-3 rounded border border-[#3E4047] max-h-48 overflow-y-auto">
              {bookingMessage}
            </pre>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-[#45474F] flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-[#B4B6BE] truncate">
            {BUSINESS_INFO.email}
          </span>
          <button
            type="button"
            onClick={handleResetClick}
            className={`inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              resetArmed ? 'text-[#F87171] font-semibold' : 'text-[#B4B6BE] hover:text-[#F4F4F5]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{resetArmed ? 'Πατήστε ξανά για επαναφορά' : 'Επαναφορά'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Printer, X } from 'lucide-react';
import { ATHENS_ZONES, BUSINESS_INFO } from '../data/catalog';
import type { BookingRecord, QuoteCalculation, RentalState } from '../types/rental';
import { buildWhatsAppUrl } from '../utils/quote';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: RentalState;
  quote: QuoteCalculation;
  savedBookings: BookingRecord[];
  onBookingCreated: (booking: BookingRecord) => void;
  onUpdateField: <K extends keyof RentalState>(field: K, value: RentalState[K]) => void;
}

export function BookingModal({
  isOpen,
  onClose,
  state,
  quote,
  savedBookings,
  onBookingCreated,
  onUpdateField,
}: BookingModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState(state.customerPhone);
  const [customerEmail, setCustomerEmail] = useState('');
  const [zone, setZone] = useState(state.zone);
  const [eventAddress, setEventAddress] = useState(state.eventAddress);
  const [eventDate, setEventDate] = useState(state.eventDate);
  const [startTime, setStartTime] = useState(state.startTime);
  const [notes, setNotes] = useState(state.notes);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | 'history'>('form');

  useEffect(() => {
    if (isOpen) {
      setCustomerPhone(state.customerPhone);
      setZone(state.zone);
      setEventAddress(state.eventAddress);
      setEventDate(state.eventDate);
      setStartTime(state.startTime);
      setNotes(state.notes);
    }
  }, [isOpen, state.customerPhone, state.zone, state.eventAddress, state.eventDate, state.startTime, state.notes]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (customerName.trim().length < 2) {
      setErrorMsg('Παρακαλούμε εισάγετε το ονοματεπώνυμό σας.');
      return;
    }
    if (customerPhone.trim().length < 8) {
      setErrorMsg('Παρακαλούμε εισάγετε έγκυρο τηλέφωνο επικοινωνίας.');
      return;
    }
    if (eventAddress.trim().length < 4) {
      setErrorMsg('Παρακαλούμε εισάγετε τη διεύθυνση του event.');
      return;
    }
    if (!quote.hasItems) {
      setErrorMsg('Επιλέξτε τουλάχιστον ένα πακέτο ή πρόσθετο εξοπλισμό.');
      return;
    }

    onUpdateField('customerPhone', customerPhone.trim());
    onUpdateField('eventAddress', eventAddress.trim());
    onUpdateField('zone', zone);
    onUpdateField('eventDate', eventDate);
    onUpdateField('startTime', startTime);
    onUpdateField('notes', notes.trim());

    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim(),
          zone,
          eventAddress: eventAddress.trim(),
          eventDate,
          startTime,
          guests: state.guests,
          venueType: state.venueType,
          notes: notes.trim(),
          items: quote.items,
          equipmentSubtotal: quote.equipmentSubtotal,
          deliveryFee: quote.deliveryFee,
          grandTotal: quote.grandTotal,
          totalWattage: quote.totalWattage,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.booking) {
        setErrorMsg(data.error || 'Αδυναμία καταχώρησης αιτήματος. Δοκιμάστε ξανά.');
        return;
      }

      setConfirmed(data.booking as BookingRecord);
      onBookingCreated(data.booking as BookingRecord);
    } catch {
      setErrorMsg('Πρόβλημα σύνδεσης. Μπορείτε να στείλετε την κράτηση απευθείας μέσω WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmed(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-2xl bg-[#313237] border border-[#45474F] rounded-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-[#F4F4F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between px-6 py-4 border-b border-[#45474F]">
          <div>
            <p className="text-xs font-medium text-[#B4B6BE]">{BUSINESS_INFO.brandName}</p>
            <h2 id="booking-modal-title" className="font-display text-lg font-bold text-[#F4F4F5]">
              {confirmed ? 'Επιβεβαίωση Αιτήματος Κράτησης' : 'Ολοκλήρωση Κράτησης Εξοπλισμού'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {!confirmed && savedBookings.length > 0 && (
              <div className="flex items-center gap-1 p-1 bg-[#222327] rounded-md border border-[#45474F]">
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    activeTab === 'form' ? 'bg-[#3E4047] text-[#F4F4F5]' : 'text-[#B4B6BE]'
                  }`}
                >
                  Νέα Κράτηση
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('history')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer tabular-nums ${
                    activeTab === 'history' ? 'bg-[#3E4047] text-[#F4F4F5]' : 'text-[#B4B6BE]'
                  }`}
                >
                  Ιστορικό ({savedBookings.length})
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Κλείσιμο παραθύρου κράτησης"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#B4B6BE] hover:text-[#F4F4F5] hover:bg-[#3B3C42] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6">
          {confirmed ? (
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-[#1F3128] border border-[#2E5943] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-bold text-base text-[#D1FAE5]">
                    Το αίτημά σας καταχωρήθηκε · Κωδικός {confirmed.referenceId}
                  </h3>
                  <p className="text-xs text-[#A7F3D0] mt-1">
                    Θα επικοινωνήσουμε άμεσα στο {confirmed.customerPhone} για επιβεβαίωση ώρας παράδοσης &amp; εγκατάστασης.
                  </p>
                </div>
              </div>

              <div className="border border-[#45474F] bg-[#26272B] rounded-lg p-5 space-y-4">
                <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-[#45474F] text-xs">
                  <div>
                    <span className="text-[#B4B6BE] block">Πελάτης</span>
                    <span className="font-semibold text-[#F4F4F5]">
                      {confirmed.customerName} · {confirmed.customerPhone}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#B4B6BE] block">Εκδήλωση &amp; Διεύθυνση</span>
                    <span className="font-mono font-semibold text-[#F4F4F5] tabular-nums block">
                      {confirmed.zone} · {confirmed.eventDate || 'Ημερομηνία σε συνεννόηση'}
                    </span>
                    {confirmed.eventAddress && (
                      <span className="text-[#D4D5DC] block mt-0.5">{confirmed.eventAddress}</span>
                    )}
                  </div>
                </div>

                <ul className="divide-y divide-[#3E4047] text-sm">
                  {confirmed.items.map((item) => (
                    <li key={item.label} className="py-2 flex justify-between gap-4">
                      <span className="text-[#F4F4F5]">{item.label}</span>
                      <span className="font-mono font-semibold tabular-nums">{item.amount}€</span>
                    </li>
                  ))}
                  <li className="py-2 flex justify-between gap-4 text-[#B4B6BE]">
                    <span>Μεταφορά &amp; Εγκατάσταση ({confirmed.zone})</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {confirmed.deliveryFee === 0 ? 'ΔΩΡΕΑΝ (0€)' : `${confirmed.deliveryFee}€`}
                    </span>
                  </li>
                  <li className="pt-3 flex justify-between gap-4 font-bold text-base text-[#F4F4F5]">
                    <span>Τελικό Σύνολο</span>
                    <span className="font-mono tabular-nums">{confirmed.grandTotal}€</span>
                  </li>
                </ul>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-3">
                <a
                  href={buildWhatsAppUrl(state, quote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] bg-[#222327] border border-[#4D4F58] text-[#F4F4F5] text-xs font-semibold rounded-md hover:border-[#F4F4F5] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                  <span>Αποστολή &amp; στο WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] border border-[#4D4F58] bg-[#26272B] text-[#F4F4F5] text-xs font-semibold rounded-md hover:border-[#B4B6BE] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Εκτύπωση Απόδειξης</span>
                </button>
              </div>
            </div>
          ) : activeTab === 'history' ? (
            <div className="space-y-4">
              {savedBookings.map((item) => (
                <div key={item.referenceId} className="p-4 border border-[#45474F] bg-[#26272B] rounded-lg space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#F07B3F]">{item.referenceId}</span>
                    <span className="text-[#B4B6BE] font-mono tabular-nums">
                      {new Date(item.createdAt).toLocaleDateString('el-GR')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-semibold text-[#F4F4F5]">
                    <span>
                      {item.customerName} · {item.customerPhone}
                    </span>
                    <span className="font-mono tabular-nums">{item.grandTotal}€</span>
                  </div>
                  <p className="text-xs text-[#D4D5DC]">
                    {item.zone}{item.eventAddress ? ` · ${item.eventAddress}` : ''}
                  </p>
                  <p className="text-xs text-[#B4B6BE]">
                    {item.items.map((i) => i.label).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="p-4 rounded-lg bg-[#26272B] border border-[#45474F] flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#B4B6BE] block">Επιλεγμένο Πακέτο</span>
                  <span className="text-sm font-bold text-[#F4F4F5]">
                    {quote.items.map((i) => i.label).join(' + ')}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs text-[#B4B6BE] block">Σύνολο</span>
                  <span className="font-mono text-xl font-bold text-[#F07B3F] tabular-nums">
                    {quote.grandTotal}€
                  </span>
                </div>
              </div>

              {errorMsg && (
                <div role="alert" className="p-3 rounded-md bg-[#3F1F22] border border-[#7F363C] text-xs font-medium text-[#FCA5A5]">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-name" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Ονοματεπώνυμο *
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="π.χ. Γιώργος Παπαδόπουλος"
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
                  />
                </div>
                <div>
                  <label htmlFor="bk-phone" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Τηλέφωνο Επικοινωνίας *
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      onUpdateField('customerPhone', e.target.value);
                    }}
                    placeholder="69XXXXXXXX"
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
                  />
                </div>
                <div>
                  <label htmlFor="bk-email" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Email (προαιρετικό)
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
                  />
                </div>
                <div>
                  <label htmlFor="bk-zone" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Περιοχή Αθήνας
                  </label>
                  <select
                    id="bk-zone"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] focus:outline-none focus:border-[#F07B3F]"
                  >
                    {ATHENS_ZONES.map((z) => (
                      <option key={z.value} value={z.value}>
                        {z.value}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bk-address" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Διεύθυνση Event *
                  </label>
                  <input
                    id="bk-address"
                    type="text"
                    required
                    value={eventAddress}
                    onChange={(e) => {
                      setEventAddress(e.target.value);
                      onUpdateField('eventAddress', e.target.value);
                    }}
                    placeholder="Οδός, αριθμός, όροφος ή όνομα χώρου (π.χ. Λεωφ. Κηφισίας 120)"
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
                  />
                </div>
                <div>
                  <label htmlFor="bk-date" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Ημερομηνία Εκδήλωσης
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-xs text-[#F4F4F5] focus:outline-none focus:border-[#F07B3F] scheme-dark"
                  />
                </div>
                <div>
                  <label htmlFor="bk-time" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                    Ώρα Έναρξης
                  </label>
                  <input
                    id="bk-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-xs text-[#F4F4F5] focus:outline-none focus:border-[#F07B3F] scheme-dark"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bk-notes" className="block text-xs font-medium text-[#B4B6BE] mb-1.5">
                  Σημειώσεις Πρόσβασης (προαιρετικό)
                </label>
                <textarea
                  id="bk-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Όροφος, ασανσέρ, ώρα παράδοσης ή ειδικές απαιτήσεις"
                  className="w-full px-3 py-2 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#45474F]">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#B4B6BE] hover:text-[#F4F4F5] cursor-pointer"
                >
                  Ακύρωση
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 min-h-[44px] bg-[#C95218] text-white text-sm font-semibold rounded-md hover:bg-[#DF5E20] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting ? 'Καταχώρηση...' : `Επιβεβαίωση Κράτησης (${quote.grandTotal}€)`}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

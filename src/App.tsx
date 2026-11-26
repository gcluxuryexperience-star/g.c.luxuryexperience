import { useEffect, useMemo, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CoverageAndFaq } from './components/CoverageAndFaq';
import { EquipmentConfigurator } from './components/EquipmentConfigurator';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductSpecsModal } from './components/ProductSpecsModal';
import { SummarySidebar } from './components/SummarySidebar';
import { ADDONS, BUSINESS_INFO, DEFAULT_RENTAL_STATE, PRESETS } from './data/catalog';
import type {
  AddonId,
  BookingRecord,
  PackageId,
  PresetKey,
  RentalState,
  SpecPreviewItem,
  VenueType,
} from './types/rental';
import { computeQuote } from './utils/quote';

const STORAGE_STATE_KEY = 'gc_sound_rental_state_v2';
const STORAGE_BOOKINGS_KEY = 'gc_sound_bookings_v2';

function loadInitialState(): RentalState {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY);
    if (!raw) return DEFAULT_RENTAL_STATE;
    const parsed = JSON.parse(raw) as Partial<RentalState>;
    const savedAddons = parsed.addons || ({} as Partial<Record<AddonId, number>>);
    return {
      ...DEFAULT_RENTAL_STATE,
      ...parsed,
      addons: {
        mic: Number(savedAddons.mic || 0),
        led: Number(savedAddons.led || 0),
        fog: Number(savedAddons.fog || 0),
        sub: Number(savedAddons.sub || 0),
        dj: Number(savedAddons.dj || 0),
      },
    };
  } catch {
    return DEFAULT_RENTAL_STATE;
  }
}

function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [state, setState] = useState<RentalState>(loadInitialState);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>(loadSavedBookings);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [specPreview, setSpecPreview] = useState<{
    item: SpecPreviewItem;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBookings]);

  const quote = useMemo(() => computeQuote(state), [state]);

  const handleApplyPreset = (presetId: Exclude<PresetKey, ''>) => {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setState((prev) => ({
      ...prev,
      packageId: preset.packageId,
      addons: { ...preset.addons },
      guests: preset.guests,
      venueType: preset.venueType,
      activePreset: presetId,
    }));
  };

  const handleSelectPackage = (pkgId: PackageId) => {
    setState((prev) => ({
      ...prev,
      packageId: pkgId,
      activePreset: '',
    }));
  };

  const handleChangeAddon = (addonId: AddonId, delta: number) => {
    const maxQty = ADDONS[addonId].maxQty;
    setState((prev) => {
      const current = Number(prev.addons[addonId] || 0);
      const next = Math.max(0, Math.min(maxQty, current + delta));
      if (next === current) return prev;
      return {
        ...prev,
        addons: {
          ...prev.addons,
          [addonId]: next,
        },
        activePreset: '',
      };
    });
  };

  const handleChangeGuests = (val: number) => {
    const clamped = Number.isNaN(val) ? 80 : Math.max(15, Math.min(350, val));
    setState((prev) => ({ ...prev, guests: clamped }));
  };

  const handleChangeVenueType = (venueType: VenueType) => {
    setState((prev) => ({ ...prev, venueType }));
  };

  const handleUpdateField = <K extends keyof RentalState>(field: K, value: RentalState[K]) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setState(DEFAULT_RENTAL_STATE);
  };

  const handleOpenBooking = () => {
    if (!quote.hasItems) {
      document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setBookingModalOpen(true);
  };

  const handleStartBuilder = () => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookingCreated = (record: BookingRecord) => {
    setSavedBookings((prev) => [record, ...prev].slice(0, 15));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#26272B] text-[#F4F4F5]">
      <Navbar
        grandTotal={quote.grandTotal}
        hasItems={quote.hasItems}
        onOpenBooking={handleOpenBooking}
      />

      <HeroSection onStartBuilder={handleStartBuilder} onOpenBooking={handleOpenBooking} />

      <main className="no-print max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8">
            <EquipmentConfigurator
              state={state}
              quote={quote}
              onApplyPreset={handleApplyPreset}
              onSelectPackage={handleSelectPackage}
              onChangeAddon={handleChangeAddon}
              onChangeGuests={handleChangeGuests}
              onChangeVenueType={handleChangeVenueType}
              onUpdateField={handleUpdateField}
              onInspectSpec={(item, actionLabel, onAction) =>
                setSpecPreview({ item, actionLabel, onAction })
              }
            />
          </div>

          <div className="lg:col-span-4">
            <SummarySidebar
              state={state}
              quote={quote}
              onOpenBookingModal={handleOpenBooking}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>

      {/* Print-only A4 Quote Sheet */}
      {!bookingModalOpen && (
        <section className="hidden print:block p-8 max-w-3xl mx-auto text-black">
          <div className="border-b-2 border-black pb-4 mb-6 flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-bold">{BUSINESS_INFO.brandName}</h1>
              <p className="text-xs mt-1">{BUSINESS_INFO.serviceArea}</p>
            </div>
            <div className="text-right text-xs font-mono">
              <div>Τηλ / WhatsApp: {BUSINESS_INFO.phone}</div>
              <div>{BUSINESS_INFO.email}</div>
            </div>
          </div>

          <h2 className="text-lg font-bold mb-4">Αναλυτική Προσφορά Εξοπλισμού Ήχου &amp; Φωτισμού</h2>
          <div className="grid grid-cols-2 gap-4 text-xs mb-6 border border-gray-300 p-4 rounded">
            <div>Περιοχή: <strong>{state.zone}</strong></div>
            <div>Ημερομηνία: <strong>{state.eventDate || 'Θα οριστεί'}</strong></div>
            {state.eventAddress && (
              <div>Διεύθυνση Event: <strong>{state.eventAddress}</strong></div>
            )}
            {state.customerPhone && (
              <div>Τηλέφωνο Πελάτη: <strong>{state.customerPhone}</strong></div>
            )}
            <div>Καλεσμένοι: <strong>~{state.guests} άτομα</strong></div>
            <div>Χώρος: <strong>{state.venueType === 'outdoor' ? 'Εξωτερικός' : 'Εσωτερικός'}</strong></div>
          </div>

          <table className="w-full text-sm border-collapse mb-6">
            <thead>
              <tr className="border-b border-black text-left">
                <th className="py-2">Περιγραφή</th>
                <th className="py-2 text-right">Κόστος</th>
              </tr>
            </thead>
            <tbody>
              {quote.items.map((item) => (
                <tr key={item.label} className="border-b border-gray-200">
                  <td className="py-2">{item.label}</td>
                  <td className="py-2 text-right font-mono">{item.amount}€</td>
                </tr>
              ))}
              <tr className="border-b border-gray-200">
                <td className="py-2">Μεταφορά &amp; Εγκατάσταση (Αθήνα)</td>
                <td className="py-2 text-right font-mono">
                  {quote.isFreeDelivery ? 'ΔΩΡΕΑΝ (0€)' : `${quote.deliveryFee}€`}
                </td>
              </tr>
              <tr className="font-bold text-base">
                <td className="pt-4">Τελικό Σύνολο</td>
                <td className="pt-4 text-right font-mono">{quote.grandTotal}€</td>
              </tr>
            </tbody>
          </table>
          {state.notes && (
            <p className="text-xs text-gray-700">Σημειώσεις: {state.notes}</p>
          )}
        </section>
      )}

      <CoverageAndFaq />

      <ProductSpecsModal
        item={specPreview?.item || null}
        actionLabel={specPreview?.actionLabel}
        onAction={specPreview?.onAction}
        onClose={() => setSpecPreview(null)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        state={state}
        quote={quote}
        savedBookings={savedBookings}
        onBookingCreated={handleBookingCreated}
        onUpdateField={handleUpdateField}
      />
    </div>
  );
}

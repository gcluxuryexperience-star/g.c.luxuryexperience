import { AlertTriangle, Check, Info, Minus, Plus, SlidersHorizontal } from 'lucide-react';
import {
  ADDONS,
  ADDON_ORDER,
  ATHENS_ZONES,
  PACKAGES,
  PRESETS,
} from '../data/catalog';
import type {
  AddonId,
  PackageId,
  PresetKey,
  QuoteCalculation,
  RentalState,
  SpecPreviewItem,
  VenueType,
} from '../types/rental';
import { getAcousticRecommendation, recommendPackageForEvent } from '../utils/quote';
import { ResilientImage } from './ResilientImage';

interface EquipmentConfiguratorProps {
  state: RentalState;
  quote: QuoteCalculation;
  onApplyPreset: (presetId: Exclude<PresetKey, ''>) => void;
  onSelectPackage: (pkgId: PackageId) => void;
  onChangeAddon: (addonId: AddonId, delta: number) => void;
  onChangeGuests: (guests: number) => void;
  onChangeVenueType: (venue: VenueType) => void;
  onUpdateField: <K extends keyof RentalState>(field: K, value: RentalState[K]) => void;
  onInspectSpec: (item: SpecPreviewItem, actionLabel?: string, onAction?: () => void) => void;
}

const PACKAGE_KEYS: Array<Exclude<PackageId, 'none'>> = ['entry', 'full', 'vip'];

export function EquipmentConfigurator({
  state,
  quote,
  onApplyPreset,
  onSelectPackage,
  onChangeAddon,
  onChangeGuests,
  onChangeVenueType,
  onUpdateField,
  onInspectSpec,
}: EquipmentConfiguratorProps) {
  const advisory = getAcousticRecommendation(state, quote);

  const comparisonRows = [
    {
      id: 'entry',
      label: 'Entry Party (90€)',
      meta: '1800W · 100 άτ.',
      powerPct: 45,
      bassPct: 50,
      lightPct: 12,
      isCurrent: false,
    },
    {
      id: 'full',
      label: 'Full Event (150€)',
      meta: '2500W · 180 άτ.',
      powerPct: 68,
      bassPct: 80,
      lightPct: 65,
      isCurrent: false,
    },
    {
      id: 'vip',
      label: 'VIP Club (250€)',
      meta: '3900W · 320 άτ.',
      powerPct: 95,
      bassPct: 98,
      lightPct: 85,
      isCurrent: false,
    },
    {
      id: 'custom',
      label: 'Το δικό σας Setup',
      meta: `${quote.totalWattage}W · ${quote.grandTotal}€`,
      powerPct: Math.min(100, Math.round((quote.totalWattage / 4000) * 100)),
      bassPct: quote.bassScore,
      lightPct: quote.lightScore,
      isCurrent: true,
    },
  ];

  const handleSmartRecommend = () => {
    const recommended = recommendPackageForEvent(state.guests, state.venueType);
    onSelectPackage(recommended);
  };

  return (
    <div className="space-y-10">
      {/* Quick Presets */}
      <section aria-label="Γρήγορα σενάρια εκδήλωσης" className="bg-[#313237] border border-[#45474F] rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <h2 className="text-sm font-bold text-[#F4F4F5]">Γρήγορα Σενάρια Εκδήλωσης</h2>
          <span className="text-xs text-[#B4B6BE]">Επιλέξτε έτοιμη σύνθεση με ένα κλικ</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const isActive = state.activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset.id)}
                className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#C95218] text-white border-[#C95218]'
                    : 'bg-[#26272B] text-[#E4E4E7] border-[#45474F] hover:border-[#B4B6BE]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 01: Base Packages */}
      <section id="packages" aria-labelledby="heading-packages">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium text-[#B4B6BE] mb-1">
              01. Βασικά Πακέτα Ήχου &amp; Εκδηλώσεων
            </p>
            <h2 id="heading-packages" className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5]">
              Επιλογή Πακέτου Ενοικίασης
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectPackage('none')}
            className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              state.packageId === 'none'
                ? 'bg-[#F4F4F5] text-[#141413] border-[#F4F4F5]'
                : 'bg-[#313237] text-[#B4B6BE] border-[#45474F] hover:text-[#F4F4F5] hover:border-[#B4B6BE]'
            }`}
          >
            Μόνο μεμονωμένος εξοπλισμός
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGE_KEYS.map((pkgId) => {
            const pkg = PACKAGES[pkgId];
            const isSelected = state.packageId === pkgId;

            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-xl border transition-all duration-150 bg-[#313237] overflow-hidden ${
                  isSelected
                    ? 'border-[#F07B3F] ring-1 ring-[#F07B3F]'
                    : 'border-[#45474F] hover:border-[#6B6E78]'
                }`}
              >
                <div>
                  <div className="aspect-[4/3] bg-[#222327] overflow-hidden border-b border-[#45474F]">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.title}
                      title={pkg.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#B4B6BE] mb-1.5">
                      <span className={pkg.popular ? 'text-[#F07B3F] font-semibold' : ''}>
                        {pkg.tierLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.freeDelivery ? 'Δωρεάν μεταφορά' : '+30€ μεταφορά'}</span>
                    </div>

                    <h3 className="font-display text-base font-bold text-[#F4F4F5] leading-snug">
                      {pkg.title}
                    </h3>

                    <div className="mt-2.5 flex items-baseline gap-1.5">
                      <span className="font-mono text-2xl font-bold text-[#F4F4F5] tabular-nums">
                        {pkg.price}€
                      </span>
                      <span className="text-xs text-[#B4B6BE]">/ εκδήλωση</span>
                    </div>

                    <p className="mt-1 font-mono text-xs text-[#F07B3F] font-medium tabular-nums">
                      {pkg.capacityLabel} · {pkg.wattage}W
                    </p>

                    <ul className="mt-4 space-y-2 text-xs text-[#D4D5DC]">
                      {pkg.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#F07B3F] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#3E4047] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    aria-pressed={isSelected}
                    className={`flex-1 py-2.5 px-3 min-h-[42px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#C95218] text-white'
                        : 'bg-[#222327] text-[#F4F4F5] border border-[#4D4F58] hover:bg-[#C95218] hover:border-[#C95218]'
                    }`}
                  >
                    {isSelected ? 'Επιλεγμένο' : 'Επιλογή Πακέτου'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onInspectSpec(
                        {
                          title: pkg.title,
                          subtitle: `${pkg.tierLabel} · ${pkg.capacityLabel}`,
                          price: pkg.price,
                          image: pkg.image,
                          specs: pkg.specs,
                          includedGear: pkg.includedGear,
                        },
                        isSelected ? undefined : 'Επιλογή Πακέτου',
                        isSelected ? undefined : () => onSelectPackage(pkg.id)
                      )
                    }
                    aria-label={`Τεχνικά χαρακτηριστικά για ${pkg.title}`}
                    className="w-10 h-10 min-h-[42px] inline-flex items-center justify-center rounded-md border border-[#45474F] bg-[#26272B] text-[#B4B6BE] hover:text-[#F4F4F5] hover:border-[#B4B6BE] transition-colors shrink-0 cursor-pointer"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 02: Add-ons & Special Equipment */}
      <section id="addons" aria-labelledby="heading-addons">
        <div className="mb-5">
          <p className="text-xs font-medium text-[#B4B6BE] mb-1">
            02. Πρόσθετα &amp; Ειδικός Εξοπλισμός
          </p>
          <h2 id="heading-addons" className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5]">
            Μικρόφωνα, Φωτισμός &amp; Εφέ
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADDON_ORDER.map((addonKey) => {
            const addon = ADDONS[addonKey];
            const qty = Number(state.addons[addonKey] || 0);
            const isActive = qty > 0;

            return (
              <div
                key={addon.id}
                className={`flex flex-col justify-between rounded-xl border bg-[#313237] overflow-hidden transition-colors ${
                  isActive ? 'border-[#F07B3F] ring-1 ring-[#F07B3F]' : 'border-[#45474F]'
                }`}
              >
                <div>
                  <div className="aspect-[4/3] bg-[#222327] overflow-hidden border-b border-[#45474F]">
                    <ResilientImage
                      src={addon.image}
                      alt={addon.title}
                      title={addon.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#B4B6BE] mb-1.5">
                      <span>{addon.category}</span>
                      <span>{addon.tag}</span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-[#F4F4F5] leading-snug">
                        {addon.title}
                      </h3>
                      <span className="font-mono text-base font-bold text-[#F4F4F5] tabular-nums shrink-0">
                        {addon.price}€
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-[#B4B6BE] leading-relaxed">
                      {addon.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#3E4047] flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onChangeAddon(addon.id, -1)}
                      disabled={qty <= 0}
                      aria-label={`Μείωση ${addon.title}`}
                      className="w-10 h-10 min-h-[40px] inline-flex items-center justify-center rounded-md border border-[#4D4F58] bg-[#26272B] text-[#F4F4F5] hover:border-[#B4B6BE] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-sm font-bold text-[#F4F4F5] w-8 text-center tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeAddon(addon.id, 1)}
                      disabled={qty >= addon.maxQty}
                      aria-label={`Αύξηση ${addon.title}`}
                      className="w-10 h-10 min-h-[40px] inline-flex items-center justify-center rounded-md border border-[#4D4F58] bg-[#26272B] text-[#F4F4F5] hover:border-[#B4B6BE] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onInspectSpec(
                        {
                          title: addon.title,
                          subtitle: `${addon.category} · ${addon.tag}`,
                          price: addon.price,
                          image: addon.image,
                          specs: addon.specs,
                          includedGear: addon.includedGear,
                        },
                        qty < addon.maxQty ? 'Προσθήκη στη Λίστα (+1)' : undefined,
                        qty < addon.maxQty ? () => onChangeAddon(addon.id, 1) : undefined
                      )
                    }
                    className="px-3 py-2 min-h-[40px] text-xs font-medium text-[#B4B6BE] hover:text-[#F4F4F5] border border-[#45474F] bg-[#26272B] rounded-md hover:border-[#B4B6BE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Τεχνικά
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 03: Event Space & Contact Details */}
      <section id="venue-check" aria-labelledby="heading-details" className="bg-[#313237] border border-[#45474F] rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#B4B6BE] mb-1">
              03. Στοιχεία Χώρου, Εκδήλωσης &amp; Επικοινωνίας
            </p>
            <h2 id="heading-details" className="font-display text-xl font-bold text-[#F4F4F5]">
              Έλεγχος Καταλληλότητας &amp; Στοιχεία Επικοινωνίας
            </h2>
          </div>

          <button
            type="button"
            onClick={handleSmartRecommend}
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md bg-[#26272B] border border-[#4D4F58] text-xs font-semibold text-[#F4F4F5] hover:border-[#F07B3F] hover:text-[#F07B3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Αυτόματη Πρόταση για {state.guests} άτομα</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#B4B6BE] mb-2">
              <label htmlFor="slider-guests">Αριθμός Καλεσμένων</label>
              <span className="font-mono font-bold text-[#F4F4F5] tabular-nums">
                {state.guests} άτομα
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="slider-guests"
                type="range"
                min={15}
                max={350}
                step={5}
                value={state.guests}
                onChange={(e) => onChangeGuests(Number(e.target.value))}
                className="w-full accent-[#E86A2C] h-10 cursor-pointer"
              />
              <input
                type="number"
                min={15}
                max={350}
                step={5}
                value={state.guests}
                onChange={(e) => onChangeGuests(Number(e.target.value))}
                aria-label="Αριθμός καλεσμένων"
                className="w-20 min-h-[42px] px-2.5 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-sm font-semibold text-[#F4F4F5] tabular-nums text-center focus:outline-none focus:border-[#F07B3F]"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#B4B6BE] mb-2">Τύπος Χώρου</span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#222327] rounded-lg border border-[#45474F]">
              <button
                type="button"
                onClick={() => onChangeVenueType('indoor')}
                className={`min-h-[36px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  state.venueType === 'indoor'
                    ? 'bg-[#3E4047] text-[#F4F4F5] border border-[#5C5F6B]'
                    : 'text-[#B4B6BE] hover:text-[#F4F4F5]'
                }`}
              >
                Εσωτερικός
              </button>
              <button
                type="button"
                onClick={() => onChangeVenueType('outdoor')}
                className={`min-h-[36px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  state.venueType === 'outdoor'
                    ? 'bg-[#3E4047] text-[#F4F4F5] border border-[#5C5F6B]'
                    : 'text-[#B4B6BE] hover:text-[#F4F4F5]'
                }`}
              >
                Εξωτερικός / Κήπος
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="select-zone" className="block text-xs font-medium text-[#B4B6BE] mb-2">
              Περιοχή Αθήνας
            </label>
            <select
              id="select-zone"
              value={state.zone}
              onChange={(e) => onUpdateField('zone', e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] focus:outline-none focus:border-[#F07B3F]"
            >
              {ATHENS_ZONES.map((zone) => (
                <option key={zone.value} value={zone.value}>
                  {zone.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="input-date" className="block text-xs font-medium text-[#B4B6BE] mb-2">
                Ημερομηνία
              </label>
              <input
                id="input-date"
                type="date"
                value={state.eventDate}
                onChange={(e) => onUpdateField('eventDate', e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-xs text-[#F4F4F5] focus:outline-none focus:border-[#F07B3F] scheme-dark"
              />
            </div>
            <div>
              <label htmlFor="input-time" className="block text-xs font-medium text-[#B4B6BE] mb-2">
                Ώρα Έναρξης
              </label>
              <input
                id="input-time"
                type="time"
                value={state.startTime}
                onChange={(e) => onUpdateField('startTime', e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-xs text-[#F4F4F5] focus:outline-none focus:border-[#F07B3F] scheme-dark"
              />
            </div>
          </div>

          <div>
            <label htmlFor="input-event-address" className="block text-xs font-medium text-[#B4B6BE] mb-2">
              Διεύθυνση Event
            </label>
            <input
              id="input-event-address"
              type="text"
              value={state.eventAddress}
              onChange={(e) => onUpdateField('eventAddress', e.target.value)}
              placeholder="π.χ. Λεωφ. Κηφισίας 120, Μαρούσι"
              className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
            />
          </div>

          <div>
            <label htmlFor="input-customer-phone" className="block text-xs font-medium text-[#B4B6BE] mb-2">
              Τηλέφωνο Επικοινωνίας
            </label>
            <input
              id="input-customer-phone"
              type="tel"
              value={state.customerPhone}
              onChange={(e) => onUpdateField('customerPhone', e.target.value)}
              placeholder="69XXXXXXXX"
              className="w-full min-h-[44px] px-3 rounded-md border border-[#4D4F58] bg-[#222327] font-mono text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="input-notes" className="block text-xs font-medium text-[#B4B6BE] mb-2">
            Σημειώσεις (Τύπος εκδήλωσης, όροφος, πρόσβαση)
          </label>
          <textarea
            id="input-notes"
            rows={2}
            value={state.notes}
            onChange={(e) => onUpdateField('notes', e.target.value)}
            placeholder="π.χ. Πάρτι γενεθλίων σε ταράτσα, 3ος όροφος με ασανσέρ, σύνδεση με laptop/DJ"
            className="w-full px-3 py-2.5 rounded-md border border-[#4D4F58] bg-[#222327] text-sm text-[#F4F4F5] placeholder:text-[#7E808A] focus:outline-none focus:border-[#F07B3F]"
          />
        </div>

        {/* Acoustic Advisory Banner */}
        <div
          role="status"
          className={`mt-5 p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm ${
            advisory.status === 'optimal'
              ? 'bg-[#1F3128] border-[#2E5943] text-[#D1FAE5]'
              : 'bg-[#362920] border-[#6E4930] text-[#FDE68A]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {advisory.status === 'optimal' ? (
              <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#34D399]" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#FBBF24]" aria-hidden="true" />
            )}
            <span>{advisory.message}</span>
          </div>

          {advisory.recommendedPackageId && advisory.recommendedPackageLabel && (
            <button
              type="button"
              onClick={() => onSelectPackage(advisory.recommendedPackageId!)}
              className="px-3 py-1.5 min-h-[36px] rounded-md bg-[#C95218] text-white text-xs font-semibold hover:bg-[#DF5E20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {advisory.recommendedPackageLabel}
            </button>
          )}
        </div>
      </section>

      {/* Step 04: Technical Comparison */}
      <section aria-labelledby="heading-comparison" className="bg-[#313237] border border-[#45474F] rounded-xl p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium text-[#B4B6BE] mb-1">
              04. Τεχνική Σύγκριση Επιδόσεων
            </p>
            <h2 id="heading-comparison" className="font-display text-xl font-bold text-[#F4F4F5]">
              Ισχύς, Μπάσο &amp; Φωτισμός ανά Πακέτο
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#B4B6BE]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#E4E4E7]" aria-hidden="true" />
              <span>Ισχύς Ήχου</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#E86A2C]" aria-hidden="true" />
              <span>Μπάσο (Subwoofer)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#8A8D96]" aria-hidden="true" />
              <span>Φωτισμός &amp; Εφέ</span>
            </span>
          </div>
        </div>

        <div className="divide-y divide-[#3E4047]">
          {comparisonRows.map((row) => (
            <div
              key={row.id}
              className={`py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center ${
                row.isCurrent ? 'bg-[#26272B] -mx-3 px-3 rounded-lg' : ''
              }`}
            >
              <div className="sm:col-span-4">
                <div className={`text-sm font-bold ${row.isCurrent ? 'text-[#F07B3F]' : 'text-[#F4F4F5]'}`}>
                  {row.label}
                </div>
                <div className="font-mono text-xs text-[#B4B6BE] tabular-nums">{row.meta}</div>
              </div>

              <div className="sm:col-span-8 space-y-1.5">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-[#222327] rounded-xs overflow-hidden">
                    <div
                      className="h-full bg-[#E4E4E7] transition-all duration-200"
                      style={{ width: `${Math.max(2, row.powerPct)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-[#B4B6BE] w-9 text-right tabular-nums">
                    {row.powerPct}%
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-[#222327] rounded-xs overflow-hidden">
                    <div
                      className="h-full bg-[#E86A2C] transition-all duration-200"
                      style={{ width: `${Math.max(2, row.bassPct)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-[#B4B6BE] w-9 text-right tabular-nums">
                    {row.bassPct}%
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-[#222327] rounded-xs overflow-hidden">
                    <div
                      className="h-full bg-[#8A8D96] transition-all duration-200"
                      style={{ width: `${Math.max(2, row.lightPct)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-[#B4B6BE] w-9 text-right tabular-nums">
                    {row.lightPct}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

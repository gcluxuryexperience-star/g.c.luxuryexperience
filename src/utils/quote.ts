import { ADDONS, ADDON_ORDER, BUSINESS_INFO, PACKAGES } from '../data/catalog';
import type { PackageId, QuoteCalculation, QuoteLineItem, RentalState, VenueType } from '../types/rental';

export function computeQuote(state: RentalState): QuoteCalculation {
  const pkg = PACKAGES[state.packageId] || PACKAGES.none;
  const items: QuoteLineItem[] = [];
  let equipmentSubtotal = pkg.price;
  let totalWattage = pkg.wattage;
  let maxGuests = pkg.maxGuests;
  let bassScore = pkg.bassScore;
  let lightScore = pkg.lightScore;
  let setupMins = pkg.price > 0 ? pkg.setupMins : 0;

  if (pkg.price > 0) {
    items.push({ label: `${pkg.shortTitle} — ${pkg.title}`, amount: pkg.price });
  }

  for (const key of ADDON_ORDER) {
    const qty = Number(state.addons[key] || 0);
    if (qty > 0) {
      const addon = ADDONS[key];
      const lineTotal = addon.price * qty;
      equipmentSubtotal += lineTotal;
      totalWattage += addon.wattage * qty;
      if (key === 'sub') {
        maxGuests += 40 * qty;
      }
      bassScore = Math.min(100, bassScore + addon.bassScore * qty);
      lightScore = Math.min(100, lightScore + addon.lightScore * qty);
      setupMins += addon.setupMins * qty;
      items.push({
        label: qty > 1 ? `${qty}x ${addon.title}` : addon.title,
        amount: lineTotal,
      });
    }
  }

  const hasItems = equipmentSubtotal > 0;
  const isFreeDelivery = hasItems && equipmentSubtotal >= BUSINESS_INFO.freeDeliveryThreshold;
  const deliveryFee = !hasItems ? 0 : isFreeDelivery ? 0 : BUSINESS_INFO.deliveryFee;
  const grandTotal = equipmentSubtotal + deliveryFee;
  const remainingForFree = Math.max(0, BUSINESS_INFO.freeDeliveryThreshold - equipmentSubtotal);

  if (maxGuests === 0 && hasItems) {
    maxGuests = 50;
  }

  return {
    pkg,
    items,
    hasItems,
    equipmentSubtotal,
    isFreeDelivery,
    deliveryFee,
    grandTotal,
    remainingForFree,
    totalWattage,
    maxGuests,
    bassScore,
    lightScore,
    setupMins: hasItems ? Math.max(20, setupMins) : 0,
  };
}

export interface AcousticRecommendation {
  status: 'empty' | 'no-speakers' | 'upgrade-needed' | 'optimal';
  message: string;
  recommendedPackageId?: PackageId;
  recommendedPackageLabel?: string;
}

export function getAcousticRecommendation(
  state: RentalState,
  quote: QuoteCalculation
): AcousticRecommendation {
  const effectiveCapacity =
    state.venueType === 'outdoor' ? Math.round(quote.maxGuests * 0.72) : quote.maxGuests;
  const venueLabel = state.venueType === 'outdoor' ? 'εξωτερικό' : 'εσωτερικό';

  if (!quote.hasItems) {
    return {
      status: 'empty',
      message: `Επιλέξτε ένα βασικό πακέτο ή μεμονωμένο εξοπλισμό για να υπολογίσουμε την κάλυψη για ${state.guests} άτομα.`,
    };
  }

  if (quote.totalWattage === 0) {
    return {
      status: 'no-speakers',
      message:
        'Έχετε επιλέξει μόνο περιφερειακό εξοπλισμό (χωρίς κύρια ηχεία). Προσθέστε το Entry Party (90€) ή το Ολοκληρωμένο Πακέτο (150€).',
      recommendedPackageId: 'entry',
      recommendedPackageLabel: 'Προσθήκη Entry Party (90€)',
    };
  }

  if (state.guests > effectiveCapacity) {
    const needsVip = state.guests > 160 || (state.venueType === 'outdoor' && state.guests > 130);
    const targetPkg: PackageId = needsVip ? 'vip' : 'full';
    const targetLabel = needsVip ? 'Club / VIP Pack (250€)' : 'Ολοκληρωμένο Πακέτο Event (150€)';
    return {
      status: 'upgrade-needed',
      message: `Για ${state.guests} άτομα σε ${venueLabel} χώρο, το τρέχον setup φτάνει στο όριό του. Συστήνουμε αναβάθμιση σε ${targetLabel}.`,
      recommendedPackageId: state.packageId === targetPkg ? undefined : targetPkg,
      recommendedPackageLabel:
        state.packageId === targetPkg ? undefined : `Εφαρμογή ${targetLabel}`,
    };
  }

  return {
    status: 'optimal',
    message: `Άριστη αντιστοίχιση: τα ${quote.totalWattage}W καλύπτουν καθαρά ${state.guests} άτομα σε ${venueLabel} χώρο με άνετο ηχητικό περιθώριο.`,
  };
}

export function recommendPackageForEvent(guests: number, venueType: VenueType): PackageId {
  const adjustedGuests = venueType === 'outdoor' ? Math.round(guests * 1.35) : guests;
  if (adjustedGuests <= 95) return 'entry';
  if (adjustedGuests <= 185) return 'full';
  return 'vip';
}

export function buildBookingMessage(state: RentalState, quote: QuoteCalculation): string {
  const venueText =
    state.venueType === 'outdoor' ? 'Εξωτερικός χώρος / Κήπος' : 'Εσωτερικός χώρος';
  const dateText = state.eventDate ? state.eventDate : 'Θα οριστεί';
  const timeText = state.startTime ? ` (${state.startTime})` : '';

  const lines = [
    `Καλησπέρα ${BUSINESS_INFO.brandName}! Θα ήθελα να κλείσω εξοπλισμό για event στην Αθήνα:`,
    '',
    '--- ΕΠΙΛΕΓΜΕΝΟΣ ΕΞΟΠΛΙΣΜΟΣ ---',
  ];

  if (!quote.hasItems) {
    lines.push('• Δεν έχει επιλεγεί ακόμα εξοπλισμός');
  } else {
    for (const item of quote.items) {
      lines.push(`• ${item.label}: ${item.amount}€`);
    }
  }

  lines.push('');
  lines.push(`Υποσύνολο Εξοπλισμού: ${quote.equipmentSubtotal}€`);
  lines.push(
    quote.isFreeDelivery
      ? 'Μεταφορά & Εγκατάσταση: ΔΩΡΕΑΝ (0€ - άνω των 150€)'
      : `Μεταφορά & Εγκατάσταση: ${quote.deliveryFee}€`
  );
  lines.push(`ΤΕΛΙΚΟ ΣΥΝΟΛΟ: ${quote.grandTotal}€`);
  lines.push('');
  lines.push('--- ΣΤΟΙΧΕΙΑ ΕΚΔΗΛΩΣΗΣ & ΕΠΙΚΟΙΝΩΝΙΑΣ ---');
  lines.push(`• Περιοχή: ${state.zone}`);
  if (state.eventAddress.trim()) {
    lines.push(`• Διεύθυνση Event: ${state.eventAddress.trim()}`);
  }
  if (state.customerPhone.trim()) {
    lines.push(`• Τηλέφωνο Επικοινωνίας: ${state.customerPhone.trim()}`);
  }
  lines.push(`• Ημερομηνία: ${dateText}${timeText}`);
  lines.push(`• Καλεσμένοι: ~${state.guests} άτομα (${venueText})`);

  if (state.notes.trim()) {
    lines.push(`• Σημειώσεις: ${state.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(state: RentalState, quote: QuoteCalculation): string {
  const message = buildBookingMessage(state, quote);
  return `https://wa.me/30${BUSINESS_INFO.phone}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(state: RentalState, quote: QuoteCalculation): string {
  const message = buildBookingMessage(state, quote);
  const subject = encodeURIComponent(
    `Κράτηση Εξοπλισμού ${BUSINESS_INFO.brandName} — ${state.zone} (${quote.grandTotal}€)`
  );
  const body = encodeURIComponent(message);
  return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
}

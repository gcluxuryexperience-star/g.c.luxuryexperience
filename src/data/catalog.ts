import type { AddonId, AddonItem, PackageId, PackageItem, PresetScenario, RentalState } from '../types/rental';

export const BUSINESS_INFO = {
  brandName: 'G.C. Sound & Events',
  phone: '6945112800',
  phoneInternational: '+306945112800',
  email: 'g.c.luxuryexperience@gmail.com',
  freeDeliveryThreshold: 150,
  deliveryFee: 30,
  serviceArea: 'Όλη η Αττική — Παράδοση & Εγκατάσταση',
};

export const HERO_IMAGE = '/src/assets/images/hero_pro_audio_stage_1795584696950.jpg';

export const PACKAGES: Record<PackageId, PackageItem> = {
  none: {
    id: 'none',
    tierLabel: 'Custom Setup',
    title: 'Χωρίς βασικό πακέτο',
    shortTitle: 'Μεμονωμένος εξοπλισμός',
    price: 0,
    capacityLabel: 'Ανάλογα με τις επιλογές',
    wattage: 0,
    maxGuests: 0,
    bassScore: 0,
    lightScore: 0,
    setupMins: 15,
    freeDelivery: false,
    image: '/src/assets/images/speaker_pa_system_1795584696947.jpg',
    highlights: [],
    specs: [],
    includedGear: [],
  },
  entry: {
    id: 'entry',
    tierLabel: 'Entry Party',
    title: 'Βασικό Πακέτο Ηχείων',
    shortTitle: 'Entry Party',
    price: 90,
    capacityLabel: 'Έως 80–100 άτομα',
    wattage: 1800,
    maxGuests: 100,
    bassScore: 55,
    lightScore: 15,
    setupMins: 30,
    freeDelivery: false,
    image: '/src/assets/images/pack_entry_dual_speakers_1795585425243.jpg',
    highlights: [
      '2x Επαγγελματικά ηχεία 15" (1800W)',
      '2x Βάσεις ηχείων & πλήρης καλωδίωση',
      'Σύνδεση Laptop / DJ / Bluetooth adapter',
    ],
    specs: [
      { label: 'Συνολική Ισχύς', value: '1800W Peak' },
      { label: 'Μέγιστο SPL', value: '128 dB' },
      { label: 'Κάλυψη Κοινού', value: '80–100 άτομα' },
      { label: 'Χρόνος Στησίματος', value: '~30 λεπτά' },
    ],
    includedGear: [
      '2x Ενεργά επαγγελματικά ηχεία 15" 2-way',
      '2x Τρίποδες βάσεις βαρέως τύπου',
      'Καλώδια ρεύματος & XLR/RCA/mini-jack',
      'Bluetooth δέκτης υψηλής ευκρίνειας',
    ],
  },
  full: {
    id: 'full',
    tierLabel: 'Best Value',
    title: 'Ολοκληρωμένο Πακέτο Event',
    shortTitle: 'Full Event',
    price: 150,
    capacityLabel: 'Έως 150–180 άτομα',
    wattage: 2500,
    maxGuests: 180,
    bassScore: 82,
    lightScore: 68,
    setupMins: 45,
    freeDelivery: true,
    popular: true,
    image: '/src/assets/images/pack_full_event_rig_1795585425742.jpg',
    highlights: [
      '2x Επαγγελματικά ηχεία 15" (1800W)',
      '1x Ενεργό Subwoofer (700W+) για βαθύ μπάσο',
      'Σετ 4x LED Par φωτορυθμικά + Controller',
      'Βάσεις, καλωδίωση & δωρεάν εγκατάσταση',
    ],
    specs: [
      { label: 'Συνολική Ισχύς', value: '2500W (Tops + Sub)' },
      { label: 'Μέγιστο SPL', value: '132 dB' },
      { label: 'Κάλυψη Κοινού', value: '150–180 άτομα' },
      { label: 'Χρόνος Στησίματος', value: '~45 λεπτά' },
    ],
    includedGear: [
      '2x Ενεργά ηχεία 15" (1800W)',
      '1x Ενεργό Subwoofer 15"/18" (700W+)',
      '4x LED Par φωτιστικά σώματα με μπάρα στήριξης',
      'Αυτόματος συγχρονισμός φωτισμού με τη μουσική',
      'Πλήρης καλωδίωση & σύνδεση με πηγή ήχου',
    ],
  },
  vip: {
    id: 'vip',
    tierLabel: 'Club / VIP',
    title: 'Club / VIP Event Pack',
    shortTitle: 'VIP Club Pack',
    price: 250,
    capacityLabel: '200–300+ άτομα',
    wattage: 3900,
    maxGuests: 320,
    bassScore: 98,
    lightScore: 96,
    setupMins: 65,
    freeDelivery: true,
    image: '/src/assets/images/pack_vip_club_rig_1795585425941.jpg',
    highlights: [
      '2x Ισχυρά ηχεία 15" (2500W+)',
      '2x Subwoofers (1400W+) για club μπάσο',
      '8x LED Par φωτορυθμικά + Controller',
      '1x Μηχανή καπνού + δωρεάν εγκατάσταση',
    ],
    specs: [
      { label: 'Συνολική Ισχύς', value: '3900W+ Dual Sub' },
      { label: 'Μέγιστο SPL', value: '136 dB' },
      { label: 'Κάλυψη Κοινού', value: '200–320 άτομα' },
      { label: 'Χρόνος Στησίματος', value: '~65 λεπτά' },
    ],
    includedGear: [
      '2x High-Output ηχεία 15" (2500W+)',
      '2x Ενεργά Subwoofers (1400W+ συνολικά)',
      '2x Σετ LED Par (8x προβολείς με βάσεις & controller)',
      '1x Μηχανή καπνού με υγρό για όλη τη βραδιά',
      'Πλήρες calibration & soundcheck στον χώρο',
    ],
  },
};

export const ADDONS: Record<AddonId, AddonItem> = {
  mic: {
    id: 'mic',
    category: 'Μικρόφωνα',
    title: 'Ασύρματο Μικρόφωνο UHF',
    price: 50,
    maxQty: 4,
    wattage: 0,
    bassScore: 0,
    lightScore: 0,
    setupMins: 5,
    tag: 'Δημοφιλής προσθήκη',
    description:
      'Καθαρός ήχος χωρίς καλώδια και παρεμβολές — ιδανικό για ομιλίες, παρουσιάσεις, DJ announcements & events.',
    image: '/src/assets/images/wireless_mics_kit_1795584697196.jpg',
    specs: [
      { label: 'Μπάντα Συχνοτήτων', value: 'UHF Diversity' },
      { label: 'Εμβέλεια', value: 'Έως 60 μέτρα' },
      { label: 'Αυτονομία', value: '10+ ώρες' },
    ],
    includedGear: [
      'Ασύρματο μικρόφωνο χειρός',
      'Σταθερός δέκτης UHF με κεραίες',
      'Καλώδιο XLR & εφεδρικές μπαταρίες',
    ],
  },
  led: {
    id: 'led',
    category: 'Φωτισμός',
    title: 'Σετ 4x LED Par Φωτορυθμικά',
    price: 30,
    maxQty: 3,
    wattage: 0,
    bassScore: 0,
    lightScore: 28,
    setupMins: 10,
    tag: 'Βάση + Controller',
    description:
      'Χρωματισμός χώρου & πίστας με αυτόματο συγχρονισμό στον ρυθμό της μουσικής (Sound Active / DMX).',
    image: '/src/assets/images/addon_led_par_bar_1795585426996.jpg',
    specs: [
      { label: 'Τύπος LED', value: 'RGBWA+UV High Output' },
      { label: 'Λειτουργίες', value: 'Sound Active / DMX / Auto' },
      { label: 'Στήριξη', value: 'Περιλαμβάνεται Τ-Bar βάση' },
    ],
    includedGear: [
      '4x Προβολείς LED Par',
      'Τηλεσκοπική βάση φωτισμού T-Bar',
      'Καλώδια ρεύματος & DMX link',
    ],
  },
  fog: {
    id: 'fog',
    category: 'Εφέ Ατμόσφαιρας',
    title: 'Μηχανή Καπνού (Fog Effect)',
    price: 35,
    maxQty: 2,
    wattage: 0,
    bassScore: 0,
    lightScore: 18,
    setupMins: 5,
    tag: 'Ατμοσφαιρικό εφέ',
    description:
      'Περιλαμβάνει υγρό καπνού για όλη τη βραδιά, ώστε να αναδεικνύονται εντυπωσιακά οι δέσμες φωτισμού.',
    image: '/src/assets/images/addon_fog_machine_1795585427115.jpg',
    specs: [
      { label: 'Ισχύς Θερμαντήρα', value: '1200W Fast Heat' },
      { label: 'Έλεγχος', value: 'Ασύρματο & Ενσύρματο Remote' },
      { label: 'Αναλώσιμα', value: 'Περιλαμβάνεται γεμάτο δοχείο' },
    ],
    includedGear: [
      'Μηχανή καπνού 1200W',
      'Πλήρης δεξαμενή άοσμου υγρού (ασφαλές για εσωτερικούς χώρους)',
      'Χειριστήριο ενεργοποίησης',
    ],
  },
  sub: {
    id: 'sub',
    category: 'Χαμηλές Συχνότητες',
    title: 'Επιπλέον Ενεργό Subwoofer',
    price: 60,
    maxQty: 2,
    wattage: 700,
    bassScore: 25,
    lightScore: 0,
    setupMins: 10,
    tag: 'Extra Bass',
    description:
      'Ενίσχυση χαμηλών συχνοτήτων (700W+) για ανοιχτούς χώρους, κήπους ή απαιτητικά club sets.',
    image: '/src/assets/images/addon_active_subwoofer_1795585427705.jpg',
    specs: [
      { label: 'Ισχύς Ενισχυτή', value: '700W+ Class-D' },
      { label: 'Απόκριση Συχνότητας', value: '35 Hz – 120 Hz' },
      { label: 'Επιπλέον Κάλυψη', value: '+40 άτομα' },
    ],
    includedGear: [
      '1x Ενεργό Subwoofer 15"/18"',
      'Καλωδίωση XLR link & ρεύματος',
      'Ρύθμιση crossover φάσης',
    ],
  },
  dj: {
    id: 'dj',
    category: 'DJ & Playback',
    title: 'Επαγγελματικός DJ Controller',
    price: 100,
    maxQty: 1,
    wattage: 0,
    bassScore: 0,
    lightScore: 0,
    setupMins: 10,
    tag: 'Plug & Play',
    description:
      'Έτοιμος για σύνδεση με laptop (Rekordbox / Serato) μαζί με όλα τα καλώδια σύνδεσης στα ηχεία.',
    image: '/src/assets/images/dj_turntable_controller_1795584697906.jpg',
    specs: [
      { label: 'Συμβατότητα', value: 'Rekordbox / Serato DJ' },
      { label: 'Κανάλια', value: '2 / 4-Deck Layout + Jog Wheels' },
      { label: 'Έξοδοι', value: 'Balanced Master Out & Booth' },
    ],
    includedGear: [
      'DJ Controller σε flight case',
      'Καλώδιο USB-C / USB-B για laptop',
      'Balanced καλώδια σύνδεσης στο ηχητικό σύστημα',
    ],
  },
};

export const PRESETS: PresetScenario[] = [
  {
    id: 'house',
    label: 'House Party (90€ + 30€)',
    summary: '2 ηχεία 15" για σπίτι ή ταράτσα έως 80 άτομα',
    packageId: 'entry',
    addons: { mic: 0, led: 0, fog: 0, sub: 0, dj: 0 },
    guests: 65,
    venueType: 'indoor',
  },
  {
    id: 'speech',
    label: 'Πάρτι + Ασύρματο Μικρόφωνο (140€ + 30€)',
    summary: 'Βασικό πακέτο ηχείων με UHF μικρόφωνο',
    packageId: 'entry',
    addons: { mic: 1, led: 0, fog: 0, sub: 0, dj: 0 },
    guests: 85,
    venueType: 'indoor',
  },
  {
    id: 'full',
    label: 'Ολοκληρωμένο Event 150€ (Δωρεάν Μεταφορά)',
    summary: '2 ηχεία + Subwoofer + 4 LED Par χωρίς χρέωση μεταφοράς',
    packageId: 'full',
    addons: { mic: 0, led: 0, fog: 0, sub: 0, dj: 0 },
    guests: 150,
    venueType: 'indoor',
  },
  {
    id: 'vip',
    label: 'VIP Club Setup 250€+ (Δωρεάν Μεταφορά)',
    summary: 'Πλήρες club σύστημα με 2 Subwoofers, 8x LED Par & καπνό',
    packageId: 'vip',
    addons: { mic: 1, led: 0, fog: 0, sub: 0, dj: 0 },
    guests: 240,
    venueType: 'outdoor',
  },
];

export const ATHENS_ZONES = [
  {
    value: 'Κέντρο Αθήνας',
    label: 'Κέντρο Αθήνας (Κολωνάκι, Παγκράτι, Γκάζι, Εξάρχεια, Κουκάκι κ.ά.)',
  },
  {
    value: 'Βόρεια Προάστια',
    label: 'Βόρεια Προάστια (Κηφισιά, Μαρούσι, Χαλάνδρι, Ψυχικό, Εκάλη κ.ά.)',
  },
  {
    value: 'Νότια Προάστια',
    label: 'Νότια Προάστια (Γλυφάδα, Βούλα, Άλιμος, Π. Φάληρο, Ν. Σμύρνη κ.ά.)',
  },
  {
    value: 'Δυτικά Προάστια',
    label: 'Δυτικά Προάστια (Περιστέρι, Αιγάλεω, Ίλιον, Χαϊδάρι, Πετρούπολη κ.ά.)',
  },
  {
    value: 'Ανατολικά Προάστια',
    label: 'Ανατολικά Προάστια (Αγ. Παρασκευή, Παλλήνη, Γέρακας, Παιανία κ.ά.)',
  },
];

export const FAQS = [
  {
    question: 'Μπορώ να παραλάβω τον εξοπλισμό από κατάστημα;',
    answer:
      'Όχι — δεν υπάρχει φυσικό κατάστημα και δεν διατίθεται παραλαβή από σημείο. Όλες οι κρατήσεις περιλαμβάνουν μεταφορά, επαγγελματική εγκατάσταση, ρύθμιση στάθμης και αποσυναρμολόγηση στον χώρο σας στην Αθήνα.',
  },
  {
    question: 'Πότε είναι δωρεάν η μεταφορά & εγκατάσταση;',
    answer:
      'Για παραγγελίες εξοπλισμού από 150€ και άνω η μεταφορά και εγκατάσταση είναι εντελώς δωρεάν (0€). Για παραγγελίες κάτω των 150€ (όπως το Entry Party 90€) ισχύει πάγια χρέωση 30€ για όλη την Αθήνα.',
  },
  {
    question: 'Πώς συνδέω τη μουσική μου (κινητό, laptop ή DJ);',
    answer:
      'Κάθε πακέτο περιλαμβάνει καλωδίωση mini-jack/RCA/XLR για άμεση σύνδεση με laptop, κινητό ή tablet, καθώς και ασύρματο Bluetooth adapter. Μπορείτε επίσης να προσθέσετε DJ Controller ή ασύρματο μικρόφωνο UHF.',
  },
  {
    question: 'Πόση ώρα νωρίτερα φτάνετε στον χώρο;',
    answer:
      'Η ομάδα μας προσέρχεται συνήθως 60–90 λεπτά πριν την έναρξη του event ώστε ο ήχος και ο φωτισμός να είναι ρυθμισμένοι και έτοιμοι πριν φτάσουν οι καλεσμένοι σας.',
  },
];

export const DEFAULT_RENTAL_STATE: RentalState = {
  packageId: 'entry',
  addons: { mic: 0, led: 0, fog: 0, sub: 0, dj: 0 },
  guests: 80,
  venueType: 'indoor',
  zone: 'Κέντρο Αθήνας',
  eventAddress: '',
  customerPhone: '',
  eventDate: '',
  startTime: '21:00',
  notes: '',
  activePreset: 'house',
};

export const ADDON_ORDER: AddonId[] = ['mic', 'led', 'fog', 'sub', 'dj'];

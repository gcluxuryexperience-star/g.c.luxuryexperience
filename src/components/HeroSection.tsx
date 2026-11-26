import { ArrowRight, CheckCircle2, MapPin, PhoneCall, Truck } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartBuilder: () => void;
  onOpenBooking: () => void;
}

export function HeroSection({ onStartBuilder, onOpenBooking }: HeroSectionProps) {
  return (
    <section id="top" className="no-print border-b border-[#3E4047] bg-[#26272B]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#B4B6BE] tracking-wide mb-3">
                Αττική · Παράδοση &amp; Εγκατάσταση · Χωρίς Παραλαβή από Κατάστημα
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-[#F4F4F5] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)', textWrap: 'balance' }}
              >
                Ενοικίαση Ήχου &amp; Φωτισμού για Πάρτι &amp; Events στην Αθήνα
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#B4B6BE] leading-relaxed max-w-[58ch]">
                Διαμορφώστε το ηχητικό και φωτιστικό πακέτο της εκδήλωσής σας σε δευτερόλεπτα.
                Αναλαμβάνουμε τη μεταφορά, το στήσιμο, τη ρύθμιση στάθμης και την παραλαβή στον χώρο σας.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartBuilder}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#C95218] text-white text-sm font-semibold rounded-md hover:bg-[#DF5E20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4F4F5] focus-visible:outline-offset-2"
              >
                <span>Διαμόρφωση Πακέτου</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] bg-[#313237] border border-[#4D4F58] text-[#F4F4F5] text-sm font-semibold rounded-md hover:border-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F07B3F] focus-visible:outline-offset-2"
              >
                Άμεση Κράτηση Online
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-xl overflow-hidden border border-[#45474F] bg-[#1E1F23]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Επαγγελματικό ηχοσύστημα line-array και ψηφιακή κονσόλα μίξης της G.C. Sound & Events"
                title="G.C. Sound & Events — Pro Audio Setup"
                className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column policy & value strip below hero split */}
        <div className="mt-8 pt-8 border-t border-[#3E4047] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#F07B3F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#F4F4F5]">Δωρεάν Μεταφορά 150€+</h2>
              <p className="text-xs text-[#B4B6BE] mt-1 leading-relaxed">
                30€ για παραγγελίες κάτω των 150€ · 0€ από 150€ και άνω σε όλη την Αθήνα.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#F4F4F5] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#F4F4F5]">Μόνο Παράδοση &amp; Στήσιμο</h2>
              <p className="text-xs text-[#B4B6BE] mt-1 leading-relaxed">
                Χωρίς κατάστημα παραλαβής — μεταφέρουμε, στήνουμε και ρυθμίζουμε εμείς τον εξοπλισμό.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#F4F4F5] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#F4F4F5]">Έλεγχος &amp; Soundcheck</h2>
              <p className="text-xs text-[#B4B6BE] mt-1 leading-relaxed">
                Πλήρης καλωδίωση για Laptop, DJ ή Bluetooth και τεχνική ρύθμιση πριν το event.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <PhoneCall className="w-5 h-5 text-[#F4F4F5] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#F4F4F5]">Άμεση Επικοινωνία</h2>
              <p className="text-xs text-[#B4B6BE] mt-1 leading-relaxed font-mono tabular-nums">
                <a href={`tel:${BUSINESS_INFO.phoneInternational}`} className="underline underline-offset-2 text-[#F4F4F5] hover:text-[#F07B3F]">
                  {BUSINESS_INFO.phone}
                </a>{' '}
                · WhatsApp &amp; Κλήσεις
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

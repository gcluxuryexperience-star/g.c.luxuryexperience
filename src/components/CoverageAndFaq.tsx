import { useState } from 'react';
import { Check, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { ATHENS_ZONES, BUSINESS_INFO, FAQS } from '../data/catalog';

export function CoverageAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  return (
    <>
      <section id="coverage" className="no-print max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-[#3E4047]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#B4B6BE] mb-2">
              Εξυπηρέτηση Αττικής
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5]">
              Παράδοση, Στήσιμο &amp; Παραλαβή σε όλη την Αθήνα
            </h2>
            <p className="mt-3 text-sm text-[#B4B6BE] leading-relaxed">
              Η <strong className="text-[#F4F4F5]">{BUSINESS_INFO.brandName}</strong> λειτουργεί αποκλειστικά με μεταφορά και επαγγελματική
              εγκατάσταση στον χώρο της εκδήλωσής σας. Δεν χρειάζεται να μεταφέρετε εξοπλισμό — φροντίζουμε για τη
              σύνδεση, το soundcheck και την αποσυναρμολόγηση.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ATHENS_ZONES.map((zone) => (
                <div
                  key={zone.value}
                  className="flex items-center gap-2.5 p-3 bg-[#313237] border border-[#45474F] rounded-lg text-sm font-medium text-[#F4F4F5]"
                >
                  <MapPin className="w-4 h-4 text-[#F07B3F] shrink-0" aria-hidden="true" />
                  <span>{zone.value}</span>
                </div>
              ))}
              <div className="flex items-center gap-2.5 p-3 bg-[#313237] border border-[#45474F] rounded-lg text-sm font-medium text-[#F4F4F5]">
                <Check className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
                <span>Τεχνικό Soundcheck</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#B4B6BE] mb-2">
              Συχνές Ερωτήσεις
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] mb-5">
              Όσα χρειάζεται να γνωρίζετε
            </h2>

            <div className="divide-y divide-[#45474F] border border-[#45474F] bg-[#313237] rounded-lg px-5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left font-display font-semibold text-base text-[#F4F4F5] cursor-pointer min-h-[36px]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#B4B6BE] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F07B3F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-[#B4B6BE] leading-relaxed max-w-[65ch]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="no-print border-t border-[#3E4047] bg-[#222327]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#B4B6BE]">
          <div>
            <span className="font-display font-bold text-[#F4F4F5]">{BUSINESS_INFO.brandName}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Ενοικίαση Ηχητικού Εξοπλισμού &amp; Φωτισμού σε όλη την Αθήνα</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs tabular-nums">
            <a
              href={`tel:${BUSINESS_INFO.phoneInternational}`}
              className="inline-flex items-center gap-1.5 text-[#F4F4F5] hover:text-[#F07B3F] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-[#F4F4F5] hover:text-[#F07B3F] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

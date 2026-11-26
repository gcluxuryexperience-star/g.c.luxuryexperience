interface NavbarProps {
  grandTotal: number;
  hasItems: boolean;
  onOpenBooking: () => void;
}

export function Navbar({ grandTotal, hasItems, onOpenBooking }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-30 bg-[#222327]/95 backdrop-blur-sm border-b border-[#3E4047]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F07B3F] focus-visible:outline-offset-4 rounded-sm"
        >
          G.C. Sound &amp; Events
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B4B6BE]" aria-label="Κύρια πλοήγηση">
          <a
            href="#packages"
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4"
          >
            Πακέτα
          </a>
          <a
            href="#addons"
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4"
          >
            Πρόσθετα
          </a>
          <a
            href="#venue-check"
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4"
          >
            Χώρος
          </a>
          <a
            href="#coverage"
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4"
          >
            Περιοχές
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2 min-h-[40px] bg-[#C95218] text-white text-sm font-semibold rounded-md hover:bg-[#DF5E20] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-[#F4F4F5] focus-visible:outline-offset-2"
          >
            {hasItems ? `Κράτηση · ${grandTotal}€` : 'Επιλογή Πακέτου'}
          </button>
        </div>
      </div>
    </header>
  );
}

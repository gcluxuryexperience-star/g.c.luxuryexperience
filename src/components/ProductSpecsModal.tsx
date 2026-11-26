import { Check, X } from 'lucide-react';
import type { SpecPreviewItem } from '../types/rental';
import { ResilientImage } from './ResilientImage';

interface ProductSpecsModalProps {
  item: SpecPreviewItem | null;
  onClose: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

export function ProductSpecsModal({
  item,
  onClose,
  actionLabel,
  onAction,
}: ProductSpecsModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#313237] border border-[#45474F] rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-[#F4F4F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#45474F]">
          <div>
            <p className="text-xs font-medium text-[#B4B6BE]">{item.subtitle}</p>
            <h3 id="spec-modal-title" className="font-display text-lg font-bold text-[#F4F4F5]">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Κλείσιμο τεχνικών χαρακτηριστικών"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#B4B6BE] hover:text-[#F4F4F5] hover:bg-[#3B3C42] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#45474F] bg-[#222327]">
              <ResilientImage
                src={item.image}
                alt={item.title}
                title={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs text-[#B4B6BE] block">Κόστος Ενοικίασης</span>
                <span className="font-mono text-2xl font-bold text-[#F4F4F5] tabular-nums">
                  {item.price}€
                </span>
                <span className="text-xs text-[#B4B6BE] ml-1.5">/ εκδήλωση</span>
              </div>

              {item.specs.length > 0 && (
                <dl className="divide-y divide-[#45474F] border-t border-b border-[#45474F]">
                  {item.specs.map((spec) => (
                    <div key={spec.label} className="py-2 flex justify-between gap-4 text-sm">
                      <dt className="text-[#B4B6BE]">{spec.label}</dt>
                      <dd className="font-mono font-semibold text-[#F4F4F5] tabular-nums text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          {item.includedGear.length > 0 && (
            <div className="bg-[#26272B] rounded-lg p-4 border border-[#45474F]">
              <h4 className="text-sm font-bold text-[#F4F4F5] mb-3">
                Περιλαμβάνονται στον εξοπλισμό
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#D4D5DC]">
                {item.includedGear.map((gear) => (
                  <li key={gear} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#F07B3F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{gear}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#45474F] bg-[#2B2C30] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[40px] text-sm font-medium text-[#B4B6BE] hover:text-[#F4F4F5] cursor-pointer"
          >
            Κλείσιμο
          </button>
          {onAction && actionLabel && (
            <button
              type="button"
              onClick={() => {
                onAction();
                onClose();
              }}
              className="px-5 py-2 min-h-[40px] bg-[#C95218] text-white text-sm font-semibold rounded-md hover:bg-[#DF5E20] transition-colors cursor-pointer"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

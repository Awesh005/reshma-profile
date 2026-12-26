import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {InterestItem} from '../data/portfolio';
import {MediaFrame} from './MediaFrame';

interface InterestModalProps {
  item: InterestItem | null;
  onClose: () => void;
}

export function InterestModal({item, onClose}: InterestModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interest-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden bg-[#FCFCFB] shadow-2xl border border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#FCFCFB]/95 text-[#111827] border border-[#E5E7EB] transition-colors hover:bg-[#111827] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-7">
            <MediaFrame
              src={item.image}
              alt={item.imageAlt}
              title={item.title}
              aspectClass="aspect-[4/3] md:aspect-auto md:h-full"
            />
          </div>

          <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#4B5563]">
                {item.category}
              </p>
              <h3
                id="interest-modal-title"
                className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#111827]"
              >
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                {item.details}
              </p>

              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <p className="text-xs font-medium text-[#6B7280]">
                  Key strengths
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#111827]">
                  {item.qualities.map((quality) => (
                    <li
                      key={quality}
                      className="flex items-center justify-between border-b border-[#EFEFEB] pb-2 last:border-b-0 last:pb-0"
                    >
                      <span>{quality}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-8 w-full bg-[#163A5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F2944] whitespace-nowrap cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

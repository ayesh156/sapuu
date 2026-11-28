import React from 'react';
import { Ruler, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RING_SIZE_ROWS = [
  { us: 'US 5', uk: 'J½', circum: '49.3 mm', diameter: '15.7 mm' },
  { us: 'US 6', uk: 'L½', circum: '51.9 mm', diameter: '16.5 mm' },
  { us: 'US 7', uk: 'N½', circum: '54.4 mm', diameter: '17.3 mm' },
  { us: 'US 8', uk: 'P½', circum: '57.0 mm', diameter: '18.1 mm' },
  { us: 'US 9', uk: 'R½', circum: '59.5 mm', diameter: '18.9 mm' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C221E]/45 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#FFFDFB] border border-[rgba(184,138,59,0.3)] rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#F9E6E2] border-b border-[rgba(184,138,59,0.22)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-[#9E7329]" />
                <h3 className="font-serif text-xl font-semibold text-[#2C221E]">
                  Sapuu Ring &amp; Chain Size Guide
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="w-8 h-8 rounded-full bg-[#FFFDFB]/80 flex items-center justify-center text-[#2C221E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-sm text-[#5E4E47]">
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#2C221E] mb-2">
                  International Ring Size Conversion
                </h4>
                <div className="overflow-x-auto rounded-xl border border-[rgba(184,138,59,0.2)]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF3EE] text-[#2C221E]">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">US Size</th>
                        <th className="py-2.5 px-3 font-semibold">Sri Lanka / UK</th>
                        <th className="py-2.5 px-3 font-semibold">Circumference</th>
                        <th className="py-2.5 px-3 font-semibold">Inner Diameter</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(184,138,59,0.14)]">
                      {RING_SIZE_ROWS.map((row) => (
                        <tr key={row.us}>
                          <td className="py-2 px-3 font-medium text-[#2C221E]">{row.us}</td>
                          <td className="py-2 px-3">{row.uk}</td>
                          <td className="py-2 px-3 tabular-nums">{row.circum}</td>
                          <td className="py-2 px-3 tabular-nums">{row.diameter}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.18)] text-xs space-y-1.5">
                <p className="font-semibold text-[#2C221E]">
                  Necklace &amp; Chain Lengths
                </p>
                <p>
                  <strong>16 inches (40 cm):</strong> Collarbone length, ideal for Signature Floral Pendants.
                </p>
                <p>
                  <strong>18 inches (45 cm):</strong> Classic princess length resting gracefully below the collarbone.
                </p>
                <p>
                  <strong>20 inches (50 cm):</strong> Elongated silhouette suited for layering or high necklines.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

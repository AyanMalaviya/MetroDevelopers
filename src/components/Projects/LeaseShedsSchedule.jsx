// src/components/Projects/LeaseShedsSchedule.jsx
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { LEASE_SHEDS_1_TO_11, LEASE_SHEDS_TOTALS } from '../../data/leaseSheds1To11';

export default function LeaseShedsSchedule({ className = '' }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bgPage = isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]';
  const bgSurface = isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]';
  const border = isDark ? 'border-white/[0.12]' : 'border-gray-200';
  const divide = isDark ? 'divide-white/[0.12]' : 'divide-gray-200';
  const textMain = isDark ? 'text-white' : 'text-gray-900';
  const textBody = isDark ? 'text-gray-200' : 'text-gray-800';
  const textMuted = isDark ? 'text-gray-400' : 'text-gray-600';

  const whatsappText = encodeURIComponent(
    'Hello Metro Developers, I am interested in leasing Shed 1 to 11 (Possession in 1 Month) at Metro Industrial Park 1, Moraiya, Changodar, Ahmedabad, Gujarat. Please share lease rental terms and site visit availability.'
  );

  return (
    <section
      aria-label="Shed 1 to Shed 11 Available for Lease at Metro Industrial Park 1"
      className={`border ${border} ${bgSurface} ${className}`}
    >
      <div className={`p-5 sm:p-8 border-b ${border} ${bgPage}`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em]">
              <span className="w-2 h-2 rounded-full bg-brand-red metro-blink-dot" aria-hidden="true" />
              <span className="text-brand-red font-bold">Phase B · Active Lease Inventory</span>
            </div>
            <h2 className={`text-xl sm:text-3xl font-bold tracking-tight leading-tight ${textMain}`}>
              Shed 1 to Shed 11 Available for Lease and Rent —{' '}
              <span className="font-serif-editorial italic text-brand-red inline-block">
                Possession in 1 Month
              </span>
            </h2>
            <p className={`text-sm sm:text-base mt-2 leading-relaxed ${textBody}`}>
              All eleven contiguous factory and warehouse units in Phase B at Metro Industrial Park 1,
              Moraiya, Changodar, Ahmedabad, Gujarat are available for immediate lease booking with
              possession in 1 month. Individual units span from 6,020 Square Feet to 8,134 Square Feet,
              and adjacent units can be combined up to 73,045 Square Feet for large-format manufacturing,
              warehousing, or logistics operations on a 60-Foot wide Reinforced Cement Concrete internal road.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              to="/site-map?tab=park&view=map&dim=2d&highlight=1-11"
              className="py-2.5 px-4 bg-brand-red hover:bg-red-700 text-white font-mono text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center gap-2 transition-colors"
            >
              <MapPin size={14} aria-hidden="true" />
              <span>Highlight Sheds 1 to 11 on Map</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/919824235642?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center gap-2 transition-colors"
            >
              <FaWhatsapp size={14} aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <caption className="sr-only">
            Verified area and dimension schedule for Shed 1 through Shed 11 available for lease and rent with possession in 1 month at Metro Industrial Park 1, Moraiya, Changodar, Ahmedabad, Gujarat.
          </caption>
          <thead>
            <tr className={`border-b ${border} ${bgPage} font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em]`}>
              <th scope="col" className={`py-3 px-4 font-bold ${textMain}`}>Unit</th>
              <th scope="col" className={`py-3 px-3 font-bold text-brand-red text-right`}>Super Area (Square Yards)</th>
              <th scope="col" className={`py-3 px-3 font-bold text-right ${textMain}`}>Super Area (Square Feet)</th>
              <th scope="col" className={`py-3 px-3 font-semibold text-right hidden md:table-cell ${textMuted}`}>Super Area (Square Meters)</th>
              <th scope="col" className={`py-3 px-3 font-semibold text-right hidden lg:table-cell ${textMuted}`}>Estimated Carpet (Square Feet)</th>
              <th scope="col" className={`py-3 px-3 font-semibold ${textBody}`}>Dimensions (Feet)</th>
              <th scope="col" className={`py-3 px-4 font-semibold ${textBody}`}>Lease Status</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${divide}`}>
            {LEASE_SHEDS_1_TO_11.map((shed) => (
              <tr
                key={shed.number}
                className={`transition-colors ${isDark ? 'hover:bg-[#17171B]' : 'hover:bg-[#FAF9F6]'}`}
              >
                <th scope="row" className={`py-3 px-4 font-bold whitespace-nowrap ${textMain}`}>
                  <Link
                    to={`/site-map?tab=park&view=map&dim=2d&highlight=1-11&unit=${shed.number}`}
                    className="hover:text-brand-red transition-colors underline decoration-dotted underline-offset-4"
                  >
                    {shed.name}
                  </Link>
                </th>
                <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-brand-red whitespace-nowrap">
                  {shed.superSquareYards} Square Yards
                </td>
                <td className={`py-3 px-3 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${textMain}`}>
                  {shed.superSquareFeet} Square Feet
                </td>
                <td className={`py-3 px-3 text-right font-mono tabular-nums hidden md:table-cell whitespace-nowrap ${textMuted}`}>
                  {shed.superSquareMeters} Square Meters
                </td>
                <td className={`py-3 px-3 text-right font-mono tabular-nums hidden lg:table-cell whitespace-nowrap ${textMuted}`}>
                  {shed.carpetSquareFeet} Square Feet
                </td>
                <td className={`py-3 px-3 font-mono tabular-nums whitespace-nowrap ${textBody}`}>
                  {shed.dimensionsFeet}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] font-bold uppercase tracking-[0.04em] ${
                      isDark
                        ? 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                        : 'border-amber-300 bg-amber-50 text-amber-900'
                    }`}
                  >
                    {shed.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className={`border-t-2 ${border} ${bgPage} font-mono text-xs sm:text-sm font-bold`}>
              <td className={`py-3.5 px-4 ${textMain}`}>Total (11 Sheds)</td>
              <td className="py-3.5 px-3 text-right text-brand-red tabular-nums whitespace-nowrap">
                {LEASE_SHEDS_TOTALS.superSquareYards} Square Yards
              </td>
              <td className={`py-3.5 px-3 text-right tabular-nums whitespace-nowrap ${textMain}`}>
                {LEASE_SHEDS_TOTALS.superSquareFeet} Square Feet
              </td>
              <td className={`py-3.5 px-3 text-right tabular-nums hidden md:table-cell whitespace-nowrap ${textMuted}`}>
                {LEASE_SHEDS_TOTALS.superSquareMeters} Square Meters
              </td>
              <td className={`py-3.5 px-3 text-right tabular-nums hidden lg:table-cell whitespace-nowrap ${textMuted}`}>
                {LEASE_SHEDS_TOTALS.carpetSquareFeet} Square Feet
              </td>
              <td colSpan={2} className={`py-3.5 px-4 ${textBody}`}>
                Individual or Combined Lease · Call{' '}
                <a href="tel:+919824235642" className="text-brand-red hover:underline inline-flex items-center gap-1">
                  <Phone size={12} aria-hidden="true" />
                  +91 98242 35642
                </a>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}

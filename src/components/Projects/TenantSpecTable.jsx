// src/components/Projects/TenantSpecTable.jsx
import { Ruler, Zap, Truck, Award, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const TENANT_SPECS = [
  {
    code: '01',
    category: 'Shed Structure and Heights',
    icon: Ruler,
    specs: [
      { label: 'Available Unit Sizes', value: '6,020 to 8,134 Square Feet (Phase B) · Up to 73,045 Square Feet Combined', note: 'Modular layout; Shed 1 through Shed 11 can be leased individually or combined' },
      { label: 'Structure Type',       value: 'Heavy Pre-Engineered Building', note: 'High-tensile steel frame with insulated color-coated roofing sheets' },
      { label: 'Bay Spacing',          value: 'Wide column-free work spans',   note: 'Unobstructed shop floor area for production, racking, and assembly' },
    ],
  },
  {
    code: '02',
    category: 'Flooring and Loading Infrastructure',
    icon: Zap,
    specs: [
      { label: 'Floor Load Capacity',    value: '5.0 to 8.0 Tonnes per Square Meter', note: 'Laser-screed Vacuum Dewatered Flooring concrete floor; heavy machinery certified' },
      { label: 'Rolling Shutters',       value: '14 Feet Wide × 16 Feet High Motorized', note: 'Wide entry for container trailers and forklifts' },
      { label: 'Docking and Loading Bays', value: 'Dedicated Dock Leveler Space',     note: 'Smooth simultaneous loading and unloading operations' },
    ],
  },
  {
    code: '03',
    category: 'Roads, Logistics and Utilities',
    icon: Truck,
    specs: [
      { label: 'Internal Road Width',  value: '60 Feet Heavy-Duty Reinforced Cement Concrete', note: 'Full 40-Foot multi-axle freight trailer turnaround radius' },
      { label: 'Water Supply',         value: '24 Hours Dedicated Industrial Connection',      note: 'Continuous pressurized supply with overhead reserve tanks' },
      { label: 'Drainage and Waste',   value: 'Underground Industrial Drainage',               note: 'Integrated stormwater drainage and solid waste management' },
      { label: 'Weighbridge Facility', value: 'On-Site Heavy Vehicle Weighbridge',             note: 'Certified weighment for inbound and outbound logistics' },
    ],
  },
  {
    code: '04',
    category: 'Commercial and Lease Terms',
    icon: Award,
    specs: [
      { label: 'Possession Timeline',    value: 'Possession in 1 Month (Shed 1 to Shed 11)', note: 'Rapid key handover for fast machinery installation and inventory setup' },
      { label: 'Lease Agreement Tenure', value: '5 to 10 Year Corporate Leases',              note: 'Standard lock-in with 5 percent annual escalation terms' },
      { label: 'Tax and Fiscal Benefits', value: '100 Percent Goods and Services Tax Input Tax Credit', note: 'Eligible for all Goods and Services Tax registered corporate tenants' },
      { label: 'Security and Approvals', value: '24 Hours Closed-Circuit Television and Gated Security', note: '100 percent Non-Agricultural Industrial Approved; fire safety No Objection Certificate provisions' },
    ],
  },
];

export default function TenantSpecTable({ className = '' }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bgPage    = isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]';
  const bgSurface = isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]';
  const border    = isDark ? 'border-white/[0.12]' : 'border-gray-200';
  const divide    = isDark ? 'divide-white/[0.12]' : 'divide-gray-200';
  const textMain  = isDark ? 'text-white' : 'text-gray-900';
  const textBody  = isDark ? 'text-gray-200' : 'text-gray-700';
  const textMuted = isDark ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className={`border ${border} ${bgSurface} ${className}`}>
      {/* Header */}
      <div className={`p-6 sm:p-8 border-b ${border} ${bgPage}`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
              <span className="text-brand-red font-semibold">Technical Dossier</span>
              <span className={textMuted}>/</span>
              <span className={textMuted}>Metro Industrial Park 1 · Moraiya</span>
            </div>
            <h3 className={`text-xl sm:text-3xl font-bold tracking-tight leading-tight ${textMain}`}>
              Tenant Technical Specifications &amp;{' '}
              <span className="font-serif-editorial italic text-brand-red inline-block">
                Utility Matrix
              </span>
            </h3>
          </div>

          <span className={`inline-flex items-center gap-2 px-3 py-1.5 border ${border} ${bgSurface} font-mono text-[10px] uppercase tracking-[0.14em] ${textMain}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Possession in 1 Month
          </span>
        </div>
      </div>

      {/* Categories */}
      <div className={`divide-y ${divide}`}>
        {TENANT_SPECS.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.code} className="p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-brand-red">{cat.code}</span>
                  <h4 className={`text-sm sm:text-base font-bold tracking-tight ${textMain}`}>
                    {cat.category}
                  </h4>
                </div>
                <Icon size={15} className={textMuted} aria-hidden="true" />
              </div>

              <div className={`overflow-x-auto border ${border}`}>
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className={`border-b ${border} ${bgPage} font-mono text-[10px] uppercase tracking-[0.14em]`}>
                      <th className={`py-2.5 px-4 font-semibold w-1/3 ${textMuted}`}>Parameter</th>
                      <th className="py-2.5 px-4 font-bold w-1/3 text-brand-red">Specification</th>
                      <th className={`py-2.5 px-4 font-semibold w-1/3 hidden sm:table-cell ${textMuted}`}>Operational Impact</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${divide}`}>
                    {cat.specs.map((item) => (
                      <tr
                        key={item.label}
                        className={`transition-colors ${isDark ? 'hover:bg-[#17171B]/70' : 'hover:bg-[#FAF9F6]'}`}
                      >
                        <td className={`py-3 px-4 font-medium ${textBody}`}>
                          {item.label}
                        </td>
                        <td className={`py-3 px-4 font-bold tabular-nums ${textMain}`}>
                          {item.value}
                        </td>
                        <td className={`py-3 px-4 text-xs hidden sm:table-cell ${textMuted}`}>
                          {item.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className={`px-5 sm:px-7 py-4 border-t ${border} ${bgPage} flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs`}>
        <p className={textBody}>
          Custom floor loads, Reinforced Cement Concrete crane girders (5 Tonnes to 20 Tonnes), and office partitions available on request.
        </p>
        <a
          href={`https://wa.me/919824235642?text=${encodeURIComponent('Hello, I need technical leasing specifications and rate sheet for Shed 1 to Shed 11 at Metro Industrial Park 1 in Changodar, Ahmedabad, Gujarat.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-brand-red hover:underline shrink-0"
        >
          <span>Request Spec Sheet</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
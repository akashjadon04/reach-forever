import { Compare } from "../ui/compare";
import { AGENCY_MEDIA } from "../../data/agency";

interface GrowthCompareBlockProps {
  className?: string;
}

export default function GrowthCompareBlock({ className }: GrowthCompareBlockProps) {
  return (
    <div className={className}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#424245]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-rose-700">
          Before: 950 &amp; 1,120 Followers
        </span>
        <span className="text-[11px] font-medium text-[#6e6e73]">
          Move cursor across verified IG screenshots
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">
          After: 228K &amp; 180K Followers
        </span>
      </div>

      <Compare
        slideMode="hover"
        initialSliderPercentage={52}
        className="aspect-[1490/818] w-full rounded-3xl border border-black/10 bg-[#0b0b0f] shadow-[0_20px_60px_rgba(15,23,42,0.1)]"
        firstContent={
          <img
            src={AGENCY_MEDIA.beforeProfileProof}
            alt="Before Reach Forever — 950 and 1,120 Instagram followers"
            className="h-full w-full bg-[#0b0b0f] object-contain"
          />
        }
        secondContent={
          <img
            src={AGENCY_MEDIA.afterProfileProof}
            alt="After Reach Forever — 228K and 180K verified Instagram followers"
            className="h-full w-full bg-[#0b0b0f] object-contain"
          />
        }
      />
    </div>
  );
}

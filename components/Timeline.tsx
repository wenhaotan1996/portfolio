import { timeline, type TimelineEntry } from '@/lib/content';

const tones: Record<TimelineEntry['tone'], string> = {
  study: 'bg-[#A9ABA4]',
  work: 'bg-ink text-signal',
  current: 'bg-signal',
};

export default function Timeline({ now = new Date() }: { now?: Date }) {
  const firstYear = timeline[0].from[0];
  const lastYear = now.getFullYear();
  const years = Array.from(
    { length: lastYear - firstYear + 1 },
    (_, i) => firstYear + i,
  );

  // Position of a month boundary along the scale, in percent.
  const at = (year: number, monthsPassed: number) =>
    ((year - firstYear + monthsPassed / 12) / years.length) * 100;

  // Wide screens put each label inside its bar. Narrower ones have no room for
  // that, so the label sits above a slimmer bar.
  return (
    <div className="flex flex-col gap-2.5 font-semibold">
      <div
        aria-hidden="true"
        className="grid h-10 border-b-2 border-ink text-xs sm:text-[15px]"
        style={{
          gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))`,
          background: `repeating-linear-gradient(90deg, #111210 0 1px, transparent 1px calc(100% / ${
            years.length * 4
          })) 0 100% / 100% 10px no-repeat`,
        }}>
        {years.map((year) => (
          <span key={year}>
            <span className="sm:hidden">’{String(year).slice(2)}</span>
            <span className="hidden sm:inline">{year}</span>
          </span>
        ))}
      </div>
      {timeline.map(({ label, from, to, tone }) => {
        const start = at(from[0], from[1] - 1);
        const end = to ? at(to[0], to[1]) : at(lastYear, now.getMonth() + 1);
        return (
          <div key={label}>
            <p
              className="mb-1 whitespace-nowrap text-[15px] xl:hidden"
              style={
                start > 50
                  ? { marginRight: `${100 - end}%`, textAlign: 'right' }
                  : { marginLeft: `${start}%` }
              }>
              {label}
            </p>
            <div
              className={`h-4 xl:h-auto xl:px-3.5 xl:py-3 ${tones[tone]}`}
              style={{ marginLeft: `${start}%`, width: `${end - start}%` }}>
              <span className="hidden whitespace-nowrap xl:inline">
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

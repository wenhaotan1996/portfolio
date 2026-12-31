import { skills } from '@/lib/content';

export default function PartsList() {
  return (
    <section id="parts" className="shell flex flex-col gap-9 pb-[104px]">
      <h2 className="section-title">Parts list</h2>
      <dl className="slim border-b-2 border-ink text-[clamp(24px,2.5vw,36px)] font-semibold leading-[1.15]">
        {skills.map(({ group, items }) => (
          <div
            key={group}
            className="grid gap-x-6 gap-y-1 border-t-2 border-ink py-4 md:grid-cols-3">
            <dt className="text-lg leading-[1.6]">{group}</dt>
            {items.map((item) => (
              <dd key={item}>{item}</dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}

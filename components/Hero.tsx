import { plate, profile } from '@/lib/content';

const sections = [
  { href: '#work', label: 'Work' },
  { href: '#record', label: 'Record' },
  { href: '#parts', label: 'Parts' },
  { href: '#contact', label: 'Contact' },
];

const rivets = [
  'left-[13px] top-[13px]',
  'right-[13px] top-[13px]',
  'bottom-[13px] left-[13px]',
  'bottom-[13px] right-[13px]',
];

export default function Hero() {
  return (
    <header className="shell flex flex-col pb-[88px] pt-6">
      <div className="flex flex-wrap justify-between gap-x-8 font-semibold">
        <nav aria-label="Sections" className="flex flex-wrap gap-x-7">
          {sections.map(({ href, label }) => (
            <a key={href} href={href} className="text-link">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-7">
          <a href={`mailto:${profile.email}`} className="text-link">
            {profile.email}
          </a>
          <a href={profile.linkedin} className="text-link">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="nameplate mt-[clamp(72px,13vw,190px)]">
        <h1 className="nameplate-text">{profile.name}</h1>
      </div>

      <div className="relative mt-[clamp(20px,2.4vw,36px)] rounded-[14px] bg-signal px-[clamp(32px,3.4vw,52px)] py-10">
        {rivets.map((position) => (
          <span
            key={position}
            aria-hidden="true"
            className={`absolute h-3 w-3 rounded-full bg-ink ${position}`}
          />
        ))}
        <div className="grid items-end gap-x-16 gap-y-9 lg:grid-cols-2">
          <p className="slim text-[clamp(44px,6vw,88px)] font-bold leading-[0.92] tracking-[-0.02em]">
            Full-stack
            <br />
            product engineer
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-[18px]">
            {plate.map(({ label, value }) => (
              <div key={label} className="border-t-2 border-ink pt-2.5">
                <dt className="text-sm">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}

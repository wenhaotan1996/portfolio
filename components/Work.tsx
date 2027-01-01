import Image from 'next/image';
import { driftclip, projects } from '@/lib/content';

// The screenshots are already sized, compressed WebP files, so they are served
// as they are. The standalone build has no `sharp` to optimize them at runtime.
export default function Work() {
  return (
    <section
      id="work"
      aria-label="Work"
      className="on-dark bg-ink text-[#F2F2EE]">
      <div className="shell flex flex-col gap-24 pb-24 pt-[88px]">
        <article className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <h2 className="wide text-[clamp(46px,7vw,100px)] font-semibold leading-[0.9] tracking-[-0.045em]">
              {driftclip.name}
            </h2>
            <Image
              src={driftclip.image}
              alt={driftclip.alt}
              width={1440}
              height={900}
              unoptimized
              className="w-full rounded-[14px]"
            />
          </div>
          <div className="flex flex-col items-start gap-7">
            <p className="max-w-[32em] text-[22px] leading-[1.4]">
              {driftclip.summary}
            </p>
            <dl className="w-full border-b border-[#55564F]">
              {driftclip.spec.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-[minmax(90px,1fr)_3fr] gap-4 border-t border-[#55564F] py-3.5">
                  <dt className="text-[#B9BAB2]">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href={driftclip.url}
                className="inline-flex min-h-[52px] items-center rounded-lg bg-signal px-[26px] font-bold text-ink transition-colors hover:bg-white">
                Open driftclip.app
              </a>
              <a
                href={driftclip.source}
                aria-label={`Source code for ${driftclip.name}`}
                className="text-link font-bold">
                Source code
              </a>
            </div>
          </div>
        </article>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map(({ name, url, source, image, alt, imagePosition, summary }) => (
            <article
              key={name}
              className="flex flex-col overflow-hidden rounded-[14px] bg-graphite">
              <Image
                src={image}
                alt={alt}
                width={1440}
                height={900}
                unoptimized
                className="aspect-video w-full object-cover"
                style={{ objectPosition: imagePosition }}
              />
              <div className="flex flex-col items-start gap-3 px-[clamp(20px,2.4vw,32px)] pb-6 pt-7">
                <h2 className="wide text-[40px] font-semibold leading-none tracking-[-0.035em]">
                  {name}
                </h2>
                <p>{summary}</p>
                <div className="flex flex-wrap gap-x-7">
                  <a href={url} className="text-link font-bold">
                    Open {name}
                  </a>
                  <a
                    href={source}
                    aria-label={`Source code for ${name}`}
                    className="text-link font-bold">
                    Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

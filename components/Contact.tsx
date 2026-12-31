import { profile } from '@/lib/content';
import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="bg-signal">
      <div className="shell flex flex-col gap-[72px] pb-8 pt-[72px]">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-4 text-[clamp(20px,2vw,26px)] font-semibold">
            <h2 className="slim text-[clamp(44px,6vw,88px)] font-bold leading-[0.92] tracking-[-0.02em]">
              Get in touch
            </h2>
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email}
            </a>
            <a href={profile.linkedin} className="text-link">
              LinkedIn
            </a>
          </div>
          <ContactForm />
        </div>
        <div aria-hidden="true" className="nameplate">
          <p className="nameplate-text">{profile.name}</p>
        </div>
      </div>
    </section>
  );
}

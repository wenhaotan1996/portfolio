import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import PartsList from '@/components/PartsList';
import ServiceRecord from '@/components/ServiceRecord';
import Work from '@/components/Work';

// The timeline runs to today, so rebuild the page once a day.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Work />
        <ServiceRecord />
        <PartsList />
        <Contact />
      </main>
    </>
  );
}

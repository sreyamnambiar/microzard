import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ImageAnalysisYolo from '@/components/ImageAnalysisYolo';
import Benefits from '@/components/Benefits';
import CostEffective from '@/components/CostEffective';
import HowItWorks from '@/components/HowItWorks';
import Environmental from '@/components/Environmental';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ImageAnalysisYolo />
        <Benefits />
        <CostEffective />
        <HowItWorks />
        <Environmental />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}

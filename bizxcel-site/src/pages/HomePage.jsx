import Hero from '../components/Hero';
import TrustedBy from '../components/TrustedBy';
import Services from '../components/Services';
import ImpactMetrics from '../components/ImpactMetrics';
import HowWeWork from '../components/HowWeWork';
import Testimonials from '../components/Testimonials';
import WhyBizXcel from '../components/WhyBizXcel';
import CTASection from '../components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <ImpactMetrics />
      <HowWeWork />
      <Testimonials />
      <WhyBizXcel />
      <CTASection />
    </>
  );
}

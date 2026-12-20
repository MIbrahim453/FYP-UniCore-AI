import { lazy } from 'react';
import LazyOnScroll from '../../../components/Common/LazyOnScroll';
import HeroSection from '../components/HeroSection';

const FeaturesSection = lazy(() => import('../components/FeaturesSection'));
const AboutSection = lazy(() => import('../components/AboutSection'));
const SolutionSection = lazy(() => import('../components/SolutionSection'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const FaqSection = lazy(() => import('../components/FaqSection'));

export default function LandingPage() {
  return (
    <>
      <HeroSection />

      <LazyOnScroll id="features" minHeight="min-h-[520px]">
        <FeaturesSection />
      </LazyOnScroll>

      <LazyOnScroll id="about" minHeight="min-h-[680px]">
        <AboutSection />
      </LazyOnScroll>

      <LazyOnScroll id="solution" minHeight="min-h-[680px]">
        <SolutionSection />
      </LazyOnScroll>

      <LazyOnScroll id="contact" minHeight="min-h-[540px]">
        <ContactSection />
      </LazyOnScroll>

      <LazyOnScroll id="faq" minHeight="min-h-[480px]">
        <FaqSection />
      </LazyOnScroll>
    </>
  );
}

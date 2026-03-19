import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BlueCTA from '@/components/BlueCTA';
import MainFooter from '@/components/MainFooter';

export default function Home() {
  return (
    <main className="bg-white selection:bg-blue-100">
      <Navbar />
      <Hero />
      <Features />
      <BlueCTA />
      <MainFooter />
    </main>
  );
}
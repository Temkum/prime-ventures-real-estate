import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Properties from '@/components/Properties';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import CatalogSection from '@/components/CatalogSection';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <CatalogSection />
        <Properties />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;

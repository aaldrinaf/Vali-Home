import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Inspiration from './components/Inspiration';
import WhyUs from './components/WhyUs';
import ProjectsGallery from './components/ProjectsGallery';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

export default function App() {
  // Kur vjen nga një faqe tjetër me lidhje si "index.html#kontakti",
  // shko te seksioni pasi React të ketë shfaqur përmbajtjen.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Categories />
        <FeaturedProducts />
        <Inspiration />
        <WhyUs />
        <ProjectsGallery />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}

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

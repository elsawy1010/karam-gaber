import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Locations from './components/Locations';
import Programs from './components/Programs';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import FloatingChatButton from './components/FloatingChatButton';
import SocialMediaBanner from './components/SocialMediaBanner';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.dir = i18n.dir();
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 text-gray-900 dark:text-white transition-colors duration-300 font-sans flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Locations />
        <Programs />
        <Gallery />
        <SocialMediaBanner />
      </main>
      <Footer />
      <FloatingChatButton />
    </div>
  )
}

export default App;

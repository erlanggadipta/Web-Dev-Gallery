import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Gallery from './sections/Gallery';
import Budaya from './sections/Budaya';
import Maestro from './sections/Maestro';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <div id="hero">
          <Hero />
        </div>
        <Gallery />
        <Budaya />
        <Maestro />
      </main>
      <Footer />
    </div>
  );
}

export default App;

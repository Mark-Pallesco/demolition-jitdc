import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import RecentProjects from './components/RecentProjects';
import Gallery from './components/Gallery';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import QuoteCalculator from './components/QuoteCalculator';
import ServiceAreas from './components/ServiceAreas';
import ContactForm from './components/ContactForm';
import GoogleMap from './components/GoogleMap';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
    return (
        <div className="overflow-x-hidden">
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Gallery />
            <Testimonials />
            <QuoteCalculator />
            <ContactForm />
            <Footer />
            <FloatingButtons />
        </div>
    );
}

export default App;

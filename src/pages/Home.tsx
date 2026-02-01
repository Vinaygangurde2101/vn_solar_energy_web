import HeroSlider from '../components/HeroSlider';
import Features from '../components/Features';
import Portfolio from '../components/Portfolio';
import Process from '../components/Process';
import LeadForm from '../components/LeadForm';
import QuoteCalculator from '../components/QuoteCalculator';
import InteractiveHub from '../components/InteractiveHub';

function Home() {
    return (
        <>
            <HeroSlider />
            <Features />
            <QuoteCalculator />
            <Portfolio />
            <Process />
            <InteractiveHub />
            <LeadForm />
        </>
    );
}

export default Home;



import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactFloating from './components/ContactFloating';
import Home from './pages/Home';
import SchemesPage from './pages/SchemesPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schemes" element={<SchemesPage />} />
          </Routes>
        </main>
        <Footer />
        <ContactFloating />
      </div>
    </Router>
  );
}

export default App;



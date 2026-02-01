import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const isHome = location.pathname === '/';

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || !isHome ? 'bg-[#1a4a8e] shadow-lg' : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img
              src="/vn_logo.png"
              alt="VN Solar Energy"
              className="h-[65px] w-auto transition-all duration-300"
            />

          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('solutions')}
              className="text-white hover:text-[#f39200] transition-colors duration-200 font-medium"
            >
              Solutions
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-white hover:text-[#f39200] transition-colors duration-200 font-medium"
            >
              Portfolio
            </button>
            <Link
              to="/schemes"
              className={`transition-colors duration-200 font-medium ${location.pathname === '/schemes' ? 'text-[#f39200]' : 'text-white hover:text-[#f39200]'}`}
            >
              Govt. Schemes
            </Link>
            <button
              onClick={() => scrollToSection('process')}
              className="text-white hover:text-[#f39200] transition-colors duration-200 font-medium"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#f39200] text-white px-6 py-2.5 rounded-full hover:bg-[#e08500] transition-colors duration-200 font-semibold shadow-lg hover:shadow-xl"
            >
              Free Consultation
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-[#f39200] transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1a4a8e] border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            <button
              onClick={() => scrollToSection('solutions')}
              className="block w-full text-left text-white hover:text-[#f39200] transition-colors py-2 font-medium"
            >
              Solutions
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="block w-full text-left text-white hover:text-[#f39200] transition-colors py-2 font-medium"
            >
              Portfolio
            </button>
            <Link
              to="/schemes"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left text-white hover:text-[#f39200] transition-colors py-2 font-medium"
            >
              Govt. Schemes
            </Link>
            <button
              onClick={() => scrollToSection('process')}
              className="block w-full text-left text-white hover:text-[#f39200] transition-colors py-2 font-medium"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full bg-[#f39200] text-white px-6 py-3 rounded-full hover:bg-[#e08500] transition-colors font-semibold mt-4"
            >
              Free Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


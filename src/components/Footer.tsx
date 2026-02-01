import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleNav = (id: string) => {
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="bg-[#1a4a8e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <img
              src="/gemini_generated_image_xzc9mkxzc9mkxzc9.png"
              alt="VN Solar Energy"
              className="h-[50px] w-auto mb-4"
            />
            <p className="text-white/80 leading-relaxed">
              VN Solar Energy Solution provides end-to-end solar installations for homes and businesses. Save on utility costs while powering a cleaner, sustainable tomorrow.            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('solutions')}
                  className="text-white/80 hover:text-[#f39200] transition-colors"
                >
                  Solutions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('portfolio')}
                  className="text-white/80 hover:text-[#f39200] transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <Link
                  to="/schemes"
                  className="text-white/80 hover:text-[#f39200] transition-colors"
                >
                  Govt. Schemes
                </Link>
              </li>
              <li>
                <button
                  onClick={() => handleNav('process')}
                  className="text-white/80 hover:text-[#f39200] transition-colors"
                >
                  Process
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="text-white/80 hover:text-[#f39200] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-white/80">
              <li>Residential Solar Systems</li>
              <li>Commercial Installations</li>
              <li>Industrial Solutions</li>
              <li>Battery Storage Systems</li>
              <li>Maintenance & Monitoring</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={20} className="flex-shrink-0 mt-1 text-[#f39200]" />
                <span className="text-white/80">
                  VN Solar Energy Solutions, Mhasavad, Jalgaon, Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={20} className="text-[#f39200]" />
                <span className="text-white/80">+91 7264984551</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={20} className="text-[#f39200]" />
                <span className="text-white/80">vnsolarenergy@gmail.com</span>
              </li>
            </ul>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f39200] transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f39200] transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f39200] transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/60">
          <p>&copy; 2026 VN Solar Energy Solution. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


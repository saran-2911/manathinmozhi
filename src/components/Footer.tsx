import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { language } = useLanguage();
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className={`text-2xl font-display font-bold mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
              {language === "en" ? "Kavithaikal" : "கவிதைகள்"}
            </h3>
            <p className={`text-sm opacity-80 ${language === "ta" ? "tamil-text" : ""}`}>
              {language === "en" ? "Exploring life through the beauty of Tamil poetry" : "தமிழ் கவிதையின் அழகு வழியாக வாழ்க்கையை ஆராய்தல்"}
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="block opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-smooth">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="block opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-smooth">
                  About
                </a>
              </li>
              <li>
                <a href="#poems" className="block opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-smooth">
                  Kavithaikal
                </a>
              </li>
              <li>
                <a href="#books" className="block opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-smooth">
                  Books
                </a>
              </li>
              <li>
                <a href="#contact" className="block opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-smooth">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <a href="mailto:manathinmozhi2021@gmail.com" className="block opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-smooth">
                manathinmozhi2021@gmail.com
              </a>
              {/* <a href="tel:+919080111103" className="block opacity-80 hover:opacity-100 hover:text-[#D4C17A] hover:translate-x-2 transition-smooth">
                +91 90801 1103
              </a> */}
              <p className="block opacity-80 hover:opacity-100 hover:text-[#D4C17A] hover:translate-x-2 transition-smooth">
                Kanchipuram, Tamil Nadu
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-sm opacity-80 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 fill-current" /> for Tamil Poetry
          </p>
          <p className="tamil-text text-xs opacity-60 mt-2">
            தமிழ் கவிதைக்கான அன்புடன்
          </p>
          <p className="text-xs opacity-60 mt-4">
            © 2025 Bindhu's Words. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

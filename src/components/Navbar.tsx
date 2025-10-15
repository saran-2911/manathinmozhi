import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import logo from "@/assets/logo.jpg";

const Navbar = () => {
  const { language, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight - 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home", tamil: "முகப்பு" },
    { href: "#about", label: "About", tamil: "என்னைப் பற்றி" },
    { href: "#poems", label: "Kavithaikal", tamil: "கவிதைகள்" },
    { href: "#books", label: "Books", tamil: "புத்தகங்கள்" },
    { href: "#gallery", label: "Gallery", tamil: "படத்தொகுப்பு" },
    { href: "#contact", label: "Contact", tamil: "தொடர்பு" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const LanguageToggle = () => (
    <button
      onClick={toggleLanguage}
      aria-label="Toggle language"
      className="relative flex items-center w-[72px] h-8 cursor-pointer rounded-full bg-muted p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
    >
      <span
        className={`absolute h-6 w-8 transform rounded-full bg-primary shadow-soft transition-transform ${
          language === 'en' ? 'translate-x-0' : 'translate-x-8'
        }`}
      />
      <span className="relative z-10 flex w-full justify-around items-center">
        <span className={`text-xs font-bold transition-colors ${language === 'en' ? 'text-primary-foreground' : 'text-foreground/80'}`}>
          EN
        </span>
        <span className={`text-sm font-bold transition-colors ${language === 'ta' ? 'text-primary-foreground' : 'text-foreground/80'}`}>
          த
        </span>
      </span>
    </button>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled || isMobileMenuOpen
          ? "bg-white/80 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="flex items-center gap-3 text-xl md:text-2xl font-kaushan text-primary transition duration-300 hover:text-accent"
          >
            <img src={logo} alt="Bindhu's Words Logo" className="h-10 w-10 rounded-full object-cover" />
            Bindhu's Words
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center gap-1 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className={`px-3 py-2 text-lg font-medium transition-smooth relative group font-kaushan ${
                  isScrolled ? "text-black/90 hover:text-black" : "text-white/90 hover:text-primary"
                }`}
              >
                <span className={language === "en" ? "" : "tamil-text text-sm"}>
                  {language === "en" ? link.label : link.tamil}
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle />
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
          <div className="hidden md:flex items-center">
            <LanguageToggle />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="block px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-smooth"
              >
                <span className={language === "en" ? "" : "tamil-text"}>
                  {language === "en" ? link.label : link.tamil}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

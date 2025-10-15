import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import authorPortrait from "@/assets/author-portrait1.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  const { language } = useLanguage();
    // const line1 = "மனதின்மொழி";


  const line1 = language === "en" ? "Manathinmozhi" : "மனதின்மொழி";

  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const letterVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0A4870 0%, #248D9A 50%, #46C8B6 100%)",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left animate-fade-in-up pt-24 md:pt-0">
            <motion.h1
            // className="text-4xl md:text-6xl lg:text-7xl font-body font-bold text-primary-foreground mb-6 leading-tight tamil-text"

              className={`text-4xl md:text-6xl lg:text-7xl font-body font-bold text-primary-foreground mb-6 leading-tight ${language === "ta" ? "tamil-text" : ""}`}
              variants={sentence}
              initial="hidden"
              animate="visible"
              key={language}
            >
              {line1.split("").map((char, index) => (
                <motion.span key={char + "-" + index} variants={letterVariant}>
                  {char}
                </motion.span>
              ))}
            </motion.h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl text-accent mb-8 leading-relaxed">
              A page for Tamil and English Poems...!!!
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-6 italic font-body tamil-text">
              "எண்ணங்களின் மொழியும்
              <br />
              உணர்வுகளின் வெளிப்பாடும்
              <br />
              கவிதையோ...?"
            </p>
            <p className="text-base md:text-lg text-primary-foreground/80 mb-8 font-semibold md:pl-15">
              - Bindhu's Words!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elegant transition-smooth"
                onClick={() => scrollToSection("#poems")}
              >
                {language === "en" ? "Read Kavithaikal" : "கவிதைகளை படியுங்கள்"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground hover:text-foreground transition-smooth backdrop-blur-sm"
                onClick={() => scrollToSection("#books")}
              >
                {language === "en" ? "View Books" : "புத்தகங்களைப் பார்க்கவும்"}
              </Button>
            </div>
          </div>

          {/* Author Image */}
          <div className="flex justify-center animate-fade-in">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-warm rounded-2xl blur opacity-60 group-hover:opacity-80 transition-smooth" />
              <img
                src={authorPortrait}
                alt="Poetry Author"
                className="relative rounded-2xl shadow-elegant w-full max-w-md object-cover aspect-[3/4]"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-primary-foreground/60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

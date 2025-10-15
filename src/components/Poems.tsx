import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import bg1 from "@/assets/bg1.jpg";
import bg2 from "@/assets/bg2.png";
import bg3 from "@/assets/bg3.png";
import bg4 from "@/assets/bg4.png";
 
// ----------------------------------------------------------------
// ALL REQUIRED IMAGE IMPORTS
// ----------------------------------------------------------------

// LOVE/NATURE Images (assuming generic 'l' prefix for the first set)
import le1 from "@/assets/le1.jpg";
import le2 from "@/assets/le2.jpg";
import le3 from "@/assets/le3.jpg";
import le4 from "@/assets/le4.jpg";
import le5 from "@/assets/le5.jpg";
import le6 from "@/assets/le6.jpg";
import lt1 from "@/assets/lt1.jpg";
import lt2 from "@/assets/lt2.jpg";
import lt3 from "@/assets/lt3.jpg";
import lt4 from "@/assets/lt4.jpg";
import lt5 from "@/assets/lt5.jpg";
import lt6 from "@/assets/lt6.jpg";

// LIFE Images (Using existing images as placeholders for lie*/lit*)
import lie1 from "@/assets/lie1.jpg"; import lie2 from "@/assets/lie2.jpg"; import lie3 from "@/assets/lie3.jpg";
import lie4 from "@/assets/lie4.jpg"; import lie5 from "@/assets/lie5.jpg"; import lie6 from "@/assets/lie6.jpg";
import lit1 from "@/assets/lit1.jpg"; import lit2 from "@/assets/lit2.jpg"; import lit3 from "@/assets/lit3.jpg";
import lit4 from "@/assets/lit4.mp4"; import lit5 from "@/assets/lit5.jpg"; import lit6 from "@/assets/lit6.jpg";

// MOTIVATION Images (Using existing images as placeholders for me*/mt*)
import me1 from "@/assets/me1.jpg"; import me2 from "@/assets/me2.jpg"; import me3 from "@/assets/me3.jpg";
import me4 from "@/assets/me4.jpg"; import me5 from "@/assets/me5.jpg"; import me6 from "@/assets/me6.jpg";
import mt1 from "@/assets/mt1.jpg"; import mt2 from "@/assets/mt2.jpg"; import mt3 from "@/assets/mt3.jpg";
import mt4 from "@/assets/mt4.jpg"; import mt5 from "@/assets/mt5.jpg"; import mt6 from "@/assets/mt6.jpg";

// NATURE Images (as requested)
import ne1 from "@/assets/ne1.jpg"; import ne2 from "@/assets/ne2.jpg"; import ne3 from "@/assets/ne3.jpg";
import ne4 from "@/assets/ne4.jpg"; import ne5 from "@/assets/ne5.jpg"; import ne6 from "@/assets/ne6.jpg";
import nt1 from "@/assets/nt1.jpg"; import nt2 from "@/assets/nt2.jpg"; import nt3 from "@/assets/nt3.jpg";
import nt4 from "@/assets/nt4.jpg"; import nt5 from "@/assets/nt5.jpg"; import nt6 from "@/assets/nt6.jpg";

// Array Definitions for easier mapping
const loveNatureEnImages = [le1, le2, le3, le4, le5, le6];
const loveNatureTaImages = [lt1, lt2, lt3, lt4, lt5, lt6];
const lifeEnImages = [lie1, lie2, lie3, lie4, lie5, lie6];
const lifeTaImages = [lit1, lit2, lit3, lit4, lit5, lit6];
const motivationEnImages = [me1, me2, me3, me4, me5, me6];
const motivationTaImages = [mt1, mt2, mt3, mt4, mt5, mt6];
const natureEnImages = [ne1, ne2, ne3, ne4, ne5, ne6];
const natureTaImages = [nt1, nt2, nt3, nt4, nt5, nt6];


const categories = [
  // LOVE CATEGORY (Uses l* images)
  {
    id: "love",
    name: "Love",
    tamil: "காதல்",
    icon: "❤️",
    bgColor: "bg-rose-100",
    darkBgColor: "dark:bg-rose-950/50",
    bgImage: bg1,
    poems: {
      en: loveNatureEnImages.map((img, i) => ({ src: img, alt: `Love Poem ${i + 1}`, title: ``, text: `A stanza of love in English ${i + 1}.` })),
      ta: loveNatureTaImages.map((img, i) => ({ src: img, alt: `காதல் கவிதை ${i + 1}`, title: ``, text: `தமிழில் காதல் கவிதை வரிகள் ${i + 1}.` })),
    },
  },
  
  // LIFE CATEGORY (Uses lie* and lit* images)
  {
    id: "life",
    name: "Life",
    tamil: "வாழ்க்கை",
    icon: "🌟",
    bgColor: "bg-sky-100",
    darkBgColor: "dark:bg-blue-950/50",
    bgImage: bg2,
    poems: {
      en: lifeEnImages.map((img, i) => ({ src: img, alt: `Life Poem ${i + 1}`, title: ``, text: `A stanza of life in English ${i + 1}.` })),
      ta: lifeTaImages.map((img, i) => ({ src: img, alt: `வாழ்க்கை கவிதை ${i + 1}`, title: ``, text: `தமிழில் வாழ்க்கை கவிதை வரிகள் ${i + 1}.` })),
    },
  },
  
  // NATURE CATEGORY (Uses l* images)
  {
    id: "nature",
    name: "Nature",
    tamil: "இயற்கை",
    icon: "🍃",
    bgColor: "bg-green-100",
    darkBgColor: "dark:bg-teal-950/50",
    bgImage: bg3,
    poems: {
      en: natureEnImages.map((img, i) => ({ src: img, alt: `Nature Poem ${i + 1}`, title: ``, text: `A stanza of nature in English ${i + 1}.` })),
      ta: natureTaImages.map((img, i) => ({ src: img, alt: `இயற்கை கவிதை ${i + 1}`, title: ``, text: `தமிழில் இயற்கை கவிதை வரிகள் ${i + 1}.` })),
    },
  },
  
  // MOTIVATION CATEGORY (Uses me* and mt* images)
  {
    id: "motivation",
    name: "Motivation",
    tamil: "ஊக்கம்",
    icon: "🔥",
    bgColor: "bg-red-100",
    darkBgColor: "dark:bg-amber-950/50",
    bgImage: bg4,
    poems: {
      en: motivationEnImages.map((img, i) => ({ src: img, alt: `Motivation Poem ${i + 1}`, title: ``, text: `A stanza of motivation in English ${i + 1}.` })),
      ta: motivationTaImages.map((img, i) => ({ src: img, alt: `ஊக்க கவிதை ${i + 1}`, title: ``, text: `தமிழில் ஊக்க கவிதை வரிகள் ${i + 1}.` })),
    },
  },
];

const Poems = () => {
  const { language } = useLanguage();
  // Ensure the initial active category is updated to match the data structure
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const currentPoems = activeCategory.poems[language];

  const handleNext = () => {
    if (selectedImageIndex === null) return;
    const nextIndex = (selectedImageIndex + 1) % currentPoems.length;
    setSelectedImageIndex(nextIndex);
  };

  const handlePrevious = () => {
    if (selectedImageIndex === null) return;
    const prevIndex = (selectedImageIndex - 1 + currentPoems.length) % currentPoems.length;
    setSelectedImageIndex(prevIndex);
  };

  const cardVariants = {
    initial: { opacity: 0, scale: 0.9, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9 },
  };

  return (
    <>
      {/* Lightbox - Moved to top level to ensure it covers the navbar */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImageIndex(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-card/80 hover:bg-muted transition-smooth z-20"
              onClick={() => setSelectedImageIndex(null)}
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-4 md:left-8 p-2 rounded-full bg-card/50 hover:bg-muted transition-smooth z-20"
              onClick={(e) => { e.stopPropagation(); handlePrevious(); }}
            >
              <ChevronLeft className="w-8 h-8 text-foreground" />
            </button>

            <button
              className="absolute right-4 md:right-8 p-2 rounded-full bg-card/50 hover:bg-muted transition-smooth z-20"
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
              <ChevronRight className="w-8 h-8 text-foreground" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedImageIndex + language} // Include language in key for lightbox transition
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={currentPoems[selectedImageIndex].src}
                  alt={currentPoems[selectedImageIndex].alt}
                  className="max-w-[85vw] max-h-[85vh] object-contain rounded-lg shadow-elegant"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="poems"
        className="relative py-20 md:py-32 bg-cover bg-center bg-fixed transition-all duration-1000 overflow-hidden"
        style={{
        backgroundImage: `url(${activeCategory.bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
      }}
    >
      {/* Overlay for readability */}
        <div
          className={`absolute inset-0 bg-background/50 backdrop-blur-[2px] z-0 transition-colors duration-1000 ${activeCategory.bgColor}/70 ${activeCategory.darkBgColor}/70`}
        />

        <div className="container mx-auto px-4 relative z-10">
        
        <div className="text-center mb-12 md:mb-16">
          <h2 className={`text-3xl md:text-5xl font-display font-bold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
            {language === "en" ? "Kavithaigal Gallery" : "கவிதைத் தொகுப்பு"}
          </h2>
          <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
        </div>

        {/* Category Toggles */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-8 py-4 rounded-full text-xs font-semibold transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                activeCategory.id === cat.id
                  ? "text-primary-black"
                  : "text-black/80 hover:text-black"
              }`}
            >
              {activeCategory.id === cat.id && (
                <motion.div
                  layoutId="active-category-pill"
                  className="absolute inset-0 bg-gradient-warm rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-2xl">{cat.icon}</span>
                <span className={language === "ta" ? "tamil-text" : ""}>
                  {language === "en" ? cat.name : cat.tamil}
                </span>
              </span>
            </button>
          ))}
        </div>

        {/* Category Title */}
        <AnimatePresence mode="wait">
          <motion.h3
            key={activeCategory.id + language}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={`text-center text-2xl font-display font-bold text-foreground/80 mb-12 ${language === "ta" ? "tamil-text" : ""}`}
          >
            {language === "en" ? `${activeCategory.name} Kavithaigal` : `${activeCategory.tamil} கவிதைகள்`} {activeCategory.icon}
          </motion.h3>
        </AnimatePresence>

        {/* Poems Grid: Smooth image and text transition is handled by AnimatePresence key */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id + language} // Key changes when language changes/category changes
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }} // Fade transition for the whole grid
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {currentPoems.map((poem, index) => (
              <motion.div
                key={index} // Key needs to be stable within the language block
                variants={cardVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-xl shadow-soft hover:shadow-elegant transition-shadow duration-300 cursor-pointer"
                onClick={() => setSelectedImageIndex(index)}
              >
                <img
                  src={poem.src}
                  alt={poem.alt}
                  className="w-full h-96 object-cover rounded-xl transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 rounded-xl transition-opacity duration-300 group-hover:bg-black/40" />
                
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        </div>
      </section>
    </>
  );
};

export default Poems;

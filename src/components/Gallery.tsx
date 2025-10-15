import { useState, useRef } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import { motion, useInView, AnimatePresence } from "framer-motion";

const Gallery = () => {
  const { language } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      src: gallery1,
      alt: "Book Launch Event",
      caption: "World record book launching event",
      tamilCaption: "உலக சாதனை புத்தக வெளியீட்டு விழா",
    },
    {
      src: gallery2,
      alt: "Poetry Reading",
      caption: "Honour for Manuscript Making & Organising",
      tamilCaption: "கையெழுத்துப் பிரதி தயாரித்தல் மற்றும் ஒழுங்கமைத்தலுக்கான மரியாதை",
    },
    {
      src: gallery3,
      alt: "Poetry Poster",
      caption: "English Poetry Competition",
      tamilCaption: "ஆங்கில கவிதைப் போட்டி",
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  return (
    <section id="gallery" className="py-20 md:py-32 bg-card" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12 md:mb-16">
          <h2 className={`text-3xl md:text-5xl font-display font-bold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
            {language === "en" ? "Gallery" : "படத்தொகுப்பு"}
          </h2>
          <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
            {images.map((image, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl shadow-soft hover:shadow-elegant transition-smooth cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-72 object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                    <p className={`font-display font-semibold text-lg mb-1 ${language === "ta" ? "tamil-text" : ""}`}>
                      {language === "en" ? image.caption : image.tamilCaption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-card hover:bg-muted transition-smooth z-10"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
              <motion.img
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 250, damping: 25 }}
                src={selectedImage}
                alt="Gallery item"
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-elegant"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;

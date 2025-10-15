import { useRef } from "react";
import { Heart, Feather, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, useInView } from "framer-motion";

const About = () => {
  const { language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="about" className="py-20 md:py-32 bg-card" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12 md:mb-16">
            <h2 className={`text-3xl md:text-5xl font-display font-bold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
              {language === "en" ? "About Me" : "என்னைப் பற்றி"}
            </h2>
            <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="prose prose-lg max-w-none mb-12">
            {language === "en" ? (
              <>
                <p className="text-foreground/80 text-lg leading-relaxed mb-4">
                  Brintha Srinivasan is a passionate Writer, Author, Co-author, and Compiler from Tamil Nadu, India, who expresses what she feels and learns through her words in both Tamil and English. She is the author of the Tamil poetry book “எல்லையற்ற எண்ணங்கள்” and has contributed as a co-author in several anthologies.
                </p>
                <p className="text-foreground/80 text-lg leading-relaxed mb-4">
                  Her writing journey began with simple diary scribbles and took a beautiful turn in 2021 when she started sharing her works on Instagram through the YourQuote app, which played a major role in shaping her creative path. With the support of her well-wishers and readers, she is now a published author of two books.
                </p>
                <p className="text-foreground/80 text-lg leading-relaxed mb-4">
                  Her writings gracefully capture emotions such as love, motivation, solitude, heartbreak, and the beauty of nature - all woven through the rhythm of poetry and heartfelt quotes. Poetry, to her, is not merely writing but an expression of the soul. Her favourite genres include poetry, quotes writing, emotional expression, and nature-inspired motivation.
                </p>
                <p className="text-foreground/80 text-lg leading-relaxed mb-4">
                  To explore more of her works, follow her on Instagram{' '}
                  <a
                    href="https://instagram.com/_manathinmozhi_?igshid=ZGUzMzM3NWJiOQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                     @manathinmozhi
                  </a>.
                </p>
              </>
            ) : (
              <>
                <p className="tamil-text text-lg leading-relaxed mb-4 text-foreground/80">
                  பிருந்தா சீனுவாசன், தமிழ்நாட்டைச் சேர்ந்த ஒரு உணர்ச்சிமிக்க எழுத்தாளர், நூலாசிரியர், இணை-ஆசிரியர் மற்றும் தொகுப்பாளர் ஆவார். அவர் தனது உணர்வுகளையும் கற்றல்களையும் தமிழ் மற்றும் ஆங்கிலம் ஆகிய இரு மொழிகளிலும் தனது வார்த்தைகள் மூலம் வெளிப்படுத்துகிறார். இவர் "எல்லையற்ற எண்ணங்கள்" என்ற தமிழ் கவிதை நூலின் ஆசிரியர் மற்றும் பல தொகுப்பு நூல்களில் இணை-ஆசிரியராகப் பங்களித்துள்ளார்.
                </p>
                <p className="tamil-text text-lg leading-relaxed mb-4 text-foreground/80">
                  அவரது எழுத்துப் பயணம் எளிய டைரி குறிப்புகளில் தொடங்கி, 2021-ல் ஒரு அழகான திருப்பத்தை எடுத்தது. YourQuote செயலி மூலம் தனது படைப்புகளை இன்ஸ்டாகிராமில் பகிரத் தொடங்கியபோது, அது அவரது படைப்புப் பாதையை வடிவமைப்பதில் முக்கியப் பங்கு வகித்தது. தனது நலம் விரும்பிகள் மற்றும் வாசகர்களின் ஆதரவுடன், அவர் இப்போது இரண்டு புத்தகங்களை வெளியிட்ட எழுத்தாளராக உள்ளார்.
                </p>
                <p className="tamil-text text-lg leading-relaxed mb-4 text-foreground/80">
                  அவரது எழுத்துக்கள் காதல், ஊக்கம், தனிமை, மனமுறிவு மற்றும் இயற்கையின் அழகு போன்ற உணர்ச்சிகளை கவிதை மற்றும் இதயப்பூர்வமான மேற்கோள்களின் தாளத்தில் அழகாகப் படம்பிடிக்கின்றன. கவிதை என்பது அவருக்கு எழுதுவது மட்டுமல்ல, ஆன்மாவின் வெளிப்பாடு. கவிதை, மேற்கோள் எழுதுதல், உணர்ச்சி வெளிப்பாடு மற்றும் இயற்கையால் ஈர்க்கப்பட்ட ஊக்கம் ஆகியவை அவருக்குப் பிடித்த வகைகள்.
                </p>
                <p className="tamil-text text-lg leading-relaxed mb-4 text-foreground/80">
                  அவரது படைப்புகளை மேலும் ஆராய, இன்ஸ்டாகிராமில் பின்தொடரவும்{' '}
                  <a
                    href="https://instagram.com/_manathinmozhi_?igshid=ZGUzMzM3NWJiOQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    📖 @manathinmozhi
                  </a>{' '}
                  .
                </p>
              </>
            )}
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants} className="bg-muted/50 p-6 rounded-xl hover:shadow-elegant transition-shadow duration-300 text-center">
              <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-black/70" />
              </div>
              <h4 className={`font-display font-semibold text-lg mb-2 text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en" ? "Passion" : "பற்று"}
              </h4>
              <p className={`text-sm text-foreground/70 ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en" 
                  ? "Poetry is not just what I write; it's who I am. Every verse flows from deep within my soul."
                  : "கவிதை என்பது நான் எழுதுவது மட்டுமல்ல; அது நானே. ஒவ்வொரு வரியும் என் ஆன்மாவின் ஆழத்திலிருந்து பாய்கிறது."}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-muted/50 p-6 rounded-xl hover:shadow-elegant transition-shadow duration-300 text-center">
              <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
                <Feather className="w-6 h-6 text-black/70" />
              </div>
              <h4 className={`font-display font-semibold text-lg mb-2 text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en" ? "Expression" : "வெளிப்பாடு"}
              </h4>
              <p className={`text-sm text-foreground/70 ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en"
                  ? "Each poem is a window into the human experience, crafted with care and authenticity."
                  : "ஒவ்வொரு கவிதையும் மனித அனுபவத்திற்கான ஒரு ஜன்னல், கவனத்துடனும் உண்மையுடனும் வடிவமைக்கப்பட்டது."}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-muted/50 p-6 rounded-xl hover:shadow-elegant transition-shadow duration-300 text-center">
              <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-black/70" />
              </div>
              <h4 className={`font-display font-semibold text-lg mb-2 text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en" ? "Inspiration" : "ஊக்கம்"}
              </h4>
              <p className={`text-sm text-foreground/70 ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en"
                  ? "My inspiration comes from life itself - nature, love, spirituality, and the beauty of existence."
                  : "என் உத்வேகம் வாழ்க்கையிலிருந்தே வருகிறது - இயற்கை, காதல், ஆன்மீகம், மற்றும் இருப்பின் அழகு."}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { ShoppingCart, Star, StarHalf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import bookCover from "@/assets/book-cover.jpg";
import bookCover2 from "@/assets/book-cover2.jpg";

const Books = () => {
  const { language } = useLanguage();

  const books = [
    {
      title: "Boundless Thoughts",
      tamilTitle: "எல்லையற்ற எண்ணங்கள்", // Corrected from "எழுதப்படாத எண்ணங்களின் ஒலிகள்"
      cover: bookCover,
      amazonLink: "https://www.amazon.in/dp/B0CH9N31MM?ref=myi_title_dp",
      rating: 4.8,
      pages: 68,
      lang: "Tamil",
      publisher: "Brintha Srinivasan",
      tamilPublisher: "பிருந்தா சீனுவாசன்",
      year: 2024,
      description: "A carefully curated collection of Tamil poems exploring the depths of human emotions, the beauty of nature, life's profound questions, and spiritual awakening.",
      tamilDescription: "காதல், இயற்கை, வாழ்க்கை மற்றும் ஆன்மீகம் பற்றிய ஆழமான கவிதைகளின் தொகுப்பு. ஒவ்வொரு கவிதையும் உங்கள் இதயத்தைத் தொடும் வகையில் எழுதப்பட்டது.",
    },
    {
      title: "Echoes of Unwritten Thoughts",
      tamilTitle: "எழுதப்படாத எண்ணங்களின் ஒலிகள்",
      cover: bookCover2, // Using gallery-2.jpg as requested previously
      amazonLink: "https://www.amazon.in/dp/B0DYK9YFT9", // Add correct link
      rating: 4.9,
      pages: 80,
      lang: "English",
      publisher: "Brintha Srinivasan",
      tamilPublisher: "பிருந்தா சீனுவாசன்",
      year: 2025,
      description: "A new collection of poems that delve into the silent conversations between nature and the soul, capturing moments of solitude and connection.",
      tamilDescription: "இயற்கைக்கும் ஆன்மாவுக்கும் இடையிலான மௌன உரையாடல்களை ஆராயும் புதிய கவிதைகளின் தொகுப்பு, தனிமை மற்றும் இணைப்பின் தருணங்களைப் படம்பிடிக்கிறது.",
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        // Full star
        stars.push(<Star key={i} className="w-4 h-4 fill-accent text-accent" />);
      } else if (rating >= i - 0.5) {
        // Half star
        stars.push(<StarHalf key={i} className="w-4 h-4 fill-accent text-accent" />);
      } else {
        // Empty star
        stars.push(<Star key={i} className="w-4 h-4 text-muted-foreground" />);
      }
    }
    return stars;
  };
  return (
    <section id="books" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className={`text-3xl md:text-5xl font-display font-bold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
            {language === "en" ? "Published Books" : "வெளியிடப்பட்ட புத்தகங்கள்"}
          </h2>
          <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {books.map((book, index) => (
            <Card key={index} className="overflow-hidden shadow-elegant border-border flex flex-col animate-fade-in-up">
              <div className="grid md:grid-cols-2">
                <div className="relative bg-muted p-6 flex items-center justify-center">
                  <img src={book.cover} alt={book.title} className="rounded-lg shadow-lg max-h-64 object-contain" />
                </div>
                <div className="p-6 flex flex-col">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className={`text-xl font-display font-bold text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                      {language === "en" ? book.title : book.tamilTitle}
                    </CardTitle>
                    <div className="flex items-center gap-1 mb-4">
                      {renderStars(book.rating)}
                      <span className="text-xs text-muted-foreground ml-2">({book.rating}/5)</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 flex-grow">
                    <p className={`text-sm text-foreground/80 leading-relaxed mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
                      {language === "en" ? book.description : book.tamilDescription}
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      <div>
                        <p className={`text-xs text-muted-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                          {language === "en" ? "Pages" : "பக்கங்கள்"}
                        </p>
                        <p className="font-semibold text-foreground">{book.pages}</p>
                      </div>
                      <div>
                        <p className={`text-xs text-muted-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                          {language === "en" ? "Language" : "மொழி"}
                        </p>
                        <p className={`font-semibold text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                          {language === "en" ? book.lang : "தமிழ்"}
                        </p>
                      </div>
                      <div>
                        <p className={`text-xs text-muted-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                          {language === "en" ? "Publisher" : "வெளியீட்டாளர்"}
                        </p>
                        <p className={`font-semibold text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                          {language === "en" ? book.publisher : book.tamilPublisher}
                        </p>
                      </div>
                      <div>
                        <p className={`text-xs text-muted-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                          {language === "en" ? "Year" : "ஆண்டு"}
                        </p>
                        <p className="font-semibold text-foreground">{book.year}</p>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
              <CardFooter className="p-6 pt-0 mt-auto">
                <Button
                  size="lg"
                  className="w-full gradient-warm text-primary-foreground hover:opacity-90 shadow-soft transition-smooth"
                  onClick={() => window.open(book.amazonLink, "_blank")}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {language === "en" ? "Buy on Amazon" : "அமேசானில் வாங்கவும்"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Books;

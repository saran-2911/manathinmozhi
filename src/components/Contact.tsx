import { useState } from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  message: z.string().trim().min(1, { message: "Message is required" }).max(1000, { message: "Message must be less than 1000 characters" }),
});

const Contact = () => {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form data
      contactSchema.parse(formData);

      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: language === "en" ? "Message sent!" : "செய்தி அனுப்பப்பட்டது!",
        description: language === "en" 
          ? "Thank you for reaching out. I'll get back to you soon."
          : "தொடர்பு கொண்டதற்கு நன்றி. விரைவில் உங்களைத் தொடர்பு கொள்கிறேன்.",
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: language === "en" ? "Validation Error" : "சரிபார்ப்பு பிழை",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: language === "en" ? "Error" : "பிழை",
          description: language === "en" 
            ? "Something went wrong. Please try again."
            : "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 md:py-32 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className={`text-3xl md:text-5xl font-display font-bold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
            {language === "en" ? "Get In Touch" : "என்னைத் தொடர்பு கொள்ளுங்கள்"}
          </h2>
          <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h3 className={`text-2xl font-display font-semibold text-foreground mb-6 ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en" ? "Contact Information" : "தொடர்பு தகவல்"}
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className={`font-medium text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                      {language === "en" ? "Email" : "மின்னஞ்சல்"}
                    </p>
                    <p className="text-muted-foreground"> manathinmozhi2021@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className={`font-medium text-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                      {language === "en" ? "Location" : "இடம்"}
                    </p>
                    <p className={`text-muted-foreground ${language === "ta" ? "tamil-text" : ""}`}>
                      {language === "en" ? "Kanchipuram, Tamil Nadu" : "காஞ்சிபுரம், தமிழ்நாடு"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className={`text-xl font-display font-semibold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
                {language === "en" ? "Follow Me" : "என்னைப் பின்தொடருங்கள்"}
              </h4>
              <div className="flex gap-4">
                {/* <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Facebook className="w-5 h-5" />
                </a> */}
                <a
                  href="https://www.instagram.com/_manathinmozhi_?igsh=MWpkb2V2OWo4eHgwYQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://t.me/manathinmozhi_bindhu" // Replace with your Telegram link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Send className="w-5 h-5" />
                </a>
                {/* <a
                  href="tel:+91908011103"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Phone className="w-5 h-5" />
                </a> */}
                {/* <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Youtube className="w-5 h-5" />
                </a> */}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className={`block text-sm font-medium text-foreground mb-2 ${language === "ta" ? "tamil-text" : ""}`}>
                  {language === "en" ? "Name" : "பெயர்"}
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={language === "en" ? "Your name" : "உங்கள் பெயர்"}
                  required
                  className="border-border"
                />
              </div>

              <div>
                <label htmlFor="email" className={`block text-sm font-medium text-foreground mb-2 ${language === "ta" ? "tamil-text" : ""}`}>
                  {language === "en" ? "Email" : "மின்னஞ்சல்"}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                  className="border-border"
                />
              </div>

              <div>
                <label htmlFor="message" className={`block text-sm font-medium text-foreground mb-2 ${language === "ta" ? "tamil-text" : ""}`}>
                  {language === "en" ? "Message" : "செய்தி"}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={language === "en" ? "Your message..." : "உங்கள் செய்தி..."}
                  rows={6}
                  required
                  className="border-border resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gradient-warm text-primary-foreground hover:opacity-90 shadow-soft transition-smooth"
                disabled={isSubmitting}
              >
                {isSubmitting 
                  ? (language === "en" ? "Sending..." : "அனுப்புகிறது...")
                  : (language === "en" ? "Send Message" : "செய்தி அனுப்பு")}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

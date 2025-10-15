import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { z } from "zod";

const emailSchema = z.object({
  email: z.string().trim().email({ message: "Invalid email address" }).max(255, { message: "Email must be less than 255 characters" }),
});

const Newsletter = () => {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate email
      emailSchema.parse({ email });

      // Simulate subscription
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: language === "en" ? "Subscribed!" : "குழுசேர்ந்தீர்கள்!",
        description: language === "en" 
          ? "Thank you for subscribing. You'll receive updates on new poems and books."
          : "குழுசேர்ந்ததற்கு நன்றி. புதிய கவிதைகள் மற்றும் புத்தகங்கள் பற்றிய புதுப்பிப்புகளைப் பெறுவீர்கள்.",
      });

      setEmail("");
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Invalid Email",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h2 className={`text-3xl md:text-4xl font-display font-bold text-foreground mb-4 ${language === "ta" ? "tamil-text" : ""}`}>
              {language === "en" ? "Stay Updated" : "புதுப்பிப்புகளைப் பெறுங்கள்"}
            </h2>
            <p className={`text-foreground/80 mb-2 ${language === "ta" ? "tamil-text" : ""}`}>
              {language === "en"
                ? "Subscribe to receive updates on new poems, book releases, and upcoming events."
                : "புதிய கவிதைகள், புத்தக வெளியீடுகள் மற்றும் வரவிருக்கும் நிகழ்வுகள் பற்றிய செய்திகளைப் பெற குழுசேரவும்."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto animate-fade-in-up">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
              className="flex-1 border-border"
            />
            <Button
              type="submit"
              size="lg"
              className="gradient-warm text-primary-foreground hover:opacity-90 shadow-soft transition-smooth"
              disabled={isSubmitting}
            >
              <Send className="w-4 h-4 mr-2" />
              {isSubmitting 
                ? (language === "en" ? "Subscribing..." : "குழுசேர்கிறது...")
                : (language === "en" ? "Subscribe" : "குழுசேரவும்")}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

import { useState } from "react";
import { Globe, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const LanguageSelector = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("hi");
  
  const languages = [
    { code: "hi", name: "हिन्दी", english: "Hindi" },
    { code: "en", name: "English", english: "English" },
    { code: "te", name: "తెలుగు", english: "Telugu" },
    { code: "ta", name: "தமிழ்", english: "Tamil" },
    { code: "bn", name: "বাংলা", english: "Bengali" },
    { code: "mr", name: "मराठी", english: "Marathi" },
    { code: "gu", name: "ગુજરાતી", english: "Gujarati" },
    { code: "kn", name: "ಕನ್ನಡ", english: "Kannada" },
    { code: "ml", name: "മലയാളം", english: "Malayalam" },
    { code: "pa", name: "ਪੰਜਾਬੀ", english: "Punjabi" },
    { code: "or", name: "ଓଡ଼ିଆ", english: "Odia" },
    { code: "as", name: "অসমীয়া", english: "Assamese" },
  ];

  const selectedLang = languages.find(lang => lang.code === selectedLanguage);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="language-badge">
          <Globe className="w-4 h-4 mr-2" />
          {selectedLang?.name}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4 bg-popover border-border-secondary">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-foreground mb-1">Select Language</h3>
            <p className="text-sm text-muted-foreground">
              Choose your preferred language for content discovery
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto custom-scrollbar">
            {languages.map((language) => (
              <Card
                key={language.code}
                className={`p-3 cursor-pointer transition-all duration-200 hover:scale-105 ${
                  selectedLanguage === language.code 
                    ? "border-primary bg-primary/10 glow-primary" 
                    : "border-border-secondary hover:border-primary/50"
                }`}
                onClick={() => setSelectedLanguage(language.code)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{language.name}</p>
                    <p className="text-xs text-muted-foreground">{language.english}</p>
                  </div>
                  {selectedLanguage === language.code && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          <div className="pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Content will be personalized based on your language preferences. 
              You can change this anytime in settings.
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LanguageSelector;
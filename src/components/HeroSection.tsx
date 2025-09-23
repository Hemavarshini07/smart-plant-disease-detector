import { Button } from "@/components/ui/button";
import { Camera, Shield, Smartphone } from "lucide-react";
import heroImage from "@/assets/hero-agriculture.jpg";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 to-primary/60" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Plant Disease
            <span className="block text-accent"> Detector</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Instantly detect plant diseases from leaf images and get expert remedies. 
            Powered by AI for farmers everywhere.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            variant="hero" 
            size="lg" 
            onClick={onGetStarted}
            className="text-lg px-8 py-4"
          >
            <Camera className="mr-2 h-5 w-5" />
            Start Detection
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10"
          >
            Learn More
          </Button>
        </div>
        
        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
            <Camera className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Instant Detection</h3>
            <p className="text-sm opacity-80">Upload leaf images for immediate disease analysis</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
            <Shield className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Expert Remedies</h3>
            <p className="text-sm opacity-80">Get professional treatment recommendations</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
            <Smartphone className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Mobile Ready</h3>
            <p className="text-sm opacity-80">Works offline in remote farming areas</p>
          </div>
        </div>
      </div>
    </section>
  );
};
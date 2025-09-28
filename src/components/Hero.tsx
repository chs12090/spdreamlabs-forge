import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-brand-secondary pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-brand-dark mb-6 animate-fade-in-up">
            <span className="text-brand-primary">Innovating Ideas,</span>
            <br />
            <span className="text-brand-dark">Engineering Futures.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-brand-neutral mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            We transform visionary concepts into cutting-edge digital solutions that drive business growth and technological advancement.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg"
              className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-4 text-lg group"
            >
              See Our Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="bg-brand-accent hover:bg-brand-accent/90 text-white border-brand-accent hover:border-brand-accent/90 px-8 py-4 text-lg group"
            >
              <PlayCircle className="mr-2 w-5 h-5" />
              Get in Touch
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <p className="text-brand-neutral text-sm mb-4">Trusted by innovative companies worldwide</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-brand-neutral font-semibold">TechCorp</div>
              <div className="text-brand-neutral font-semibold">InnovateLab</div>
              <div className="text-brand-neutral font-semibold">FutureSync</div>
              <div className="text-brand-neutral font-semibold">DataFlow</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
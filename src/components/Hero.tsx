import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-cosmic-black starfield relative overflow-hidden pt-20">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 bg-gradient-cosmic opacity-60"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="neon-text-blue animate-pulse-neon">Innovating Ideas,</span>
            <br />
            <span className="neon-text-purple">Engineering Futures.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-cosmic-gray mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            We transform visionary concepts into cutting-edge digital solutions that transcend the boundaries of space and time.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg"
              variant="neon"
              className="px-8 py-4 text-lg group"
            >
              See Our Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              size="lg" 
              variant="glow"
              className="px-8 py-4 text-lg group"
            >
              <PlayCircle className="mr-2 w-5 h-5" />
              Get in Touch
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <p className="text-cosmic-gray text-sm mb-4">Trusted by innovative companies across the galaxy</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-cosmic-gray font-semibold hover:text-neon-blue transition-colors">TechCorp</div>
              <div className="text-cosmic-gray font-semibold hover:text-neon-blue transition-colors">InnovateLab</div>
              <div className="text-cosmic-gray font-semibold hover:text-neon-blue transition-colors">FutureSync</div>
              <div className="text-cosmic-gray font-semibold hover:text-neon-blue transition-colors">DataFlow</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
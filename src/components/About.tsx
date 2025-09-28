import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, ExternalLink } from "lucide-react";
import founder1 from "@/assets/founder-1.jpg";
import founder2 from "@/assets/founder-2.jpg";

const About = () => {
  const founders = [
    {
      name: "Alex Chen",
      role: "Co-Founder & CEO",
      bio: "Former lead engineer at Google with 12+ years in AI and machine learning. Passionate about building technology that solves real-world problems.",
      image: founder1,
      linkedin: "#"
    },
    {
      name: "Sarah Rodriguez",
      role: "Co-Founder & CTO",
      bio: "Ex-Amazon principal architect specializing in cloud infrastructure and scalable systems. Expert in transforming complex technical challenges into elegant solutions.",
      image: founder2,
      linkedin: "#"
    }
  ];

  return (
    <section id="about" className="py-20 bg-cosmic-deep relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 bg-gradient-cosmic opacity-40"></div>
      <div className="absolute top-0 left-0 w-full h-full starfield opacity-15"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="neon-text-purple">Us</span>
          </h2>
          <p className="text-xl text-cosmic-gray max-w-3xl mx-auto">
            We're a team of cosmic pioneers dedicated to building the future through interstellar technology.
          </p>
        </div>

        {/* Company Intro */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="bg-cosmic-dark/60 rounded-3xl p-8 md:p-12 border border-neon-blue/20 neon-glow-blue backdrop-blur-sm">
            <h3 className="text-2xl md:text-3xl font-bold text-cosmic-white mb-6">
              Our Cosmic Mission
            </h3>
            <p className="text-lg text-cosmic-gray leading-relaxed mb-8">
              At spdreamlabs, we believe technology should transcend the boundaries of space and time to empower civilizations 
              across the galaxy. Founded in the depths of space in 2023, we've been navigating the cosmic frontiers of digital innovation, 
              helping star systems across the universe transform their operations with quantum AI, nebula cloud solutions, and interstellar development practices.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold neon-text-blue mb-2 animate-pulse-neon">∞</div>
                <div className="text-cosmic-gray">Infinite Possibilities</div>
              </div>
              <div>
                <div className="text-3xl font-bold neon-text-purple mb-2">25+</div>
                <div className="text-cosmic-gray">Star Systems</div>
              </div>
              <div>
                <div className="text-3xl font-bold neon-text-blue mb-2">100%</div>
                <div className="text-cosmic-gray">Cosmic Success</div>
              </div>
            </div>
          </div>
        </div>

        {/* Founders */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-cosmic-white text-center mb-12">
            Meet Our <span className="neon-text-purple">Founders</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 border-cosmic-deep hover:border-neon-purple/50 bg-cosmic-dark/80 backdrop-blur-sm neon-glow-purple">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-6">
                    <img 
                      src={founder.image} 
                      alt={founder.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-neon-blue/30 group-hover:border-neon-purple transition-colors neon-glow-blue"
                    />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-cosmic-white mb-2">
                    {founder.name}
                  </h4>
                  
                  <div className="text-neon-purple font-semibold mb-4">
                    {founder.role}
                  </div>
                  
                  <p className="text-cosmic-gray leading-relaxed mb-6">
                    {founder.bio}
                  </p>
                  
                  <Button 
                    variant="glow" 
                    size="sm"
                  >
                    <Linkedin className="mr-2 w-4 h-4" />
                    Connect on LinkedIn
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="neon"
            className="px-8 py-4 group"
          >
            Meet the Founders
            <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;
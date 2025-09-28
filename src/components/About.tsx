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
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            About <span className="text-brand-primary">Us</span>
          </h2>
          <p className="text-xl text-brand-neutral max-w-3xl mx-auto">
            We're a team of passionate innovators dedicated to building the future through technology.
          </p>
        </div>

        {/* Company Intro */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="bg-brand-secondary rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-brand-dark mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-brand-neutral leading-relaxed mb-8">
              At spdreamlabs, we believe technology should empower businesses to achieve their boldest ambitions. 
              Founded in 2023, we've been at the forefront of digital innovation, helping companies across industries 
              transform their operations with cutting-edge AI, cloud solutions, and modern development practices.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-brand-primary mb-2">50+</div>
                <div className="text-brand-neutral">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-brand-primary mb-2">25+</div>
                <div className="text-brand-neutral">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-brand-primary mb-2">99%</div>
                <div className="text-brand-neutral">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Founders */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-brand-dark text-center mb-12">
            Meet Our <span className="text-brand-primary">Founders</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-brand-primary/20">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-6">
                    <img 
                      src={founder.image} 
                      alt={founder.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-brand-primary/20 group-hover:border-brand-primary transition-colors"
                    />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-brand-dark mb-2">
                    {founder.name}
                  </h4>
                  
                  <div className="text-brand-primary font-semibold mb-4">
                    {founder.role}
                  </div>
                  
                  <p className="text-brand-neutral leading-relaxed mb-6">
                    {founder.bio}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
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
            className="bg-brand-accent hover:bg-brand-accent/90 text-white px-8 py-4 group"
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
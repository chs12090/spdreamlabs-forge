import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Code, Cloud, Database } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: "AI Solutions",
      description: "Custom artificial intelligence and machine learning solutions that automate processes, enhance decision-making, and unlock new business opportunities.",
      features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"]
    },
    {
      icon: Code,
      title: "Web & Mobile Development",
      description: "Full-stack development services creating responsive web applications and native mobile apps with modern technologies and best practices.",
      features: ["React & Next.js", "React Native", "Progressive Web Apps", "API Development"]
    },
    {
      icon: Cloud,
      title: "Cloud & Data Engineering",
      description: "Scalable cloud infrastructure and data pipeline solutions that ensure your applications perform optimally at any scale.",
      features: ["AWS/Azure/GCP", "DevOps & CI/CD", "Data Pipelines", "Microservices"]
    },
    {
      icon: Database,
      title: "Digital Transformation",
      description: "End-to-end digital transformation consulting to modernize your business processes and technology stack for the digital age.",
      features: ["Legacy Modernization", "Process Automation", "System Integration", "Digital Strategy"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-cosmic-black relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 bg-gradient-space opacity-20"></div>
      <div className="absolute top-0 left-0 w-full h-full starfield opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="neon-text-blue animate-pulse-neon">Services</span>
          </h2>
          <p className="text-xl text-cosmic-gray max-w-3xl mx-auto">
            We forge comprehensive technology solutions across the cosmos to help your business thrive in the infinite digital universe.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-2 border-cosmic-deep hover:border-neon-purple/50 hover:-translate-y-2 bg-cosmic-dark/80 backdrop-blur-sm neon-glow-purple hover:neon-glow-blue"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 w-16 h-16 bg-neon-blue/20 rounded-full flex items-center justify-center group-hover:bg-neon-purple/30 transition-colors animate-glow">
                  <service.icon className="w-8 h-8 text-neon-blue group-hover:text-neon-purple transition-colors" />
                </div>
                <CardTitle className="text-2xl font-bold text-cosmic-white group-hover:text-neon-blue transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-cosmic-gray mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-cosmic-gray">
                      <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full mr-3 animate-pulse"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="cosmic"
            className="px-8 py-4"
          >
            Discover More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
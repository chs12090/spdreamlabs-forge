import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Code, Cloud, Database, Loader2, Plus } from "lucide-react";
import { useFirestore } from "@/hooks/useFirestore";
import { Service } from "@/types";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const iconMap = {
  brain: Brain,
  code: Code,
  cloud: Cloud,
  database: Database
};

const Services = () => {
  const { data: services, loading, error, addItem } = useFirestore<Service>('services');
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  // Default services to show if Firebase is empty
  const defaultServices = [
    {
      icon: 'brain' as keyof typeof iconMap,
      title: "AI Solutions",
      description: "Custom artificial intelligence and machine learning solutions that automate processes, enhance decision-making, and unlock new business opportunities.",
      features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"]
    },
    {
      icon: 'code' as keyof typeof iconMap,
      title: "Web & Mobile Development",
      description: "Full-stack development services creating responsive web applications and native mobile apps with modern technologies and best practices.",
      features: ["React & Next.js", "React Native", "Progressive Web Apps", "API Development"]
    },
    {
      icon: 'cloud' as keyof typeof iconMap,
      title: "Cloud & Data Engineering",
      description: "Scalable cloud infrastructure and data pipeline solutions that ensure your applications perform optimally at any scale.",
      features: ["AWS/Azure/GCP", "DevOps & CI/CD", "Data Pipelines", "Microservices"]
    },
    {
      icon: 'database' as keyof typeof iconMap,
      title: "Digital Transformation",
      description: "End-to-end digital transformation consulting to modernize your business processes and technology stack for the digital age.",
      features: ["Legacy Modernization", "Process Automation", "System Integration", "Digital Strategy"]
    }
  ];

  const addDefaultService = async (service: typeof defaultServices[0]) => {
    setIsAdding(true);
    try {
      await addItem({
        title: service.title,
        description: service.description,
        features: service.features,
        icon: service.icon,
        isActive: true,
        createdAt: new Date()
      });
      toast({
        title: "Service added successfully!",
        description: `${service.title} has been added to your services.`
      });
    } catch (err) {
      toast({
        title: "Error adding service",
        description: "Failed to add service. Please try again.",
        variant: "destructive"
      });
    }
    setIsAdding(false);
  };

  const displayServices = services.length > 0 ? services : defaultServices;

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
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-neon-blue" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-cosmic-gray">Error loading services: {error}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
            {displayServices.map((service, index) => {
              const IconComponent = services.length > 0 ? iconMap[service.icon as keyof typeof iconMap] || Brain : service.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-xl transition-all duration-300 border-2 border-cosmic-deep hover:border-neon-purple/50 hover:-translate-y-2 bg-cosmic-dark/80 backdrop-blur-sm neon-glow-purple hover:neon-glow-blue"
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 w-16 h-16 bg-neon-blue/20 rounded-full flex items-center justify-center group-hover:bg-neon-purple/30 transition-colors animate-glow">
                      <IconComponent className="w-8 h-8 text-neon-blue group-hover:text-neon-purple transition-colors" />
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
                    {services.length === 0 && (
                      <div className="mt-4">
                        <Button
                          variant="glow"
                          size="sm"
                          onClick={() => addDefaultService(service)}
                          disabled={isAdding}
                          className="w-full"
                        >
                          {isAdding ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          ) : (
                            <Plus className="w-4 h-4 mr-2" />
                          )}
                          Add to Firebase
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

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
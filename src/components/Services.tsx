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
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            Our <span className="text-brand-primary">Services</span>
          </h2>
          <p className="text-xl text-brand-neutral max-w-3xl mx-auto">
            We offer comprehensive technology solutions to help your business thrive in the digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-brand-primary/20 hover:-translate-y-2"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-brand-primary" />
                </div>
                <CardTitle className="text-2xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-brand-neutral mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-brand-neutral">
                      <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-3"></div>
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
            variant="outline"
            className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-4"
          >
            Discover More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Play } from "lucide-react";
import aiSolutionsHero from "@/assets/ai-solutions-hero.jpg";
import cloudPlatform from "@/assets/cloud-platform.jpg";
import webMobileDev from "@/assets/web-mobile-dev.jpg";

const Products = () => {
  const products = [
    {
      title: "AI Analytics Platform",
      description: "Comprehensive AI-powered analytics platform that transforms raw data into actionable business insights with real-time monitoring and predictive capabilities.",
      image: aiSolutionsHero,
      features: [
        "Real-time data processing",
        "Predictive analytics",
        "Custom dashboards",
        "API integrations"
      ],
      demoLink: "#",
      buyLink: "#"
    },
    {
      title: "Cloud Infrastructure Suite",
      description: "Enterprise-grade cloud management platform that simplifies deployment, scaling, and monitoring of applications across multiple cloud providers.",
      image: cloudPlatform,
      features: [
        "Multi-cloud support",
        "Auto-scaling",
        "Security monitoring",
        "Cost optimization"
      ],
      demoLink: "#",
      buyLink: "#"
    },
    {
      title: "Responsive Web Framework",
      description: "Modern development framework for building fast, responsive web applications with built-in SEO optimization and performance monitoring.",
      image: webMobileDev,
      features: [
        "Component library",
        "SEO optimization",
        "Performance analytics",
        "Mobile-first design"
      ],
      demoLink: "#",
      buyLink: "#"
    }
  ];

  return (
    <section id="products" className="py-20 bg-brand-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            Our <span className="text-brand-primary">Products</span>
          </h2>
          <p className="text-xl text-brand-neutral max-w-3xl mx-auto">
            Cutting-edge solutions designed to accelerate your digital transformation and drive business growth.
          </p>
        </div>

        {/* Products Grid */}
        <div className="space-y-16">
          {products.map((product, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
            >
              {/* Product Image */}
              <div className="flex-1">
                <div className="rounded-2xl overflow-hidden shadow-2xl group">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Product Content */}
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-brand-dark mb-4">
                    {product.title}
                  </h3>
                  <p className="text-lg text-brand-neutral leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-brand-accent rounded-full mr-3"></div>
                      <span className="text-brand-neutral">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    className="bg-brand-primary hover:bg-brand-primary/90 text-white group"
                    size="lg"
                  >
                    <Play className="mr-2 w-4 h-4" />
                    Try Demo
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white group"
                    size="lg"
                  >
                    <ExternalLink className="mr-2 w-4 h-4" />
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
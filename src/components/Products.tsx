import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Play } from "lucide-react";
import cosmicAiHero from "@/assets/cosmic-ai-hero.jpg";
import cosmicCloud from "@/assets/cosmic-cloud.jpg";
import cosmicWebDev from "@/assets/cosmic-web-dev.jpg";

const Products = () => {
  const products = [
    {
      title: "Quantum AI Analytics Platform",
      description: "Harness the power of quantum computing and AI to analyze vast datasets across multiple dimensions, revealing insights hidden in the cosmic data streams.",
      image: cosmicAiHero,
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
      title: "Interstellar Cloud Command",
      description: "Command your digital infrastructure across galaxies with our advanced cloud orchestration platform that scales beyond planetary boundaries.",
      image: cosmicCloud,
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
      title: "Cosmic Web Framework",
      description: "Build web applications that transcend dimensions with our quantum-enhanced development framework, featuring holographic UI components and neural interfaces.",
      image: cosmicWebDev,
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
    <section id="products" className="py-20 bg-cosmic-dark relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 bg-gradient-space opacity-30"></div>
      <div className="absolute top-0 left-0 w-full h-full starfield opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="neon-text-purple">Products</span>
          </h2>
          <p className="text-xl text-cosmic-gray max-w-3xl mx-auto">
            Revolutionary solutions engineered in the depths of space to accelerate your journey through the digital cosmos.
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
                <div className="rounded-2xl overflow-hidden neon-glow-purple group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 z-10"></div>
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500 relative z-0"
                  />
                </div>
              </div>

              {/* Product Content */}
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-cosmic-white mb-4 group-hover:text-neon-blue transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-lg text-cosmic-gray leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-neon-cyan rounded-full mr-3 animate-pulse"></div>
                      <span className="text-cosmic-gray">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="neon"
                    size="lg"
                  >
                    <Play className="mr-2 w-4 h-4" />
                    Try Demo
                  </Button>
                  <Button 
                    variant="glow"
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
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      content: "spdreamlabs transformed our data infrastructure completely. Their AI solutions increased our operational efficiency by 40% in just 6 months.",
      author: "Michael Thompson",
      position: "CTO, TechFlow Inc.",
      company: "TechFlow",
      rating: 5
    },
    {
      content: "The team's expertise in cloud architecture is unmatched. They migrated our entire platform to AWS with zero downtime and significant cost savings.",
      author: "Lisa Wang",
      position: "VP of Engineering, DataSync",
      company: "DataSync",
      rating: 5
    },
    {
      content: "Working with spdreamlabs was a game-changer. Their custom web application helped us scale from 10K to 1M users seamlessly.",
      author: "James Rodriguez",
      position: "Founder, StartupLab",
      company: "StartupLab",
      rating: 5
    }
  ];

  const clients = [
    "TechFlow",
    "DataSync", 
    "StartupLab",
    "InnovateCorp",
    "CloudFirst",
    "FutureStack"
  ];

  return (
    <section className="py-20 bg-brand-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            What Our <span className="text-brand-primary">Clients Say</span>
          </h2>
          <p className="text-xl text-brand-neutral max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-brand-primary/20 hover:-translate-y-2">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="w-8 h-8 text-brand-primary/20 group-hover:text-brand-primary/40 transition-colors" />
                </div>
                
                {/* Rating Stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-brand-neutral leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Author Info */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="font-semibold text-brand-dark">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-brand-neutral">
                    {testimonial.position}
                  </div>
                  <div className="text-sm text-brand-primary font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Logos */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-brand-dark mb-8">
            Trusted by Industry Leaders
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {clients.map((client, index) => (
              <div 
                key={index}
                className="px-6 py-3 text-lg font-semibold text-brand-neutral hover:text-brand-primary transition-colors cursor-pointer"
              >
                {client}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="outline"
            className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-4"
          >
            Read More Stories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
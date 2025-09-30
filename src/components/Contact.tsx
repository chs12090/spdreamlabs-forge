import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Twitter, Github, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you within 24 hours."
    });

    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-cosmic-deep relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 bg-gradient-cosmic opacity-40"></div>
      <div className="absolute top-0 left-0 w-full h-full starfield opacity-15"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="neon-text-purple">Touch</span>
          </h2>
          <p className="text-xl text-cosmic-gray max-w-3xl mx-auto">
            Ready to launch your cosmic project? Let's traverse the digital universe together and bring your galactic vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border-2 border-cosmic-deep hover:border-neon-purple/50 transition-colors bg-cosmic-dark/80 backdrop-blur-sm neon-glow-purple">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-cosmic-white">
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-cosmic-white mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your cosmic identity"
                    className="bg-cosmic-black/50 border-neon-blue/30 text-cosmic-white placeholder:text-cosmic-gray focus:border-neon-purple"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-cosmic-white mb-2">
                    Transmission Frequency
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.signal@galaxy.space"
                    className="bg-cosmic-black/50 border-neon-blue/30 text-cosmic-white placeholder:text-cosmic-gray focus:border-neon-purple"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-cosmic-white mb-2">
                    Cosmic Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your interstellar project across the digital cosmos..."
                    rows={6}
                    className="bg-cosmic-black/50 border-neon-blue/30 text-cosmic-white placeholder:text-cosmic-gray focus:border-neon-purple"
                  />
                </div>

                <Button 
                  type="submit"
                  variant="neon"
                  size="lg"
                  className="w-full py-3"
                >
                  Transmit Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <Card className="border-2 border-cosmic-deep hover:border-neon-blue/50 transition-colors bg-cosmic-dark/80 backdrop-blur-sm neon-glow-blue">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-cosmic-white">
                  Cosmic Coordinates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-blue/20 rounded-full flex items-center justify-center animate-glow">
                    <Mail className="w-6 h-6 text-neon-blue" />
                  </div>
                  <div>
                    <div className="font-semibold text-cosmic-white">Quantum Signal</div>
                    <div className="text-cosmic-gray">hello@spdreamlabs.space</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-purple/20 rounded-full flex items-center justify-center animate-glow">
                    <Phone className="w-6 h-6 text-neon-purple" />
                  </div>
                  <div>
                    <div className="font-semibold text-cosmic-white">Intergalactic Comm</div>
                    <div className="text-cosmic-gray">+1 (555) COSMIC</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-cyan/20 rounded-full flex items-center justify-center animate-glow">
                    <Calendar className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <div>
                    <div className="font-semibold text-cosmic-white">Stellar Consultation</div>
                    <div className="text-cosmic-gray">Book a cosmic journey</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="border-2 border-cosmic-deep hover:border-neon-purple/50 transition-colors bg-cosmic-dark/80 backdrop-blur-sm neon-glow-purple">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-cosmic-white">
                  Connect Across the Galaxy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  <Button
                    variant="glow"
                    size="icon"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="glow"
                    size="icon"
                  >
                    <Twitter className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="glow"
                    size="icon"
                  >
                    <Github className="w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* CTA Button */}
            <div className="text-center">
              <Button 
                size="lg"
                variant="cosmic"
                className="px-8 py-4 w-full group"
              >
                <Calendar className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                Launch Mission Planning
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
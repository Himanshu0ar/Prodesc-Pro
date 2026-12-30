import { Card, CardContent } from "@/components/ui/card";
import { Star, Users, Zap, Shield, Award, TrendingUp } from "lucide-react";

const TrustSignals = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "E-commerce Manager",
      company: "TechHub Store",
      content: "This AI tool increased our product page conversions by 40%. The SEO-optimized titles and descriptions are spot-on every time.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "Digital Marketing Director",
      company: "Fashion Forward",
      content: "We've cut our content creation time from hours to minutes. The quality is consistently professional and engaging.",
      rating: 5
    },
    {
      name: "Jennifer Lee",
      role: "Product Manager",
      company: "Sports Gear Co",
      content: "The generated content perfectly captures our brand voice. It's like having a professional copywriter on demand.",
      rating: 5
    }
  ];

  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Happy Users",
      description: "Businesses trust our AI"
    },
    {
      icon: TrendingUp,
      value: "150%",
      label: "Avg. CTR Increase",
      description: "Better click-through rates"
    },
    {
      icon: Zap,
      value: "90%",
      label: "Time Saved",
      description: "Faster content creation"
    },
    {
      icon: Award,
      value: "4.9/5",
      label: "User Rating",
      description: "Consistently excellent"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Your data is protected with bank-level encryption"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate professional content in under 10 seconds"
    },
    {
      icon: Award,
      title: "SEO Optimized",
      description: "Built-in best practices for search engine ranking"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center shadow-soft bg-gradient-card border-0 hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Trusted by Thousands of Businesses
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what our users are saying about their experience with our AI-powered SEO content generator.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-soft bg-gradient-card border-0 hover:shadow-medium transition-all duration-300 hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-accent-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Company Logos Placeholder */}
        <div className="mt-20 text-center">
          <p className="text-sm text-muted-foreground mb-8">Trusted by leading e-commerce brands worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {/* Placeholder for company logos */}
            <div className="w-24 h-12 bg-muted rounded flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">BRAND</span>
            </div>
            <div className="w-24 h-12 bg-muted rounded flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">SHOP</span>
            </div>
            <div className="w-24 h-12 bg-muted rounded flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">STORE</span>
            </div>
            <div className="w-24 h-12 bg-muted rounded flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">MARKET</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
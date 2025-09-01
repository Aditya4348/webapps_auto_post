import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Avatar, AvatarFallback } from "@/Components/ui/avatar";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      content: "Optibis AutoPost transformed our social media strategy. We've seen a 300% increase in engagement and saved 20 hours per week on content management.",
      rating: 5,
      initials: "SJ",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Michael Chen",
      role: "Social Media Manager",
      company: "Growth Agency",
      content: "The AI-powered scheduling is incredible. It knows exactly when our audience is most active. Our reach has doubled in just 3 months.",
      rating: 5,
      initials: "MC", 
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Emily Rodriguez",
      role: "Content Creator",
      company: "Lifestyle Brand",
      content: "As a solo entrepreneur, AutoPost lets me maintain a consistent presence across all platforms. The analytics help me understand what content works best.",
      rating: 5,
      initials: "ER",
      color: "from-green-500 to-teal-500"
    },
    {
      name: "David Kim", 
      role: "CMO",
      company: "E-commerce Store",
      content: "The ROI from AutoPost is amazing. We've reduced our social media management costs by 60% while increasing our conversion rate by 45%.",
      rating: 5,
      initials: "DK",
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Lisa Thompson",
      role: "Digital Marketing Specialist", 
      company: "Startup Inc",
      content: "The content optimization suggestions are spot-on. Our posts now consistently get 5x more engagement than before using AutoPost.",
      rating: 5,
      initials: "LT",
      color: "from-indigo-500 to-purple-500"
    },
    {
      name: "Robert Wilson",
      role: "Brand Manager",
      company: "Fashion House", 
      content: "AutoPost's multi-platform management is seamless. We can now coordinate campaigns across all our social channels effortlessly.",
      rating: 5,
      initials: "RW",
      color: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-primary">
            <Star className="h-4 w-4 mr-2" />
            Customer Success Stories
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Loved by Thousands of
            <span className="block text-primary">Marketing Professionals</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join over 10,000 businesses that have transformed their social media presence with AutoPost.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { value: "10,000+", label: "Happy Customers" },
            { value: "1M+", label: "Posts Automated" }, 
            { value: "98%", label: "Satisfaction Rate" },
            { value: "300%", label: "Average Growth" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-smooth border-0 bg-card/50 backdrop-blur-sm hover:scale-105">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="h-8 w-8 text-primary/40" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Content */}
                <p className="text-foreground leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className={`bg-gradient-to-r ${testimonial.color} text-white font-semibold`}>
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-foreground">4.9/5</span>
            <span>rating from 2,500+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
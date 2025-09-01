import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Check, Star, Zap } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "$19",
      period: "/month",
      description: "Perfect for small businesses and individuals",
      badge: null,
      features: [
        "5 Social Media Accounts",
        "100 Posts per month",
        "Basic Analytics",
        "Email Support",
        "Content Calendar",
        "Auto-scheduling"
      ],
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Professional",
      price: "$49",
      period: "/month", 
      description: "Ideal for growing businesses and agencies",
      badge: "Most Popular",
      features: [
        "20 Social Media Accounts",
        "1,000 Posts per month",
        "Advanced Analytics",
        "Priority Support",
        "Content Calendar",
        "Auto-scheduling",
        "AI Content Suggestions",
        "Team Collaboration",
        "Custom Branding"
      ],
      buttonVariant: "hero" as const,
      popular: true
    },
    {
      name: "Enterprise",
      price: "$149",
      period: "/month",
      description: "For large organizations with advanced needs",
      badge: "Advanced",
      features: [
        "Unlimited Accounts",
        "Unlimited Posts",
        "Enterprise Analytics",
        "24/7 Phone Support", 
        "Content Calendar",
        "Auto-scheduling",
        "AI Content Suggestions",
        "Team Collaboration",
        "Custom Branding",
        "API Access",
        "White-label Solution",
        "Dedicated Account Manager"
      ],
      buttonVariant: "premium" as const,
      popular: false
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary-glow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-primary">
            <Star className="h-4 w-4 mr-2" />
            Simple Pricing
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Choose Your
            <span className="block text-primary">Growth Plan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start free, scale as you grow. All plans include our core automation features with no setup fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative group transition-smooth hover:shadow-elegant ${
                plan.popular 
                  ? 'border-primary scale-105 shadow-glow bg-card' 
                  : 'border-border bg-card/50 backdrop-blur-sm hover:scale-102'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <Button 
 
                  className="w-full mb-8 group-hover:scale-105 transition-smooth"
                  size="lg"
                >
                  {plan.popular && <Zap className="mr-2 h-5 w-5" />}
                  Get Started
                </Button>
                
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="flex-shrink-0">
                        <Check className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Cancel anytime
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              30-day money back guarantee
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              24/7 customer support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
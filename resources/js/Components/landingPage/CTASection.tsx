import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-primary-glow/30" />
      <div className="absolute top-20 left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
            <Sparkles className="h-4 w-4 mr-2" />
            Limited Time Offer
          </Badge>
          
          {/* Headline */}
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Automate Your
            <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
              Social Media Success?
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already using AutoPost to grow their social media presence. 
            Start your free trial today and see results in the first week.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="group text-lg px-8 py-4">
              <Zap className="mr-2 h-5 w-5" />
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" className="text-lg px-8 py-4">
              Schedule Demo
            </Button>
          </div>
          
          {/* Features List */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-white/80">
            {[
              { icon: "🚀", text: "Setup in 5 minutes" },
              { icon: "💳", text: "No credit card required" },
              { icon: "🔄", text: "Cancel anytime" },
              { icon: "🎯", text: "14-day free trial" }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-center gap-3 text-center">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </div>
          
          {/* Guarantee */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/60 text-sm">
              💯 30-day money-back guarantee • 🔒 Your data is 100% secure • 🏆 Award-winning support team
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
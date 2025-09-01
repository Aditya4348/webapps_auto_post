import { Button } from "@/Components/ui/button";
import { ArrowRight, Play } from "lucide-react";
// import heroImage from "@/assets/hero-automation.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary-glow/20" />
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary-glow/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <span className=" text-sm font-medium">🚀 Revolutionary AutoPost Technology</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold  mb-6 leading-tight">
              Automate Your
              <span className="block  animate-gradient-shift">
                Social Success
              </span>
            </h1>
            
            <p className="text-xl /80 mb-8 max-w-lg">
              Transform your content strategy with intelligent automation. Schedule, optimize, and analyze your social media presence across all platforms with Optibis AutoPost.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="group">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" className="group">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 /60">
              <div className="text-center">
                <div className="text-2xl font-bold ">10K+</div>
                <div className="text-sm">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold ">1M+</div>
                <div className="text-sm">Posts Automated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold ">98%</div>
                <div className="text-sm">Satisfaction Rate</div>
              </div>
            </div>
          </div>
          
          {/* Right Content */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-glow">
              {/* <img 
                src={heroImage} 
                alt="AutoPost Dashboard Interface" 
                className="w-full h-auto animate-float"
              /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white/90 backdrop-blur-md rounded-lg p-4 shadow-elegant animate-float">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-foreground">Auto-posting active</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-md rounded-lg p-4 shadow-elegant animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-3">
                <span className="text-lg">📈</span>
                <div>
                  <div className="text-sm font-semibold text-foreground">Engagement</div>
                  <div className="text-xs text-muted-foreground">+247% this week</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
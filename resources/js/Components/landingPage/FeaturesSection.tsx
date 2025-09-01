import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { 
  Calendar, 
  BarChart3, 
  Zap, 
  Globe, 
  Clock, 
  Target,
  Sparkles,
  TrendingUp,
  Shield
} from "lucide-react";
// import analyticsImage from "@/assets/analytics-dashboard.jpg";
// import calendarImage from "@/assets/content-calendar.jpg";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Smart Scheduling",
      description: "AI-powered optimal timing for maximum engagement across all platforms",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Advanced Analytics",
      description: "Deep insights and performance metrics to optimize your content strategy",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Lightning Fast",
      description: "Instant posting and real-time synchronization across all your accounts",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Multi-Platform",
      description: "Connect all your social media accounts in one centralized dashboard",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Content Optimization",
      description: "AI suggestions for hashtags, captions, and posting times",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Enterprise Security",
      description: "Bank-level security with OAuth 2.0 and encrypted data storage",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-secondary opacity-30" />
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary-glow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-primary">
            <Sparkles className="h-4 w-4 mr-2" />
            Powerful Features
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Everything You Need to
            <span className="block text-primary">Dominate Social Media</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From intelligent scheduling to advanced analytics, Optibis AutoPost provides all the tools you need to grow your social media presence effortlessly.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-smooth border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-smooth`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Highlights */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Analytics Feature */}
          <div>
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4 text-primary">
                <TrendingUp className="h-4 w-4 mr-2" />
                Analytics Dashboard
              </Badge>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Data-Driven Insights for Smarter Decisions
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Track your performance across all platforms with comprehensive analytics. 
                Understand what content resonates with your audience and optimize for maximum impact.
              </p>
              <ul className="space-y-3">
                {[
                  "Real-time engagement tracking",
                  "Audience growth analytics", 
                  "Content performance metrics",
                  "Competitor analysis tools"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              {/* <img 
                src={analyticsImage} 
                alt="Analytics Dashboard" 
                className="w-full h-auto hover:scale-105 transition-smooth"
              /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              {/* <img 
                src={calendarImage} 
                alt="Content Calendar" 
                className="w-full h-auto hover:scale-105 transition-smooth"
              /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>
          </div>

          {/* Content Calendar Feature */}
          <div className="order-1 lg:order-2">
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4 text-primary">
                <Clock className="h-4 w-4 mr-2" />
                Smart Scheduling
              </Badge>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Never Miss the Perfect Moment to Post
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our AI analyzes your audience behavior to suggest the optimal posting times. 
                Schedule weeks of content in advance and let automation handle the rest.
              </p>
              <ul className="space-y-3">
                {[
                  "AI-powered optimal timing",
                  "Bulk content scheduling", 
                  "Cross-platform coordination",
                  "Automatic timezone adjustment"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
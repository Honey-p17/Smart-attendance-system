import { Card } from "@/components/ui/card";
import { 
  Clock, 
  Smartphone, 
  BarChart3, 
  Shield, 
  Zap, 
  Users,
  Calendar,
  FileText,
  Globe
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
  
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Get detailed insights with comprehensive reports and analytics dashboard.",
      color: "text-warning"
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Enterprise-grade security with full compliance to data protection regulations.",
      color: "text-primary"
    },
   
    {
      icon: Users,
      title: "Team Management",
      description: "Manage multiple teams, departments, and locations from a single dashboard.",
      color: "text-success"
    },
  
 
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage attendance efficiently. Built for teams of all sizes 
            with enterprise-grade features and security.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:scale-105 group"
            >
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-lg bg-card/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-primary font-medium">And many more features to explore!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
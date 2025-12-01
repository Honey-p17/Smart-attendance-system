import { TrendingUp, Users, Building, Award } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: Users,
      value: "50,000+",
      label: "Happy Users",
      description: "Across 50+ countries"
    },
    {
      icon: Building,
      value: "1,200+",
      label: "Companies",
      description: "Trust our platform"
    },
    {
      icon: TrendingUp,
      value: "99.9%",
      label: "Uptime",
      description: "Reliable service"
    },
    {
      icon: Award,
      value: "4.9/5",
      label: "Rating",
      description: "Customer satisfaction"
    }
  ];

  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-glow/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by Teams Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of organizations that have transformed their attendance management 
            with our innovative platform.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-card rounded-2xl flex items-center justify-center border border-border/50 group-hover:scale-110 transition-transform duration-300 shadow-card">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-lg font-medium text-foreground">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Preview */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="text-xl md:text-2xl text-foreground italic">
                "AttendanceHub has revolutionized how we manage our remote team. 
                The insights and automation have saved us countless hours."
              </div>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                  SM
                </div>
                <div className="text-left">
                  <div className="font-semibold text-foreground">Sarah Martinez</div>
                  <div className="text-sm text-muted-foreground">HR Director, TechCorp</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
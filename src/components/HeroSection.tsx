import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle, Users, Calendar, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-attendance.jpg";
import { useNavigate } from "react-router-dom";
const HeroSection = () => {
  const stats = [
    { icon: Users, value: "10,000+", label: "Active Users" },
    { icon: Calendar, value: "99.9%", label: "Uptime" },
    { icon: BarChart3, value: "50M+", label: "Records Tracked" },
  ];
const navigate = useNavigate()
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
 
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
     
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-card/20 backdrop-blur-sm rounded-full border border-border/50">
              <CheckCircle className="w-4 h-4 text-success mr-2" />
              <span className="text-sm text-muted-foreground">Trusted by 1000+ companies</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Smart <span className="text-transparent bg-gradient-primary bg-clip-text">Attendance</span> 
                <br />Management Made Simple
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Streamline your workforce management with our intelligent attendance tracking system. 
                Real-time monitoring, automated reports, and seamless integration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" onClick={()=>{
                  navigate('/register')
              }} className="group">
                Start  Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="glass" onClick={()=>{
                navigate('/attendance')
              }} size="xl" className="group">
                <Play className="w-5 h-5 mr-2" />
                Mark attendance
              </Button>
            </div>

            
            <div className="flex flex-wrap gap-8 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

    
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
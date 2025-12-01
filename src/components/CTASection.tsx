import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
const CTASection = () => {
  const benefits = [
    "Free 30-day trial",
    "No setup fees",
    "Cancel anytime",
    "24/7 support"
  ];

  const navigate = useNavigate()
  return (
    <section className="py-20 bg-background relative overflow-hidden">

      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      
        <div className="space-y-6 mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-card/20 backdrop-blur-sm rounded-full border border-border/50">
            <Star className="w-4 h-4 text-warning mr-2" />
            <span className="text-sm text-muted-foreground">Rated #1 Attendance Management Software</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Ready to Transform Your 
            <span className="text-transparent bg-gradient-primary bg-clip-text"> Attendance Management</span>?
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of companies that have streamlined their workforce management. 
            Start your free trial today and see the difference in just minutes.
          </p>
        </div>

   
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-muted-foreground">{benefit}</span>
            </div>
          ))}
        </div>


        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button variant="hero" onClick={()=>{
            navigate('/register')
          }} size="xl" className="group">
  Get started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
         
        </div>


      
      </div>
    </section>
  );
};

export default CTASection;
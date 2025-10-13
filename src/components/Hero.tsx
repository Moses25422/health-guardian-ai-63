import { Button } from "@/components/ui/button";
import { Activity, TrendingUp, Shield } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          background: "var(--gradient-hero)",
        }}
      />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary mb-4">
            <Activity className="h-4 w-4" />
            <span>UN SDG 3: Good Health and Well-being</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Disease Outbreak
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Prediction System
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Leveraging machine learning to predict and prevent disease outbreaks, 
            contributing to global health security and the UN Sustainable Development Goals.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              onClick={() => scrollToSection("prediction")}
              className="group"
            >
              Try Prediction
              <TrendingUp className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="hero"
              onClick={() => scrollToSection("about")}
            >
              <Shield className="h-5 w-5" />
              Learn More
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Real-time Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Process health data in real-time to detect outbreak patterns early
              </p>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Predictive Models</h3>
              <p className="text-sm text-muted-foreground">
                Advanced ML algorithms trained on global health datasets
              </p>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 mx-auto">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Ethical AI</h3>
              <p className="text-sm text-muted-foreground">
                Built with fairness, transparency, and bias mitigation in mind
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

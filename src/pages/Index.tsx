import Hero from "@/components/Hero";
import About from "@/components/About";
import PredictionInterface from "@/components/PredictionInterface";
import Ethics from "@/components/Ethics";
import Documentation from "@/components/Documentation";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <PredictionInterface />
      <Ethics />
      <Documentation />
      
      <footer className="py-8 border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Disease Outbreak Prediction System | SDG 3: Good Health and Well-being
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Built with machine learning for global health security
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;

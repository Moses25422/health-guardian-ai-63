import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Brain, LineChart, AlertCircle } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About the Project
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              An AI-driven solution addressing UN SDG 3 using machine learning 
              to predict disease outbreaks and improve global health outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>SDG Problem Addressed</CardTitle>
                <CardDescription>UN Sustainable Development Goal 3</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  SDG 3 aims to ensure healthy lives and promote well-being for all at all ages. 
                  Our system predicts disease outbreaks early, enabling proactive interventions 
                  that save lives and reduce healthcare burden globally.
                </p>
              </CardContent>
            </Card>

            <Card className="border-secondary/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-2">
                  <Brain className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>ML Approach</CardTitle>
                <CardDescription>Supervised Learning & Neural Networks</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We employ supervised learning techniques including decision trees, random forests, 
                  and neural networks trained on historical health data from WHO, CDC, and open-source 
                  datasets to predict outbreak probability and severity.
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-2">
                  <LineChart className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Data Sources</CardTitle>
                <CardDescription>Open-source health datasets</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>World Health Organization (WHO) disease surveillance data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>CDC epidemic datasets and outbreak reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Kaggle health datasets and climate data</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-destructive/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-2">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle>Model Evaluation</CardTitle>
                <CardDescription>Comprehensive metrics & validation</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    <span>Accuracy, Precision, Recall, and F1-score</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    <span>Cross-validation and confusion matrix analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    <span>Real-world testing on historical outbreak data</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

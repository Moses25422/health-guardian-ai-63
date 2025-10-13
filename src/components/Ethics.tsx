import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Scale, Eye, Users } from "lucide-react";

const Ethics = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ethical Considerations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building responsible AI with fairness, transparency, and sustainability at the core
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Data Bias Mitigation</CardTitle>
                <CardDescription>Addressing historical inequalities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Challenge:</strong> Health datasets often underrepresent 
                  developing nations and marginalized communities, leading to biased predictions that may fail 
                  to protect vulnerable populations.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Our Approach:</strong> We actively seek diverse datasets, 
                  implement data augmentation for underrepresented regions, and use fairness-aware algorithms 
                  that weight predictions equally across demographics.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-2">
                  <Scale className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Fairness & Equity</CardTitle>
                <CardDescription>Equal protection for all populations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Impact:</strong> AI predictions influence resource allocation 
                  and policy decisions. Unfair models could deprive certain regions of critical medical resources.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Safeguards:</strong> Regular audits for demographic parity, 
                  equal opportunity metrics, and community feedback loops ensure our system serves all populations 
                  equitably without discrimination.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-2">
                  <Eye className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Transparency & Interpretability</CardTitle>
                <CardDescription>Explainable AI for healthcare</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Requirement:</strong> Healthcare professionals and 
                  policymakers need to understand why the model makes specific predictions to trust and act on them.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Implementation:</strong> We use interpretable models 
                  (decision trees, SHAP values) and provide feature importance rankings, enabling stakeholders 
                  to see which factors drive outbreak predictions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle>Sustainability & Social Impact</CardTitle>
                <CardDescription>Long-term global health benefits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Goal:</strong> Our solution must be sustainable, 
                  scalable, and accessible to resource-limited healthcare systems worldwide.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Strategy:</strong> Open-source code, minimal 
                  computational requirements, offline functionality, and partnerships with WHO and local 
                  health organizations ensure lasting positive impact aligned with SDG 3.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8 border-primary/30 bg-primary/5">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground block mb-2">Our Commitment:</strong>
                We continuously monitor our models for bias, engage with affected communities, 
                maintain transparent documentation, and prioritize human oversight in all critical decisions. 
                This project demonstrates that ethical AI isn't just possible—it's essential for addressing 
                global challenges like disease outbreaks and achieving the UN Sustainable Development Goals.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Ethics;

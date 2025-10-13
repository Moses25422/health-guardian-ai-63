import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, TrendingUp, CheckCircle2, Upload } from "lucide-react";
import { toast } from "sonner";

const PredictionInterface = () => {
  const [predictionResult, setPredictionResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePrediction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate ML prediction
    setTimeout(() => {
      const mockResult = {
        risk_level: Math.random() > 0.5 ? "High" : "Medium",
        probability: (Math.random() * 0.4 + 0.4).toFixed(2),
        affected_population: Math.floor(Math.random() * 50000 + 10000),
        recommendations: [
          "Increase surveillance in identified regions",
          "Deploy medical resources proactively",
          "Implement public health awareness campaigns"
        ]
      };
      
      setPredictionResult(mockResult);
      setIsLoading(false);
      toast.success("Prediction completed successfully");
    }, 2000);
  };

  return (
    <section id="prediction" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Outbreak Prediction Dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              Input health data parameters to predict disease outbreak probability
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Input Parameters</CardTitle>
                <CardDescription>
                  Enter disease and population data for prediction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePrediction} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="disease">Disease Type</Label>
                    <Select>
                      <SelectTrigger id="disease">
                        <SelectValue placeholder="Select disease" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="influenza">Influenza</SelectItem>
                        <SelectItem value="covid">COVID-19</SelectItem>
                        <SelectItem value="malaria">Malaria</SelectItem>
                        <SelectItem value="dengue">Dengue</SelectItem>
                        <SelectItem value="ebola">Ebola</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">Region</Label>
                    <Select>
                      <SelectTrigger id="region">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asia">Asia-Pacific</SelectItem>
                        <SelectItem value="europe">Europe</SelectItem>
                        <SelectItem value="africa">Africa</SelectItem>
                        <SelectItem value="americas">Americas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="population">Population Size</Label>
                    <Input 
                      id="population" 
                      type="number" 
                      placeholder="e.g., 1000000" 
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cases">Current Cases</Label>
                    <Input 
                      id="cases" 
                      type="number" 
                      placeholder="e.g., 150" 
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature">Average Temperature (°C)</Label>
                    <Input 
                      id="temperature" 
                      type="number" 
                      placeholder="e.g., 28" 
                    />
                  </div>

                  <div className="pt-4 space-y-3">
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <TrendingUp className="h-4 w-4" />
                          Generate Prediction
                        </>
                      )}
                    </Button>
                    
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full"
                    >
                      <Upload className="h-4 w-4" />
                      Upload Dataset (CSV)
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {predictionResult ? (
                <>
                  <Card className="border-primary/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-primary" />
                        Prediction Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-muted/50">
                          <p className="text-sm text-muted-foreground mb-1">Risk Level</p>
                          <p className={`text-2xl font-bold ${
                            predictionResult.risk_level === "High" 
                              ? "text-destructive" 
                              : "text-primary"
                          }`}>
                            {predictionResult.risk_level}
                          </p>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50">
                          <p className="text-sm text-muted-foreground mb-1">Probability</p>
                          <p className="text-2xl font-bold text-accent">
                            {(predictionResult.probability * 100).toFixed(0)}%
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">
                          Estimated Affected Population
                        </p>
                        <p className="text-2xl font-bold text-secondary">
                          {predictionResult.affected_population.toLocaleString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-secondary" />
                        Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {predictionResult.recommendations.map((rec: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-3 text-sm">
                            <span className="h-6 w-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 text-secondary font-semibold">
                              {idx + 1}
                            </span>
                            <span className="text-muted-foreground pt-0.5">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="h-full flex items-center justify-center min-h-[400px]">
                  <CardContent className="text-center">
                    <TrendingUp className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Enter parameters and generate a prediction to see results
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PredictionInterface;

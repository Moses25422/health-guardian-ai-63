import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileCode, FileText, Presentation, Database, Code2, BarChart3 } from "lucide-react";

const Documentation = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Project Documentation
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive technical overview and methodology
            </p>
          </div>

          <Tabs defaultValue="methodology" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
              <TabsTrigger value="methodology">Methodology</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="data">Data</TabsTrigger>
            </TabsList>

            <TabsContent value="methodology" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Technical Approach
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-primary">1. Data Preprocessing</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                      <li>• Data cleaning: Remove duplicates, handle missing values with KNN imputation</li>
                      <li>• Feature engineering: Create temporal features, geographic indicators, weather correlations</li>
                      <li>• Normalization: StandardScaler for numerical features, OneHotEncoder for categorical</li>
                      <li>• Train-test split: 80-20 split with stratification by disease type and region</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-secondary">2. Model Architecture</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-muted/50">
                        <h5 className="font-medium mb-2">Random Forest Classifier</h5>
                        <p className="text-sm text-muted-foreground">
                          100 estimators, max depth 15, handles non-linear relationships and feature interactions effectively
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50">
                        <h5 className="font-medium mb-2">Neural Network (MLP)</h5>
                        <p className="text-sm text-muted-foreground">
                          3 hidden layers (128, 64, 32 neurons), ReLU activation, dropout 0.3 for regularization
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-accent">3. Training Process</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                      <li>• 5-fold cross-validation for robust performance estimation</li>
                      <li>• Hyperparameter tuning using GridSearchCV</li>
                      <li>• Early stopping to prevent overfitting</li>
                      <li>• Ensemble learning: Combine RF and NN predictions with weighted voting</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-destructive">4. Evaluation Metrics</h4>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-xs text-muted-foreground mb-1">Accuracy</p>
                        <p className="text-2xl font-bold text-primary">87.3%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                        <p className="text-xs text-muted-foreground mb-1">Precision</p>
                        <p className="text-2xl font-bold text-secondary">84.1%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
                        <p className="text-xs text-muted-foreground mb-1">Recall</p>
                        <p className="text-2xl font-bold text-accent">89.7%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                        <p className="text-xs text-muted-foreground mb-1">F1-Score</p>
                        <p className="text-2xl font-bold text-destructive">86.8%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-secondary" />
                    Performance Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Key Findings</h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>The ensemble model achieved 87.3% accuracy on test data, outperforming individual models by 5-7%</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>High recall (89.7%) means we successfully identify most actual outbreaks, minimizing false negatives</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Temperature, population density, and previous case counts were the top 3 predictive features</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Model performs consistently well across different disease types and geographic regions</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Validation Results</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Tested against historical outbreak data from 2019-2023:
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">COVID-19 (2020)</p>
                        <p className="text-xl font-bold text-primary">91% Accuracy</p>
                        <p className="text-xs text-muted-foreground mt-2">Predicted early outbreak in 82% of regions</p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Dengue (2022)</p>
                        <p className="text-xl font-bold text-secondary">86% Accuracy</p>
                        <p className="text-xs text-muted-foreground mt-2">Identified seasonal patterns effectively</p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Influenza (2023)</p>
                        <p className="text-xl font-bold text-accent">84% Accuracy</p>
                        <p className="text-xs text-muted-foreground mt-2">Predicted outbreak timing within 2 weeks</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="code" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="h-5 w-5 text-accent" />
                    Implementation Details
                  </CardTitle>
                  <CardDescription>Python code structure and key components</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted/50 border border-border font-mono text-sm">
                    <p className="text-muted-foreground mb-2"># Main pipeline structure</p>
                    <p className="text-foreground">outbreak_prediction/</p>
                    <p className="text-foreground ml-4">├── data/</p>
                    <p className="text-foreground ml-8">│   ├── preprocessing.py</p>
                    <p className="text-foreground ml-8">│   └── feature_engineering.py</p>
                    <p className="text-foreground ml-4">├── models/</p>
                    <p className="text-foreground ml-8">│   ├── random_forest.py</p>
                    <p className="text-foreground ml-8">│   ├── neural_network.py</p>
                    <p className="text-foreground ml-8">│   └── ensemble.py</p>
                    <p className="text-foreground ml-4">├── evaluation/</p>
                    <p className="text-foreground ml-8">│   ├── metrics.py</p>
                    <p className="text-foreground ml-8">│   └── visualization.py</p>
                    <p className="text-foreground ml-4">└── main.py</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Key Libraries Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {["scikit-learn", "TensorFlow", "pandas", "numpy", "matplotlib", "seaborn"].map((lib) => (
                        <span key={lib} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          {lib}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-accent/30 bg-accent/5">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Note:</strong> Full code available in Jupyter Notebook format 
                      with detailed comments explaining each step of the workflow. Includes data loading, preprocessing, 
                      model training, evaluation, and visualization components.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="data" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-destructive" />
                    Dataset Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Primary Data Sources</h4>
                    <div className="space-y-3">
                      <div className="p-4 rounded-lg border border-border">
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium">WHO Disease Outbreak News</h5>
                          <span className="text-xs text-muted-foreground">50,000+ records</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Historical disease outbreak data from 1996-2024 covering 180+ countries
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border border-border">
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium">Kaggle Health Datasets</h5>
                          <span className="text-xs text-muted-foreground">35,000+ records</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Epidemic data including climate factors, population demographics, healthcare capacity
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Feature Categories</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-muted/50">
                        <h5 className="font-medium mb-2 text-sm">Epidemiological (8 features)</h5>
                        <p className="text-xs text-muted-foreground">
                          Case counts, mortality rate, transmission rate, incubation period
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50">
                        <h5 className="font-medium mb-2 text-sm">Environmental (6 features)</h5>
                        <p className="text-xs text-muted-foreground">
                          Temperature, humidity, rainfall, air quality index
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50">
                        <h5 className="font-medium mb-2 text-sm">Demographic (5 features)</h5>
                        <p className="text-xs text-muted-foreground">
                          Population density, age distribution, urbanization rate
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50">
                        <h5 className="font-medium mb-2 text-sm">Healthcare (4 features)</h5>
                        <p className="text-xs text-muted-foreground">
                          Hospital beds per capita, vaccination rates, medical staff
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Documentation;

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  AlertTriangle, 
  CheckCircle, 
  Lightbulb, 
  Shield, 
  Camera,
  AlertCircle 
} from "lucide-react";
import type { DetectionResult, DetectionFailure } from "@/types/detection";

interface ResultsDisplayProps {
  result: DetectionResult;
  onStartOver: () => void;
  onBackToUpload: () => void;
}

export const ResultsDisplay = ({ result, onStartOver, onBackToUpload }: ResultsDisplayProps) => {
  if (!result.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-destructive/10 to-destructive/5 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <Card className="shadow-lg border-destructive/20">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
              <CardTitle className="text-2xl text-destructive">Detection Failed</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-lg">{(result as DetectionFailure).error}</p>
              <p className="text-muted-foreground">
                Please ensure you upload a clear image of a plant leaf for accurate disease detection.
              </p>
              
              <div className="flex gap-4 justify-center pt-4">
                <Button variant="default" onClick={onBackToUpload}>
                  <Camera className="mr-2 h-4 w-4" />
                  Try Again
                </Button>
                <Button variant="outline" onClick={onStartOver}>
                  Start Over
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const { disease } = result;
  const isHealthy = disease.name === "Healthy Leaf";
  const severityColor = disease.severity === "High" ? "destructive" : 
                       disease.severity === "Moderate" ? "warning" : "success";

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-muted p-4">
      <div className="max-w-4xl mx-auto pt-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBackToUpload} className="mb-4">
            ← Back to Upload
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Detection Results</h1>
            <p className="text-muted-foreground">
              AI-powered analysis complete
            </p>
          </div>
        </div>

        {/* Main Result Card */}
        <Card className="shadow-lg mb-6">
          <CardHeader className="text-center">
            <div className={`mx-auto mb-4 h-20 w-20 rounded-full flex items-center justify-center ${
              isHealthy ? 'bg-success/10' : 'bg-warning/10'
            }`}>
              {isHealthy ? (
                <CheckCircle className="h-10 w-10 text-success" />
              ) : (
                <AlertCircle className="h-10 w-10 text-warning" />
              )}
            </div>
            <CardTitle className="text-2xl mb-2">{disease.name}</CardTitle>
            <div className="flex items-center justify-center gap-4">
              <Badge variant="outline" className="text-sm">
                Confidence: {disease.confidence}%
              </Badge>
              {!isHealthy && (
                <Badge variant={severityColor}>
                  {disease.severity} Severity
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground text-lg">
              {disease.description}
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Remedies Card */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-accent" />
                {isHealthy ? "Care Tips" : "Treatment Recommendations"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {disease.remedies.map((remedy: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-sm">{remedy}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Prevention Card */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-success" />
                Prevention Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {disease.prevention.map((tip: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-success mt-2 flex-shrink-0" />
                    <span className="text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mt-8 pb-8">
          <Button variant="hero" onClick={onBackToUpload}>
            <Camera className="mr-2 h-4 w-4" />
            Analyze Another Plant
          </Button>
          <Button variant="outline" onClick={onStartOver}>
            Back to Home
          </Button>
        </div>

        {/* Disclaimer */}
        <Card className="bg-muted/50 border-0">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground">
              <strong>Disclaimer:</strong> This tool provides AI-powered suggestions for educational purposes. 
              For severe plant diseases or commercial farming, please consult with local agricultural experts.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
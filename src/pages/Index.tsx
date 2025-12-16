import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ImageUpload } from "@/components/ImageUpload";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import type { DetectionResult } from "@/types/detection";

type AppState = "home" | "upload" | "results";

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>("home");
  const [analysisResult, setAnalysisResult] = useState<DetectionResult | null>(null);

  const handleGetStarted = () => {
    setCurrentState("upload");
  };

  const handleImageAnalyzed = (result: any) => {
    setAnalysisResult(result);
    setCurrentState("results");
  };

  const handleBackToHome = () => {
    setCurrentState("home");
    setAnalysisResult(null);
  };

  const handleBackToUpload = () => {
    setCurrentState("upload");
  };

  if (currentState === "upload") {
    return (
      <ImageUpload 
        onImageAnalyzed={handleImageAnalyzed}
        onBack={handleBackToHome}
      />
    );
  }

  if (currentState === "results" && analysisResult) {
    return (
      <ResultsDisplay 
        result={analysisResult}
        onStartOver={handleBackToHome}
        onBackToUpload={handleBackToUpload}
      />
    );
  }

  return <HeroSection onGetStarted={handleGetStarted} />;
};

export default Index;
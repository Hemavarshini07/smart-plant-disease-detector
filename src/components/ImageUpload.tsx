import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Camera, X, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadProps {
  onImageAnalyzed: (result: any) => void;
  onBack: () => void;
}

export const ImageUpload = ({ onImageAnalyzed, onBack }: ImageUploadProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Check if image looks like a human photo (very basic simulation)
    const isHumanPhoto = selectedImage?.includes('data:image') && Math.random() > 0.7;
    
    if (isHumanPhoto) {
      const result = {
        success: false,
        error: "Human photo detected. Please upload a clear image of a plant leaf.",
        type: "invalid_image"
      };
      onImageAnalyzed(result);
    } else {
      // Simulate plant disease detection
      const diseases = [
        {
          name: "Early Blight",
          confidence: 94,
          severity: "Moderate",
          description: "A common fungal disease affecting tomato plants, characterized by dark spots with concentric rings.",
          remedies: [
            "Remove affected leaves immediately",
            "Apply copper-based fungicide every 7-10 days",
            "Improve air circulation around plants",
            "Water at soil level to avoid leaf wetness"
          ],
          prevention: [
            "Rotate crops yearly",
            "Plant resistant varieties",
            "Maintain proper spacing between plants",
            "Avoid overhead watering"
          ]
        },
        {
          name: "Healthy Leaf",
          confidence: 98,
          severity: "None",
          description: "Your plant appears to be healthy! No disease detected.",
          remedies: [
            "Continue current care routine",
            "Monitor regularly for any changes",
            "Maintain proper watering schedule"
          ],
          prevention: [
            "Keep soil well-drained",
            "Provide adequate sunlight",
            "Regular pruning of dead material"
          ]
        }
      ];
      
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      const result = {
        success: true,
        disease: randomDisease,
        type: "detection_result"
      };
      onImageAnalyzed(result);
    }
    
    setIsAnalyzing(false);
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-muted p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            ← Back to Home
          </Button>
          <h1 className="text-3xl font-bold text-center mb-2">Upload Plant Image</h1>
          <p className="text-muted-foreground text-center">
            Take or upload a clear photo of a plant leaf for disease detection
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-6">
            {!selectedImage ? (
              <div className="text-center">
                <div 
                  className="border-2 border-dashed border-primary/30 rounded-lg p-12 mb-4 hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-16 w-16 text-primary/60 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Upload Leaf Image</h3>
                  <p className="text-muted-foreground mb-4">
                    Click to browse or drag and drop your image here
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports JPG, PNG, WEBP up to 10MB
                  </p>
                </div>
                
                <div className="flex gap-4 justify-center">
                  <Button variant="upload" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Browse Files
                  </Button>
                  <Button variant="outline">
                    <Camera className="mr-2 h-4 w-4" />
                    Take Photo
                  </Button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={selectedImage} 
                    alt="Selected plant leaf" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={clearImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-2 text-success">
                    <CheckCircle className="h-5 w-5" />
                    <span>Image uploaded successfully</span>
                  </div>
                  
                  <Button 
                    variant="hero" 
                    size="lg" 
                    onClick={simulateAnalysis}
                    disabled={isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Analyzing Plant...
                      </>
                    ) : (
                      <>
                        <Camera className="mr-2 h-4 w-4" />
                        Analyze for Diseases
                      </>
                    )}
                  </Button>
                  
                  <p className="text-sm text-muted-foreground">
                    Our AI will analyze your plant image and provide detailed results
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips Section */}
        <Card className="mt-6 bg-muted/50">
          <CardContent className="p-4">
            <h4 className="font-semibold mb-2 flex items-center">
              <AlertCircle className="h-4 w-4 mr-2 text-warning" />
              Tips for Best Results
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use clear, well-lit photos of plant leaves</li>
              <li>• Ensure the leaf fills most of the frame</li>
              <li>• Avoid blurry or dark images</li>
              <li>• Human photos will be rejected automatically</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};